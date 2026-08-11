import { useState } from 'react';
import { createRoom } from '../lib/store';

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'go', label: 'Go' },
];

function CreateRoomModal({ onClose, onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('javascript');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const room = createRoom({
      title: title.trim(),
      description: description.trim() || 'New review session',
      language,
      code: getStarterCode(language),
    });
    onCreated(room);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Create Review Room</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Room Title</label>
            <input
              className="form-input"
              placeholder="e.g. API Endpoint Review"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              className="form-input"
              placeholder="What are you reviewing?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Language</label>
            <select
              className="form-input form-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function getStarterCode(language) {
  const starters = {
    javascript: `// Start your code review here\nfunction example() {\n  return 'Hello, DevSync!';\n}`,
    typescript: `// Start your code review here\nfunction example(): string {\n  return 'Hello, DevSync!';\n}`,
    python: `# Start your code review here\ndef example():\n    return "Hello, DevSync!"`,
    go: `// Start your code review here\npackage main\n\nfunc example() string {\n\treturn "Hello, DevSync!"\n}`,
  };
  return starters[language] || starters.javascript;
}

export default CreateRoomModal;
