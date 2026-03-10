import { useState, useEffect, useRef } from 'react';
import '../styles/ComparisonViewer.css';

function ComparisonViewer({ results, onBack }) {
  const [activePane, setActivePane] = useState('all'); // all, original, redline, modified
  const [diffLevel, setDiffLevel] = useState('word'); // word, character
  const [syncScroll, setSyncScroll] = useState(true);
  const [selectedChangeId, setSelectedChangeId] = useState(null);
  const [editableModified, setEditableModified] = useState('');
  const [editableRedline, setEditableRedline] = useState('');

  const originalPaneRef = useRef(null);
  const redlinePaneRef = useRef(null);
  const modifiedPaneRef = useRef(null);

  // Initialize editable content on mount
  useEffect(() => {
    setEditableModified(getFullModifiedMarkdown());
    setEditableRedline(getFullRedlineMarkdown());
  }, [results]);

  const handleScroll = (source) => {
    if (!syncScroll) return;

    const sourceRef = 
      source === 'original' ? originalPaneRef :
      source === 'redline' ? redlinePaneRef :
      modifiedPaneRef;

    const scrollPercentage = sourceRef.current.scrollTop / (sourceRef.current.scrollHeight - sourceRef.current.clientHeight);

    [originalPaneRef, redlinePaneRef, modifiedPaneRef].forEach(ref => {
      if (ref && ref.current) {
        ref.current.scrollTop = scrollPercentage * (ref.current.scrollHeight - ref.current.clientHeight);
      }
    });
  };

  // Build full original document in markdown
  const getFullOriginalMarkdown = () => {
    let markdown = `# ${results.contractTitle}\n\n`;
    results.changes.forEach((change) => {
      if (change.type !== 'added') {
        markdown += `## ${change.section}\n\n${change.original}\n\n`;
      }
    });
    return markdown;
  };

  // Build full modified document in markdown with editable content
  const getFullModifiedMarkdown = () => {
    let markdown = `# ${results.supplierTitle}\n\n`;
    results.changes.forEach((change) => {
      if (change.type !== 'removed') {
        markdown += `## ${change.section}\n\n${change.modified}\n\n`;
      }
    });
    return markdown;
  };

  // Build full redline document in markdown showing all changes
  const getFullRedlineMarkdown = () => {
    let markdown = `# Redline Comparison: ${results.contractTitle} → ${results.supplierTitle}\n\n`;
    
    results.changes.forEach((change) => {
      markdown += `## ${change.section}\n\n`;
      markdown += `**Change Type:** ${change.type.charAt(0).toUpperCase() + change.type.slice(1)}\n\n`;
      markdown += `**Reason:** ${change.reason}\n\n`;
      
      if (change.type === 'removed') {
        markdown += `~~${change.original}~~\n\n`;
      } else if (change.type === 'added') {
        markdown += `**+ NEW:** ${change.modified}\n\n`;
      } else if (change.type === 'modified') {
        markdown += `**Before:** ~~${change.original}~~\n\n`;
        markdown += `**After:** ${change.modified}\n\n`;
      }
      
      markdown += '---\n\n';
    });
    return markdown;
  };

  // Build highlighted redline text with full document
  const getRedlineContent = () => {
    return (
      <div className="redline-content">
        <textarea
          className="editable-markdown"
          value={editableRedline}
          onChange={(e) => setEditableRedline(e.target.value)}
          placeholder="Full redlined document (editable)"
        />
      </div>
    );
  };

  // Get full original text
  const getOriginalContent = () => {
    return (
      <div className="pane-content markdown-content">
        <pre>{getFullOriginalMarkdown()}</pre>
      </div>
    );
  };

  // Get full modified text
  const getModifiedContent = () => {
    return (
      <div className="pane-content markdown-content">
        <textarea
          className="editable-markdown"
          value={editableModified}
          onChange={(e) => setEditableModified(e.target.value)}
          placeholder="Full modified document (editable)"
        />
      </div>
    );
  };

  return (
    <div className="comparison-viewer">
      {/* Toolbar */}
      <div className="viewer-toolbar">
        <div className="toolbar-left">
          <button className="back-btn" onClick={onBack}>
            ← Back to Results
          </button>
          <div className="toolbar-title">
            <h2>Detailed Redline Comparison</h2>
          </div>
        </div>

        <div className="toolbar-controls">
          <div className="control-group">
            <label>Diff Level:</label>
            <select value={diffLevel} onChange={(e) => setDiffLevel(e.target.value)}>
              <option value="word">Word Level</option>
              <option value="character">Character Level</option>
            </select>
          </div>

          <div className="control-group">
            <label>
              <input
                type="checkbox"
                checked={syncScroll}
                onChange={(e) => setSyncScroll(e.target.checked)}
              />
              Sync Scroll
            </label>
          </div>

          <div className="control-group">
            <label>View:</label>
            <select value={activePane} onChange={(e) => setActivePane(e.target.value)}>
              <option value="all">Three Panes</option>
              <option value="original">Original Only</option>
              <option value="redline">Redline Only</option>
              <option value="modified">Modified Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Comparison Panes */}
      <div className={`comparison-panes panes-${activePane}`}>
        {(activePane === 'all' || activePane === 'original') && (
          <div className="pane pane-original">
            <div className="pane-header">
              <h3>📄 Original Document</h3>
              <small>{results.contractTitle}</small>
            </div>
            <div
              className="pane-scroll"
              ref={originalPaneRef}
              onScroll={() => handleScroll('original')}
            >
              {getOriginalContent()}
            </div>
          </div>
        )}

        {(activePane === 'all' || activePane === 'redline') && (
          <div className="pane pane-redline">
            <div className="pane-header">
              <h3>📝 Redline Changes</h3>
              <small>{results.changes.length} changes found</small>
            </div>
            <div
              className="pane-scroll"
              ref={redlinePaneRef}
              onScroll={() => handleScroll('redline')}
            >
              {getRedlineContent()}
            </div>
          </div>
        )}

        {(activePane === 'all' || activePane === 'modified') && (
          <div className="pane pane-modified">
            <div className="pane-header">
              <h3>✏️ Modified Document</h3>
              <small>{results.supplierTitle}</small>
            </div>
            <div
              className="pane-scroll"
              ref={modifiedPaneRef}
              onScroll={() => handleScroll('modified')}
            >
              {getModifiedContent()}
            </div>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      <div className="detail-panel">
        <div className="detail-header">
          <h4>📋 Changes Summary</h4>
          <div className="summary-badges">
            <span className="badge badge-total">{results.summary.total} Total</span>
            <span className="badge badge-added">+{results.summary.added}</span>
            <span className="badge badge-removed">-{results.summary.removed}</span>
            <span className="badge badge-modified">~{results.summary.modified}</span>
          </div>
        </div>

        <div className="changes-summary">
          {results.changes.map((change) => (
            <div
              key={change.id}
              className={`summary-item summary-${change.type} ${selectedChangeId === change.id ? 'selected' : ''}`}
              onClick={() => setSelectedChangeId(change.id)}
            >
              <div className="summary-badge badge-{change.type}">
                {change.type === 'added' && '✚'}
                {change.type === 'removed' && '✕'}
                {change.type === 'modified' && '✎'}
              </div>
              <div className="summary-content">
                <div className="summary-section">{change.section}</div>
                <div className="summary-text">
                  {change.type === 'added' && change.modified}
                  {change.type === 'removed' && change.original}
                  {change.type === 'modified' && (
                    <>
                      <span className="old">{change.original}</span>
                      <span className="arrow">→</span>
                      <span className="new">{change.modified}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="viewer-footer">
        <button className="btn btn-secondary">📥 Export as PDF</button>
        <button className="btn btn-secondary">📄 Export as DOCX</button>
        <button className="btn btn-primary">✓ Accept All Changes</button>
      </div>
    </div>
  );
}

export default ComparisonViewer;
