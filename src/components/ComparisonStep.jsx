import '../styles/ComparisonStep.css';

function ComparisonStep({ isLoading }) {
  return (
    <div className="comparison-step">
      <div className="loader-container">
        <div className="spinner"></div>
        <h2>🤔 Analyzing Documents</h2>
        <p>Our AI is comparing your documents and identifying all differences...</p>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
        <div className="progress-text">
          {isLoading ? 'Processing...' : 'Complete!'}
        </div>
      </div>
    </div>
  );
}

export default ComparisonStep;
