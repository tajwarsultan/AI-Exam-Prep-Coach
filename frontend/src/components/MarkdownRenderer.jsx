import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PropTypes from 'prop-types';

/**
 * A reusable component to render Markdown with a consistent style.
 */
const MarkdownRenderer = ({ content, className = '' }) => {
    if (!content) return null;

    return (
        <div className={`markdown-body dark:prose-invert max-w-none ${className}`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content}
            </ReactMarkdown>
        </div>
    );
};

MarkdownRenderer.propTypes = {
    content: PropTypes.string,
    className: PropTypes.string,
};

export default MarkdownRenderer;
