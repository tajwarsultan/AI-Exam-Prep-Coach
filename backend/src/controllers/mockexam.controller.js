const openaiService = require('../services/openai.service');
const syllabusService = require('../services/syllabus.service');

async function generateMockExam(req, res) {
    try {
        const { syllabusId, difficulty = 'medium', count = 10, type = 'mixed', syllabusText } = req.body;

        let syllabus = syllabusText;

        if (syllabusId) {
            const savedSyllabus = await syllabusService.getSyllabus(syllabusId);
            if (savedSyllabus) {
                syllabus = savedSyllabus.text;
            }
        }

        if (!syllabus) {
            return res.status(400).json({ error: 'Syllabus content is required' });
        }

        const mockExam = await openaiService.generateMockExam({ syllabus, difficulty, count, type });
        res.json(mockExam);
    } catch (error) {
        console.error('Error in mock exam controller:', error);
        res.status(500).json({ error: 'Failed to generate mock exam' });
    }
}

module.exports = {
    generateMockExam,
};
