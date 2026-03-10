import { useState } from 'react';
import '../styles/TemplateUploadStep.css';

function TemplateUploadStep({ templateFile, onTemplateSelected, onProceed }) {
  const [dragActive, setDragActive] = useState(false);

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
    // Validate file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'text/markdown'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.md') && !file.name.endsWith('.txt')) {
      alert('Please upload a PDF, Word document, Markdown, or text file');
      return;
    }

    onTemplateSelected(file);
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="template-upload-step">
      <div className="upload-header">
        <h2>Step 1: Upload Contract Template</h2>
        <p>Upload your company contract template that will serve as the baseline for comparison</p>
      </div>

      <div className="upload-container">
        <div
          className={`upload-box ${dragActive ? 'drag-active' : ''} ${templateFile ? 'has-file' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="template-upload"
            accept=".pdf,.doc,.docx,.md,.txt"
            onChange={handleInputChange}
            className="file-input"
          />
          <label htmlFor="template-upload" className="upload-label">
            {templateFile ? (
              <div className="file-info">
                <div className="file-icon">📄</div>
                <div className="file-name">{templateFile.name}</div>
                <div className="file-size">{(templateFile.size / 1024).toFixed(2)} KB</div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onTemplateSelected(null);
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
                <p>Drop your contract template here or click to browse</p>
                <small>PDF, Word (.pdf, .doc, .docx), Markdown (.md), or Text (.txt)</small>
              </div>
            )}
          </label>
        </div>
      </div>

      <div className="action-buttons">
        <button
          className="btn btn-primary"
          onClick={onProceed}
          disabled={!templateFile}
        >
          Next: Review Playbook →
        </button>
      </div>
    </div>
  );
}

export default TemplateUploadStep;
