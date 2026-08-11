import { useState } from 'react';
import { analyzeCode } from '../lib/ai';

function AIInsightsPanel({ code, language }) {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    setLoading(true);
    setTimeout(() => {
      setInsights(analyzeCode(code, language));
      setLoading(false);
    }, 800);
  };

  return (
    <div>
      <button
        className="btn btn-primary btn-full ai-analyze-btn"
        onClick={handleAnalyze}
        disabled={loading}
      >
        {loading ? 'Analyzing...' : '✨ Run AI Analysis'}
      </button>

      {insights.length === 0 && !loading && (
        <p style={{ color: 'var(--text-dim)', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>
          Click analyze to get AI-powered code review insights.
        </p>
      )}

      {insights.map((insight, i) => (
        <div key={i} className="ai-insight">
          <div className="ai-insight-header">
            <span className={`ai-badge ${insight.type}`}>
              {insight.type}
            </span>
            {insight.line && (
              <span className="ai-insight-line">Line {insight.line}</span>
            )}
          </div>
          <p className="ai-insight-text">{insight.text}</p>
        </div>
      ))}
    </div>
  );
}

export default AIInsightsPanel;
