import { generateDiff } from '../lib/ai';

function DiffViewer({ original, modified }) {
  const diff = generateDiff(original, modified);

  return (
    <div className="diff-container">
      {diff.map((line, i) => (
        <div key={i} className={`diff-line ${line.type}`}>
          <span className="diff-line-num">{line.lineNum}</span>
          <span className="diff-line-content">
            {line.type === 'added' && '+ '}
            {line.type === 'removed' && '- '}
            {line.type === 'context' && '  '}
            {line.content}
          </span>
        </div>
      ))}
    </div>
  );
}

export default DiffViewer;
