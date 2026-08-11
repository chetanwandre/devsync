import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CodeEditor from '../components/CodeEditor';
import CommentsPanel from '../components/CommentsPanel';
import AIInsightsPanel from '../components/AIInsightsPanel';
import DiffViewer from '../components/DiffViewer';
import CollaboratorsBar from '../components/CollaboratorsBar';
import Logo from '../components/Logo';
import { isAuthenticated } from '../lib/auth';
import { getRoom, getComments, updateRoomCode } from '../lib/store';

function ReviewRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [code, setCode] = useState('');
  const [originalCode, setOriginalCode] = useState('');
  const [comments, setComments] = useState([]);
  const [sidebarTab, setSidebarTab] = useState('comments');
  const [viewMode, setViewMode] = useState('editor');
  const [selectedLine, setSelectedLine] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saved, setSaved] = useState(true);
  const saveTimer = useRef(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    const r = getRoom(id);
    if (!r) {
      navigate('/dashboard');
      return;
    }
    setRoom(r);
    setCode(r.code);
    setOriginalCode(r.code);
    setComments(getComments(id));
  }, [id, navigate]);

  const handleCodeChange = useCallback(
    (value) => {
      setCode(value || '');
      setSaved(false);
      clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        updateRoomCode(id, value || '');
        setSaved(true);
      }, 600);
    },
    [id]
  );

  const refreshComments = () => setComments(getComments(id));

  if (!room) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading room...</p>
      </div>
    );
  }

  return (
    <div className="review-layout">
      <div className="review-toolbar">
        <div className="review-toolbar-left">
          <div
            className="header-logo"
            style={{ cursor: 'pointer', fontSize: 15 }}
            onClick={() => navigate('/dashboard')}
          >
            <Logo size={22} />
          </div>
          <span className="review-room-name">{room.title}</span>
          <span className="room-card-lang">{room.language}</span>
        </div>

        <div className="review-toolbar-center">
          <button
            className={`btn btn-icon ${viewMode === 'editor' ? 'active' : ''}`}
            onClick={() => setViewMode('editor')}
          >
            Editor
          </button>
          <button
            className={`btn btn-icon ${viewMode === 'diff' ? 'active' : ''}`}
            onClick={() => setViewMode('diff')}
          >
            Diff
          </button>
        </div>

        <div className="review-toolbar-right">
          <span style={{ fontSize: 12, color: saved ? 'var(--text-dim)' : 'var(--warning)' }}>
            {saved ? 'Saved' : 'Saving...'}
          </span>
          <CollaboratorsBar />
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 12px', fontSize: 13 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰ Panel
          </button>
        </div>
      </div>

      <div className="review-body">
        <div className="review-editor-pane">
          {viewMode === 'editor' ? (
            <CodeEditor
              code={code}
              language={room.language}
              onChange={handleCodeChange}
              onLineClick={(line) => {
                setSelectedLine(line);
                setSidebarTab('comments');
                setSidebarOpen(true);
              }}
            />
          ) : (
            <DiffViewer original={originalCode} modified={code} />
          )}
        </div>

        <aside className={`review-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-tabs">
            <button
              className={`sidebar-tab ${sidebarTab === 'comments' ? 'active' : ''}`}
              onClick={() => setSidebarTab('comments')}
            >
              Comments ({comments.length})
            </button>
            <button
              className={`sidebar-tab ${sidebarTab === 'ai' ? 'active' : ''}`}
              onClick={() => setSidebarTab('ai')}
            >
              AI Insights
            </button>
          </div>
          <div className="sidebar-content">
            {sidebarTab === 'comments' ? (
              <CommentsPanel
                roomId={id}
                comments={comments}
                onCommentAdded={refreshComments}
                selectedLine={selectedLine}
              />
            ) : (
              <AIInsightsPanel code={code} language={room.language} />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ReviewRoom;
