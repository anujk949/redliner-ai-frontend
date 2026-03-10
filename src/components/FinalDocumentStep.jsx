import { useState } from 'react';
import '../styles/FinalDocumentStep.css';

function FinalDocumentStep({ results, onBack, onReset }) {
  const [expandedId, setExpandedId] = useState(null);
  const [filterType, setFilterType] = useState('all');

  if (!results) {
    return <div className="final-document-step">Loading...</div>;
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

  const downloadDocument = () => {
    // Generate a text representation of the final document
    const content = generateFinalDocument();
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', 'final_supplier_document.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const generateFinalDocument = () => {
    let doc = `FINAL SUPPLIER DOCUMENT\n`;
    doc += `Generated from Contract Template: ${results.contractTitle}\n`;
    doc += `Supplier Document: ${results.supplierTitle}\n`;
    doc += `\n${'='.repeat(60)}\n\n`;

    doc += `ANALYSIS SUMMARY\n`;
    doc += `Total Changes: ${results.summary.total}\n`;
    doc += `Added: ${results.summary.added}\n`;
    doc += `Modified: ${results.summary.modified}\n`;
    doc += `Removed: ${results.summary.removed}\n`;
    doc += `\n${'='.repeat(60)}\n\n`;

    doc += `DETAILED CHANGES\n\n`;

    results.changes.forEach((change, index) => {
      doc += `${index + 1}. ${change.section.toUpperCase()}\n`;
      doc += `Status: ${change.type.toUpperCase()}\n`;
      if (change.original) {
        doc += `Original: ${change.original}\n`;
      }
      if (change.modified) {
        doc += `Modified: ${change.modified}\n`;
      }
      doc += `Reason: ${change.reason}\n`;
      doc += '\n';
    });

    return doc;
  };

  return (
    <div className="final-document-step">
      <div className="results-header">
        <h2>Step 4: Final Updated Document</h2>
        <p>Review the analysis and download the final document based on contract template and playbook</p>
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
          <div className="stat-icon">✎</div>
          <div className="stat-content">
            <div className="stat-label">Modified</div>
            <div className="stat-value">{results.summary.modified}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✕</div>
          <div className="stat-content">
            <div className="stat-label">Removed</div>
            <div className="stat-value">{results.summary.removed}</div>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        <div className="filter-label">Filter by type:</div>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
            onClick={() => setFilterType('all')}
          >
            All ({results.changes.length})
          </button>
          <button
            className={`filter-btn ${filterType === 'added' ? 'active' : ''}`}
            onClick={() => setFilterType('added')}
          >
            Added ({results.changes.filter(c => c.type === 'added').length})
          </button>
          <button
            className={`filter-btn ${filterType === 'modified' ? 'active' : ''}`}
            onClick={() => setFilterType('modified')}
          >
            Modified ({results.changes.filter(c => c.type === 'modified').length})
          </button>
          <button
            className={`filter-btn ${filterType === 'removed' ? 'active' : ''}`}
            onClick={() => setFilterType('removed')}
          >
            Removed ({results.changes.filter(c => c.type === 'removed').length})
          </button>
        </div>
      </div>

      {/* Changes List */}
      <div className="changes-container">
        <div className="changes-list">
          {filteredChanges.map((change) => (
            <div key={change.id} className="change-item">
              <div
                className="change-header"
                onClick={() => toggleExpand(change.id)}
              >
                <div className="change-header-left">
                  <span className={getChangeBadgeClass(change.type)}>
                    {getChangeIcon(change.type)} {change.type.toUpperCase()}
                  </span>
                  <span className="change-section">{change.section}</span>
                </div>
                <div className="change-toggle">
                  {expandedId === change.id ? '▼' : '▶'}
                </div>
              </div>

              {expandedId === change.id && (
                <div className="change-details">
                  {change.original && (
                    <div className="change-original">
                      <div className="label">Original:</div>
                      <div className="content">{change.original}</div>
                    </div>
                  )}
                  {change.modified && (
                    <div className="change-modified">
                      <div className="label">Modified:</div>
                      <div className="content">{change.modified}</div>
                    </div>
                  )}
                  <div className="change-reason">
                    <div className="label">Reason:</div>
                    <div className="content">{change.reason}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Upload
        </button>
        <button className="btn btn-success" onClick={downloadDocument}>
          ⬇ Download Final Document
        </button>
        <button className="btn btn-primary" onClick={onReset}>
          ↻ Start New Analysis
        </button>
      </div>
    </div>
  );
}

export default FinalDocumentStep;
