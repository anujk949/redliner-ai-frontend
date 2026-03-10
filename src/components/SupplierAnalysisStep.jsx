import { useState } from 'react';
import '../styles/SupplierAnalysisStep.css';

function SupplierAnalysisStep({ supplierFile, onSupplierFileSelected, onAnalyze, onBack, isLoading, analysisResults, onApproveChanges }) {
  const [dragActive, setDragActive] = useState(false);
  const [changeStates, setChangeStates] = useState({});
  const [editingChange, setEditingChange] = useState(null);
  const [filterType, setFilterType] = useState('all');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.md') && !file.name.endsWith('.txt')) {
      alert('Please upload a PDF, Word document, or text file');
      return;
    }

    onSupplierFileSelected(file);
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleChangeAction = (changeId, action) => {
    setChangeStates(prev => ({
      ...prev,
      [changeId]: action
    }));
  };

  const handleEditChange = (changeId) => {
    setEditingChange(changeId);
  };

  const handleUpdateChange = (changeId, newModified) => {
    setChangeStates(prev => ({
      ...prev,
      [changeId]: { action: 'manual-edit', value: newModified }
    }));
    setEditingChange(null);
  };

  const handleAcceptAllChanges = () => {
    if (onApproveChanges) {
      onApproveChanges(changeStates);
    }
  };

  const filteredChanges = analysisResults
    ? (filterType === 'all' 
        ? analysisResults.changes 
        : analysisResults.changes.filter(change => change.type === filterType))
    : [];

  const getChangeStatus = (changeId) => {
    return changeStates[changeId] || null;
  };

  const getStatusBadge = (status) => {
    if (!status) return null;
    if (status === 'accept') return <span className="status-badge accept">✓ Accepted</span>;
    if (status === 'reject') return <span className="status-badge reject">✕ Rejected</span>;
    if (typeof status === 'object' && status.action === 'manual-edit') return <span className="status-badge manual">✎ Manually Edited</span>;
    return null;
  };

  return (
    <div className="supplier-analysis-step">
      <div className="analysis-header">
        <h2>Step 3: Upload & Analyze Supplier Document</h2>
        <p>Upload the supplier's document and analyze it using the playbook you configured</p>
      </div>

      {!analysisResults && !isLoading && (
        <div className="upload-container">
          <div
            className={`upload-box ${dragActive ? 'drag-active' : ''} ${supplierFile ? 'has-file' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="supplier-upload"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleInputChange}
              className="file-input"
            />
            <label htmlFor="supplier-upload" className="upload-label">
              {supplierFile ? (
                <div className="file-info">
                  <div className="file-icon">📄</div>
                  <div className="file-name">{supplierFile.name}</div>
                  <div className="file-size">{(supplierFile.size / 1024).toFixed(2)} KB</div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onSupplierFileSelected(null);
                    }}
                    className="remove-btn"
                  >
                    ✕ Remove
                  </button>
                </div>
              ) : (
                <div className="upload-content">
                  <div className="upload-icon">📋</div>
                  <h3>Supplier Document</h3>
                  <p>Drop the supplier's document here or click to browse</p>
                  <small>PDF, Word (.pdf, .doc, .docx), or Text (.txt)</small>
                </div>
              )}
            </label>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p className="loading-text">Analyzing document with playbook...</p>
          <p className="loading-subtext">Please wait while we compare the supplier document against your review criteria</p>
        </div>
      )}

      {analysisResults && (
        <div className="analysis-results">
          {/* Summary Stats */}
          <div className="summary-stats-small">
            <div className="stat-card-small">
              <div className="stat-label">Total Changes</div>
              <div className="stat-value">{analysisResults?.summary?.total || 0}</div>
            </div>
            <div className="stat-card-small">
              <div className="stat-label">Added</div>
              <div className="stat-value">{analysisResults?.summary?.added || 0}</div>
            </div>
            <div className="stat-card-small">
              <div className="stat-label">Modified</div>
              <div className="stat-value">{analysisResults?.summary?.modified || 0}</div>
            </div>
            <div className="stat-card-small">
              <div className="stat-label">Removed</div>
              <div className="stat-value">{analysisResults?.summary?.removed || 0}</div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="filter-controls-small">
            <div className="filter-label">Filter:</div>
            <div className="filter-buttons-small">
              <button
                className={`filter-btn-small ${filterType === 'all' ? 'active' : ''}`}
                onClick={() => setFilterType('all')}
              >
                All
              </button>
              <button
                className={`filter-btn-small ${filterType === 'added' ? 'active' : ''}`}
                onClick={() => setFilterType('added')}
              >
                Added
              </button>
              <button
                className={`filter-btn-small ${filterType === 'modified' ? 'active' : ''}`}
                onClick={() => setFilterType('modified')}
              >
                Modified
              </button>
              <button
                className={`filter-btn-small ${filterType === 'removed' ? 'active' : ''}`}
                onClick={() => setFilterType('removed')}
              >
                Removed
              </button>
            </div>
          </div>

          {/* Changes with Actions */}
          <div className="changes-review-list">
            {filteredChanges.map((change) => (
              <div key={change.id} className={`change-review-item change-${change.type}`}>
                <div className="change-review-header">
                  <div className="change-review-left">
                    <span className={`badge badge-${change.type}`}>{change.type.toUpperCase()}</span>
                    <span className="section-name">{change.section}</span>
                  </div>
                  {getStatusBadge(getChangeStatus(change.id))}
                </div>

                {editingChange !== change.id && (
                  <>
                    <div className="change-review-content">
                      {change.original && (
                        <div className="content-row">
                          <div className="label">Original:</div>
                          <div className="value original-text">{change.original}</div>
                        </div>
                      )}
                      {change.modified && (
                        <div className="content-row">
                          <div className="label">Modified:</div>
                          <div className="value modified-text">{change.modified}</div>
                        </div>
                      )}
                      <div className="content-row">
                        <div className="label">Reason:</div>
                        <div className="value reason-text">{change.reason}</div>
                      </div>
                    </div>

                    <div className="change-review-actions">
                      <button
                        className="action-btn accept-btn"
                        onClick={() => handleChangeAction(change.id, 'accept')}
                        title="Accept this change"
                      >
                        ✓ Accept
                      </button>
                      <button
                        className="action-btn reject-btn"
                        onClick={() => handleChangeAction(change.id, 'reject')}
                        title="Reject this change"
                      >
                        ✕ Reject
                      </button>
                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleEditChange(change.id)}
                        title="Manually edit this change"
                      >
                        ✎ Edit
                      </button>
                      <button
                        className="action-btn ai-btn"
                        onClick={() => handleChangeAction(change.id, 'ai-update')}
                        title="Use AI suggested update"
                      >
                        🤖 AI Update
                      </button>
                    </div>
                  </>
                )}

                {editingChange === change.id && (
                  <div className="edit-change-form">
                    <label>Manual Update:</label>
                    <textarea
                      defaultValue={change.modified}
                      placeholder="Enter your manual update here"
                      rows={3}
                    />
                    <div className="edit-actions">
                      <button
                        className="btn-save"
                        onClick={(e) => {
                          const value = e.currentTarget.parentElement.querySelector('textarea').value;
                          handleUpdateChange(change.id, value);
                        }}
                      >
                        ✓ Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditingChange(null)}
                      >
                        ✗ Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="action-buttons">
        <button 
          className="btn btn-secondary" 
          onClick={onBack}
          disabled={isLoading}
        >
          ← Back
        </button>
        {!analysisResults && (
          <button 
            className="btn btn-primary" 
            onClick={onAnalyze}
            disabled={!supplierFile || isLoading}
          >
            {isLoading ? 'Analyzing...' : 'Analyze Document →'}
          </button>
        )}
        {analysisResults && (
          <button 
            className="btn btn-success" 
            onClick={handleAcceptAllChanges}
          >
            Review Complete & Next →
          </button>
        )}
      </div>
    </div>
  );
}

export default SupplierAnalysisStep;
