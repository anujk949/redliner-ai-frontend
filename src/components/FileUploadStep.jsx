import { useState } from 'react';
import '../styles/FileUploadStep.css';

function FileUploadStep({ onFilesSelected, contractFile, supplierFile, onStartComparison }) {
  const [dragActive, setDragActive] = useState(null);

  const handleDrag = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(type);
    } else if (e.type === 'dragleave') {
      setDragActive(null);
    }
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileSelect(files[0], type);
    }
  };

  const handleFileSelect = (file, type) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or Word document');
      return;
    }

    if (type === 'contract') {
      onFilesSelected(file, supplierFile);
    } else {
      onFilesSelected(contractFile, file);
    }
  };

  const handleInputChange = (e, type) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0], type);
    }
  };

  const isReady = contractFile && supplierFile;

  return (
    <div className="file-upload-step">
      <div className="upload-header">
        <h2>Step 1: Upload Documents</h2>
        <p>Upload your company contract template and the supplier document for comparison</p>
      </div>

      <div className="upload-container">
        {/* Contract Upload */}
        <div
          className={`upload-box ${dragActive === 'contract' ? 'drag-active' : ''} ${contractFile ? 'has-file' : ''}`}
          onDragEnter={(e) => handleDrag(e, 'contract')}
          onDragLeave={(e) => handleDrag(e, 'contract')}
          onDragOver={(e) => handleDrag(e, 'contract')}
          onDrop={(e) => handleDrop(e, 'contract')}
        >
          <input
            type="file"
            id="contract-upload"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleInputChange(e, 'contract')}
            className="file-input"
          />
          <label htmlFor="contract-upload" className="upload-label">
            {contractFile ? (
              <div className="file-info">
                <div className="file-icon">📄</div>
                <div className="file-name">{contractFile.name}</div>
                <div className="file-size">{(contractFile.size / 1024).toFixed(2)} KB</div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onFilesSelected(null, supplierFile);
                  }}
                  className="remove-btn"
                >
                  ✕ Remove
                </button>
              </div>
            ) : (
              <div className="upload-content">
                <div className="upload-icon">📋</div>
                <h3>Contract Template</h3>
                <p>Drop your company contract here</p>
                <small>PDF or Word (.pdf, .doc, .docx)</small>
              </div>
            )}
          </label>
        </div>

        {/* VS Indicator */}
        <div className="vs-indicator">
          <div className="vs-line"></div>
          <span>VS</span>
          <div className="vs-line"></div>
        </div>

        {/* Supplier Document Upload */}
        <div
          className={`upload-box ${dragActive === 'supplier' ? 'drag-active' : ''} ${supplierFile ? 'has-file' : ''}`}
          onDragEnter={(e) => handleDrag(e, 'supplier')}
          onDragLeave={(e) => handleDrag(e, 'supplier')}
          onDragOver={(e) => handleDrag(e, 'supplier')}
          onDrop={(e) => handleDrop(e, 'supplier')}
        >
          <input
            type="file"
            id="supplier-upload"
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleInputChange(e, 'supplier')}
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
                    onFilesSelected(contractFile, null);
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
                <p>Drop the supplier document here</p>
                <small>PDF or Word (.pdf, .doc, .docx)</small>
              </div>
            )}
          </label>
        </div>
      </div>

      <div className="upload-actions">
        <button
          className="btn btn-primary"
          onClick={onStartComparison}
          disabled={!isReady}
        >
          {isReady ? '🚀 Start AI Comparison' : '📤 Upload both documents to continue'}
        </button>
      </div>
    </div>
  );
}

export default FileUploadStep;
