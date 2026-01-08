const axios = require('axios');

const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const apiKey = process.env.AZURE_OPENAI_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;
const apiVersion = process.env.AZURE_OPENAI_API_VERSION || '2023-10-01';

if (!endpoint || !apiKey || !deployment) {
  console.warn('AZURE_OPENAI_* env vars are not fully configured. Please set AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_KEY and AZURE_OPENAI_DEPLOYMENT');
}

const client = axios.create({
  baseURL: endpoint,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
    'api-key': apiKey,
  },
});

async function callChatCompletion(messages, options = {}) {
  const url = `/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
  const payload = {
    messages,
    max_tokens: options.maxTokens || 800,
    temperature: typeof options.temperature === 'number' ? options.temperature : 0.2,
    top_p: 0.95,
    n: 1,
  };

  // basic retry with exponential backoff
  let attempts = 0;
  const maxAttempts = 4;
  while (attempts < maxAttempts) {
    try {
      const r = await client.post(url, payload);
      return r.data;
    } catch (err) {
      attempts++;
      const status = err.response?.status;
      // non retryable
      if (status && status < 500) throw err;
      if (attempts >= maxAttempts) throw err;
      // exponential backoff
      await new Promise((r) => setTimeout(r, Math.pow(2, attempts) * 250));
    }
  }
}

function safeParseJson(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    // try to extract JSON substring
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch (e2) {
        return null;
      }
    }
    return null;
  }
}

async function generatePlan({ topic, audience, length, constraints }) {
  const system = {
    role: 'system',
    content:
      'You are an expert study planner for students preparing for exams. Produce a JSON object only with the structure specified. If you cannot, return JSON with an `error` key.',
  };

  const user = {
    role: 'user',
    content: `Create an adaptive revision plan for the topic: "${topic}". Audience: ${audience}. Length: ${length}. Constraints: ${constraints}. Return JSON with keys: steps (array of {title, description, duration_days, deliverables}), timeline (summary), resources (list), and study_tips. Prioritize spaced repetition and active recall. Keep responses concise.`,
  };

  const raw = await callChatCompletion([system, user], { maxTokens: 800, temperature: 0.2 });

  const text = raw?.choices?.[0]?.message?.content || raw?.choices?.[0]?.text || '';
  const parsed = safeParseJson(text);
  if (parsed) return parsed;
  return { text }; // fallback
}

async function explainTopic({ topic, audience, depth }) {
  const system = {
    role: 'system',
    content: 'You are an expert teacher who adapts explanations to student needs, using different pedagogical approaches each time (analogy, step-by-step, visuals). Produce JSON only.',
  };
  const user = {
    role: 'user',
    content: `Explain the topic "${topic}" for a ${audience} audience. Depth: ${depth}. Return JSON with keys: summary (string), key_concepts (array), examples (array), techniques (array of study techniques), and a short quiz (array of Q/A). Keep it JSON and vary style each request.`,
  };

  const raw = await callChatCompletion([system, user], { maxTokens: 800, temperature: 0.6 });
  const text = raw?.choices?.[0]?.message?.content || raw?.choices?.[0]?.text || '';
  const parsed = safeParseJson(text);
  if (parsed) return parsed;
  return { text };
}

async function explainTopicWithContext({ topic, audience, contextText, variation = 'different' }) {
  const system = {
    role: 'system',
    content: 'You are an adaptive tutor. Use the syllabus context when relevant, and vary the explanation style each time.',
  };
  const user = {
    role: 'user',
    content: `Explain topic "${topic}" for ${audience}. Use the following syllabus context when helpful:\n\n${(contextText || '').slice(0, 3000)}\n\nReturn JSON with summary, key_concepts, examples, techniques, and a short quiz. Vary approach: ${variation}.`,
  };

  const raw = await callChatCompletion([system, user], { maxTokens: 900, temperature: 0.7 });
  const text = raw?.choices?.[0]?.message?.content || raw?.choices?.[0]?.text || '';
  const parsed = safeParseJson(text);
  if (parsed) return parsed;
  return { text };
}

async function getTodaysFocus({ syllabusText, examDate, date }) {
  const system = { role: 'system', content: 'You are a study coach that creates prioritized daily focus topics based on syllabus and time until exam.' };
  const user = {
    role: 'user',
    content: `Given the syllabus below and the exam date (${examDate}), and today is ${date || new Date().toISOString().slice(0,10)}, recommend a Today's Focus JSON with keys: date, prioritized_topics (array of {topic, reason, estimated_minutes}), suggested_activities (array), and quick_checklist (array). Syllabus:\n\n${(syllabusText || '').slice(0,3000)}`,
  };

  const raw = await callChatCompletion([system, user], { maxTokens: 800, temperature: 0.2 });
  const text = raw?.choices?.[0]?.message?.content || raw?.choices?.[0]?.text || '';
  const parsed = safeParseJson(text);
  if (parsed) return parsed;
  return { text };
}

module.exports = {
  generatePlan,
  explainTopic,
  explainTopicWithContext,
  getTodaysFocus,
  // exported for testing
  safeParseJson,
};

module.exports = {
  generatePlan,
  explainTopic,
  // exported for testing
  safeParseJson,
};
