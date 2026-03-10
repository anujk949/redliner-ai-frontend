import { useState } from 'react';
import './App.css';
import TemplateUploadStep from './components/TemplateUploadStep';
import PlaybookStep from './components/PlaybookStep';
import SupplierAnalysisStep from './components/SupplierAnalysisStep';
import FinalDocumentStep from './components/FinalDocumentStep';

function App() {
  const [step, setStep] = useState('template-upload'); // template-upload, playbook, supplier-analysis, final-document
  const [templateFile, setTemplateFile] = useState(null);
  const [playbook, setPlaybook] = useState(null);
  const [supplierFile, setSupplierFile] = useState(null);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Stage 1: Template Upload
  const handleTemplateSelected = (file) => {
    setTemplateFile(file);
  };

  const handleProceedToPlaybook = () => {
    setStep('playbook');
  };

  // Stage 2: Playbook Review
  const handlePlaybookChange = (content) => {
    setPlaybook(content);
  };

  const handleBackFromPlaybook = () => {
    setStep('template-upload');
  };

  const handleProceedToSupplierAnalysis = () => {
    setStep('supplier-analysis');
  };

  // Stage 3: Supplier Analysis
  const handleSupplierFileSelected = (file) => {
    setSupplierFile(file);
  };

  const handleBackFromSupplierAnalysis = () => {
    setStep('playbook');
  };

  const handleAnalyzeDocument = async () => {
    setIsLoading(true);

    // Simulate API call with dummy data
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const dummyResults = {
      contractTitle: templateFile?.name || 'Contract Template',
      supplierTitle: supplierFile?.name || 'Supplier Document',
      changes: [
        {
          id: 1,
          type: 'modified',
          section: 'Payment Terms',
          original: 'Payment shall be made within 30 days of invoice',
          modified: 'Payment shall be made within 45 days of invoice',
          reason: 'Supplier requested extended payment terms',
        },
        {
          id: 2,
          type: 'added',
          section: 'Confidentiality',
          original: '',
          modified: 'The supplier agrees to maintain confidentiality of all proprietary information shared during the term of this agreement.',
          reason: 'Supplier added new confidentiality clause',
        },
        {
          id: 3,
          type: 'removed',
          section: 'Warranty',
          original: 'Warranty period extended to 2 years from delivery',
          modified: '',
          reason: 'Supplier removed extended warranty clause',
        },
        {
          id: 4,
          type: 'modified',
          section: 'Liability Cap',
          original: 'Liability capped at 100% of contract value',
          modified: 'Liability capped at 50% of contract value',
          reason: 'Supplier reduced liability exposure',
        },
        {
          id: 5,
          type: 'added',
          section: 'Force Majeure',
          original: '',
          modified: 'Neither party shall be liable for delays caused by acts of God or unforeseen circumstances.',
          reason: 'Supplier added force majeure protection',
        },
        {
          id: 6,
          type: 'modified',
          section: 'Termination Notice',
          original: 'Either party may terminate with 30 days written notice',
          modified: 'Either party may terminate with 60 days written notice',
          reason: 'Supplier requires additional notice period',
        },
      ],
      summary: {
        total: 6,
        added: 2,
        removed: 1,
        modified: 3,
      },
    };

    setResults(dummyResults);
    setIsLoading(false);
  };

  const handleApproveChanges = (changeStates) => {
    setStep('final-document');
  };

  // Stage 4: Final Document
  const handleReset = () => {
    setStep('template-upload');
    setTemplateFile(null);
    setPlaybook(null);
    setSupplierFile(null);
    setResults(null);
  };

  const handleBackFromFinalDocument = () => {
    setStep('supplier-analysis');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🤖 Redliner AI</h1>
          <p>Intelligent Contract Analysis & Review</p>
        </div>
      </header>

      <main className="app-main">
        <div className="step-indicator">
          <div className={`step ${step === 'template-upload' ? 'active' : !['template-upload'].includes(step) ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Upload Template</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step === 'playbook' ? 'active' : ['supplier-analysis', 'final-document'].includes(step) ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Review Playbook</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step === 'supplier-analysis' ? 'active' : step === 'final-document' ? 'completed' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Analyze Document</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step === 'final-document' ? 'active' : ''}`}>
            <div className="step-number">4</div>
            <div className="step-label">Final Document</div>
          </div>
        </div>

        <div className="step-content">
          {step === 'template-upload' && (
            <TemplateUploadStep
              templateFile={templateFile}
              onTemplateSelected={handleTemplateSelected}
              onProceed={handleProceedToPlaybook}
            />
          )}

          {step === 'playbook' && (
            <PlaybookStep
              templateFile={templateFile}
              playbook={playbook}
              onPlaybookChange={handlePlaybookChange}
              onProceed={handleProceedToSupplierAnalysis}
              onBack={handleBackFromPlaybook}
            />
          )}

          {step === 'supplier-analysis' && (
            <SupplierAnalysisStep
              supplierFile={supplierFile}
              onSupplierFileSelected={handleSupplierFileSelected}
              onAnalyze={handleAnalyzeDocument}
              onBack={handleBackFromSupplierAnalysis}
              isLoading={isLoading}
              analysisResults={results}
              onApproveChanges={handleApproveChanges}
            />
          )}

          {step === 'final-document' && (
            <FinalDocumentStep
              results={results}
              onBack={handleBackFromFinalDocument}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Redliner AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
