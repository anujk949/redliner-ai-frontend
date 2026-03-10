import { useState, useEffect } from 'react';
import '../styles/PlaybookStep.css';

function PlaybookStep({ templateFile, playbook, onPlaybookChange, onProceed, onBack }) {
  const [markdown, setMarkdown] = useState(playbook || '');
  const [previewMode, setPreviewMode] = useState('split');

  useEffect(() => {
    setMarkdown(playbook || getDefaultPlaybook());
  }, [playbook]);

  const getDefaultPlaybook = () => {
    return `# Contract Review Playbook

## Overview
This playbook defines the key areas to review when analyzing supplier documents.

## Key Sections to Review

### 1. Payment Terms
- Standard payment window: 30 days
- Acceptable range: 30-45 days
- Issues: Terms longer than 45 days require escalation

### 2. Liability and Indemnification
- Liability cap: Capped at 100% of contract value
- Acceptable range: 50-150% of contract value
- Issues: No cap or unlimited liability unacceptable

### 3. Confidentiality
- Required: Yes
- Scope: All proprietary information
- Duration: Minimum 2 years post-termination

### 4. Warranty
- Warranty period: 1 year from delivery
- Acceptable range: 6 months to 2 years
- Issues: No warranty period acceptable for critical products

### 5. Termination Notice
- Notice period: 30 days minimum
- Acceptable range: 30-60 days
- Issues: Less than 30 days requires negotiation

### 6. Force Majeure
- Required: Yes for contracts > $100K
- Acceptable events: Acts of God, natural disasters, pandemics
- Issues: Too broad definitions may be rejected

## Analysis Guidelines

### Red Flags
- Payment terms exceeding 60 days
- Unlimited liability
- No confidentiality provisions
- No warranty for critical deliverables
- Termination with no notice period

### Yellow Flags
- Payment terms 45-60 days
- Liability above 150% of contract value
- Limited confidentiality scope
- Warranty period less than 6 months

### Green Flags
- Balanced payment terms (30-45 days)
- Reasonable liability cap (75-125%)
- Comprehensive confidentiality clause
- Standard warranty period (1 year)
- Clear force majeure clause

## Decision Framework

### Accept Without Changes
- Green flags on all critical sections
- No red flags present

### Request Modifications
- Any red flags present
- Yellow flags that conflict with company policy

### Reject
- Multiple red flags
- Unacceptable payment or liability terms
`;
  };

  const handleMarkdownChange = (e) => {
    setMarkdown(e.target.value);
    onPlaybookChange(e.target.value);
  };

  const renderMarkdown = (text) => {
    let html = text;
    
    // Escape HTML
    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Headers
    html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
    
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Lists
    html = html.replace(/^\- (.*?)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    // Line breaks
    html = html.replace(/\n\n/g, '</p><p>');
    html = '<p>' + html + '</p>';
    
    return html;
  };

  return (
    <div className="playbook-step">
      <div className="playbook-header">
        <h2>Step 2: Review & Edit Playbook</h2>
        <p>Review the contract analysis playbook in markdown format. You can edit it to customize review criteria.</p>
      </div>

      <div className="playbook-controls">
        <div className="view-modes">
          <button
            className={`mode-btn ${previewMode === 'edit' ? 'active' : ''}`}
            onClick={() => setPreviewMode('edit')}
          >
            ✎ Edit
          </button>
          <button
            className={`mode-btn ${previewMode === 'preview' ? 'active' : ''}`}
            onClick={() => setPreviewMode('preview')}
          >
            👁 Preview
          </button>
          <button
            className={`mode-btn ${previewMode === 'split' ? 'active' : ''}`}
            onClick={() => setPreviewMode('split')}
          >
            ⊟ Split
          </button>
        </div>
      </div>

      <div className={`playbook-container ${previewMode}`}>
        {(previewMode === 'edit' || previewMode === 'split') && (
          <div className="editor-panel">
            <textarea
              className="markdown-editor"
              value={markdown}
              onChange={handleMarkdownChange}
              placeholder="Enter playbook in markdown format..."
            />
          </div>
        )}
        
        {(previewMode === 'preview' || previewMode === 'split') && (
          <div className="preview-panel">
            <div
              className="markdown-preview"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
            />
          </div>
        )}
      </div>

      <div className="action-buttons">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <button className="btn btn-primary" onClick={onProceed}>
          Next: Upload Document →
        </button>
      </div>
    </div>
  );
}

export default PlaybookStep;
