# 🤖 Redliner AI - Contract Comparison & Redline Tool

A modern React application for intelligent comparison of legal documents and contracts with AI-powered redlining visualization.

## Features

### 📄 Document Upload & Processing
- Drag & drop file upload for PDF and Word documents (.pdf, .doc, .docx)
- Support for comparing contract templates with supplier documents
- File validation and size display

### 🔍 AI-Powered Comparison
- Intelligent document comparison using dummy AI API
- Detection of insertions, deletions, and modifications
- Categorized change tracking (Added, Removed, Modified)
- Contextual AI analysis for each change

### 📊 Three-Pane Redline Viewer (Inspired by RedlineNow)
**Side-by-side document comparison with:**
- **Original Document (Left)**: View unmodified contract template
- **Redline Visualization (Center)**: Clear visual highlighting with:
  - Green highlights for additions
  - Red strikethrough for deletions
  - Orange markers for modifications
- **Modified Document (Right)**: View supplier's updated version

### ⚙️ Advanced Controls
- **Synchronized Scrolling**: Keep all three panes in perfect sync
- **Diff Level Toggle**: Switch between word-level and character-level comparisons
- **Multi-View Modes**: Single pane or three-pane layouts
- **Change Filtering**: Filter by change type (Added, Removed, Modified)

### 📋 Change Summary Dashboard
- Real-time statistics (total, added, removed, modified counts)
- Expandable change details with AI reasoning
- Quick accept/reject buttons for each change
- Comment functionality for collaborative review

### 💾 Export & Actions
- Export redline reports (PDF, DOCX)
- Generate clean documents
- Accept/reject individual or all changes

## Tech Stack

- **Frontend**: React 19 with Hooks
- **Build Tool**: Vite
- **Styling**: CSS3 with Flexbox/Grid
- **State Management**: React useState
- **File Handling**: HTML5 File API
- **UI/UX**: Professional gradient design with intuitive workflows

## Project Structure

```
src/
├── components/
│   ├── FileUploadStep.jsx        # File upload interface
│   ├── ComparisonStep.jsx        # AI processing animation
│   ├── ResultsStep.jsx           # Quick results summary
│   └── ComparisonViewer.jsx      # Three-pane redline viewer
├── styles/
│   ├── FileUploadStep.css        # Upload UI styles
│   ├── ComparisonStep.css        # Loading animation styles
│   ├── ResultsStep.css           # Results summary styles
│   └── ComparisonViewer.css      # Redline viewer styles
├── App.jsx                       # Main app component
├── App.css                       # Global app styles
├── index.css                     # Base styles
└── main.jsx                      # React entry point
```

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd redliner-ai
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

Open your browser to `http://localhost:5173` to view the application.

### Available Scripts

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm lint
```

## Usage Workflow

### Step 1: Upload Documents
1. Drag and drop or click to upload your **company contract template**
2. Drag and drop or click to upload the **supplier document**
3. Click "🚀 Start AI Comparison"

### Step 2: AI Processing
- Watch the loading animation while documents are being analyzed
- The system identifies all differences between documents

### Step 3: View Results
- **Summary View**: Quick overview of all changes with statistics
- Click "🔍 View Detailed Comparison" to open the three-pane redline viewer

### Step 4: Detailed Redline Analysis
- Use **Synchronized Scrolling** to navigate all documents together
- View **Original**, **Redline**, and **Modified** versions simultaneously
- Review **AI Analysis** explaining why each change was made
- **Accept**, **Reject**, or **Comment** on individual changes
- Export results or generate clean documents

## Features Demo

### File Upload
- Supports PDF and Microsoft Word formats
- Real-time file size display
- Visual feedback during drag & drop

### Multi-Level Diffing
- **Word Level**: Compare changes at word boundaries (default)
- **Character Level**: Detailed character-by-character comparison

### Change Types
- **✚ Added**: New text inserted by supplier
- **✕ Removed**: Text deleted from original
- **✎ Modified**: Text changed between versions

### Dummy API Integration
The application uses realistic dummy API calls that:
- Simulate 2.5-second processing time
- Return structured change data with AI analysis
- Support future backend integration

## Inspiration

This application is inspired by [RedlineNow](https://github.com/jamietso/RedlineNow), implementing:
- Side-by-side comparison interface
- Synchronized scrolling across panes
- Visual redline highlighting (green/red)
- Sentence-level analysis
- Real-time diffing feedback

## Future Enhancements

- **Real AI Integration**: Connect to GPT-4/Gemini for actual analysis
- **Real PDF/Word Parsing**: Parse complex documents with formatting
- **Collaboration Features**: Real-time multiplayer document review
- **Templates**: Pre-built contract templates by industry
- **Version History**: Track changes over time
- **Comments & Annotations**: Team review capabilities
- **Approval Workflows**: Multi-step document approval process
- **Dark Mode**: User preference for dark theme

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## Support

For issues, questions, or suggestions, please open an issue on the repository.

---

**Built with ❤️ using React & Vite**
