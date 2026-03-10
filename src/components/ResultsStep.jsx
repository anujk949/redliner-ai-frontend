import { useState } from 'react';
import '../styles/ResultsStep.css';

function ResultsStep({ results, onReset, onViewComparison }) {
  const [expandedId, setExpandedId] = useState(null);
  const [filterType, setFilterType] = useState('all');

  if (!results) {
    return <div className="results-step">Loading...</div>;
  }

  const filteredChanges = filterType === 'all' 
    ? results.changes 
    : results.changes.filter(change => change.type === filterType);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'added':
        return '✚';
      case 'removed':
        return '✕';
      case 'modified':
        return '✎';
      default:
        return '•';
    }
  };

  const getChangeBadgeClass = (type) => {
    return `badge badge-${type}`;
  };

  return (
    <div className="results-step">
      <div className="results-header">
        <h2>Step 3: Redline Results</h2>
        <p>AI-powered analysis of all document changes</p>
      </div>

      {/* Summary Stats */}
      <div className="summary-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Total Changes</div>
            <div className="stat-value">{results.summary.total}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✚</div>
          <div className="stat-content">
            <div className="stat-label">Added</div>
            <div className="stat-value">{results.summary.added}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✕</div>
          <div className="stat-content">
            <div className="stat-label">Removed</div>
            <div className="stat-value">{results.summary.removed}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✎</div>
          <div className="stat-content">
            <div className="stat-label">Modified</div>
            <div className="stat-value">{results.summary.modified}</div>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="filter-controls">
        <button
          className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          All Changes ({results.changes.length})
        </button>
        <button
          className={`filter-btn ${filterType === 'added' ? 'active' : ''}`}
          onClick={() => setFilterType('added')}
        >
          Added ({results.changes.filter(c => c.type === 'added').length})
        </button>
        <button
          className={`filter-btn ${filterType === 'removed' ? 'active' : ''}`}
          onClick={() => setFilterType('removed')}
        >
          Removed ({results.changes.filter(c => c.type === 'removed').length})
        </button>
        <button
          className={`filter-btn ${filterType === 'modified' ? 'active' : ''}`}
          onClick={() => setFilterType('modified')}
        >
          Modified ({results.changes.filter(c => c.type === 'modified').length})
        </button>
      </div>

      {/* Document Comparison Info */}
      <div className="document-info">
        <div className="doc-item">
          <div className="doc-label">Template:</div>
          <div className="doc-name">{results.contractTitle}</div>
        </div>
        <div className="doc-arrow">→</div>
        <div className="doc-item">
          <div className="doc-label">Supplier:</div>
          <div className="doc-name">{results.supplierTitle}</div>
        </div>
      </div>

      {/* Changes List */}
      <div className="changes-list">
        {filteredChanges.map((change) => (
          <div key={change.id} className={`change-item change-${change.type}`}>
            <div
              className="change-header"
              onClick={() => toggleExpand(change.id)}
            >
              <div className="change-title">
                <span className={getChangeBadgeClass(change.type)}>
                  {getChangeIcon(change.type)}
                </span>
                <h3>{change.section}</h3>
                <span className="change-type">{change.type}</span>
              </div>
              <button className={`expand-btn ${expandedId === change.id ? 'expanded' : ''}`}>
                ▼
              </button>
            </div>

            {expandedId === change.id && (
              <div className="change-details">
                {change.type !== 'added' && (
                  <div className="detail-section">
                    <div className="detail-label">Original:</div>
                    <div className="detail-text removed-text">
                      {change.original}
                    </div>
                  </div>
                )}

                {change.type !== 'removed' && (
                  <div className="detail-section">
                    <div className="detail-label">Modified:</div>
                    <div className="detail-text added-text">
                      {change.modified}
                    </div>
                  </div>
                )}

                <div className="detail-section">
                  <div className="detail-label">🤖 AI Analysis:</div>
                  <div className="detail-text reason-text">
                    {change.reason}
                  </div>
                </div>

                <div className="detail-actions">
                  <button className="action-btn accept-btn">✓ Accept</button>
                  <button className="action-btn reject-btn">✕ Reject</button>
                  <button className="action-btn comment-btn">💬 Add Comment</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Export & Actions */}
      <div className="results-actions">
        <button className="btn btn-secondary" onClick={onReset}>
          ← Start Over
        </button>
        <button className="btn btn-primary" onClick={onViewComparison}>
          🔍 View Detailed Comparison
        </button>
        <button className="btn btn-primary">
          📥 Export Redline Report
        </button>
        <button className="btn btn-primary">
          💾 Generate Clean Document
        </button>
      </div>
    </div>
  );
}

export default ResultsStep;
