import { useState, useEffect } from 'react';
import { getUser } from '../lib/auth';
import { addComment, toggleCommentResolved } from '../lib/store';

function CommentsPanel({ roomId, comments, onCommentAdded, selectedLine }) {
  const user = getUser();
  const [text, setText] = useState('');
  const [line, setLine] = useState(null);

  useEffect(() => {
    if (selectedLine) setLine(selectedLine);
  }, [selectedLine]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const comment = addComment(roomId, {
      author: user.displayName,
      avatarUrl: user.avatarUrl,
      text: text.trim(),
      line: line,
    });
    setText('');
    setLine(null);
    onCommentAdded(comment);
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div>
      <form className="comment-form" onSubmit={handleSubmit}>
        <textarea
          placeholder="Add a review comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="comment-form-actions">
          {line && <span className="comment-line-badge">Line {line}</span>}
          {!line && <span />}
          <button type="submit" className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 13 }}>
            Comment
          </button>
        </div>
      </form>

      {comments.length === 0 && (
        <p style={{ color: 'var(--text-dim)', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>
          No comments yet. Click a line number to annotate.
        </p>
      )}

      {[...comments].reverse().map((c) => (
        <div key={c.id} className={`comment-item ${c.resolved ? 'resolved' : ''}`}>
          <div className="comment-header">
            <img src={c.avatarUrl} alt="" className="comment-avatar" />
            <span className="comment-author">{c.author}</span>
            {c.line && <span className="comment-line-badge">L{c.line}</span>}
            <span className="comment-time">{formatTime(c.createdAt)}</span>
          </div>
          <p className="comment-body">{c.text}</p>
          <div className="comment-actions">
            <button
              className="comment-action"
              onClick={() => {
                toggleCommentResolved(roomId, c.id);
                onCommentAdded();
              }}
            >
              {c.resolved ? '↩ Reopen' : '✓ Resolve'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CommentsPanel;
