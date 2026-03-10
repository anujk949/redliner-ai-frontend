# Redliner AI - User Guide

## Quick Start

### 1. Opening the Application
- Navigate to `http://localhost:5173` in your web browser
- You'll see the **Redliner AI** homepage with a three-step process indicator

### 2. Step 1: Upload Documents

**Contract Template:**
- Drag and drop your company's contract template onto the left upload box
- Or click the upload box to browse for a file
- Supported formats: PDF (.pdf), Word (.doc, .docx)

**Supplier Document:**
- Drag and drop the supplier's document onto the right upload box
- Or click to browse

**Status:**
- File names and sizes appear once uploaded
- You can remove files with the ✕ button
- The "Start AI Comparison" button becomes active when both files are uploaded

### 3. Step 2: AI Comparison

- Click "🚀 Start AI Comparison" 
- The application will show a loading animation with progress bar
- Processing typically takes 2-3 seconds (simulated for demo)
- Once complete, you'll automatically advance to Step 3

### 4. Step 3: Quick Results Summary

**Statistics Dashboard:**
- **Total Changes**: Overall count of differences found
- **Added** (✚): Count of additions by supplier
- **Removed** (✕): Count of deletions by supplier
- **Modified** (✎): Count of changed sections

**Change Filters:**
- Click buttons to filter: All, Added, Removed, or Modified
- Shows count of each type

**Change List:**
- Click any change to expand and view details
- See original text, modified text, and AI reasoning
- Buttons available: Accept, Reject, Add Comment

**Actions:**
- **← Start Over**: Go back to upload new documents
- **🔍 View Detailed Comparison**: Open the professional redline viewer
- **📥 Export Redline Report**: Export as PDF or DOCX
- **💾 Generate Clean Document**: Create supplier's version

## Detailed Redline Viewer

### Accessing the Viewer
1. From the Quick Results page, click "🔍 View Detailed Comparison"
2. The three-pane viewer will open in full screen

### Understanding the Three Panes

**Left Pane: Original Document**
- Shows your company's original contract
- Black text on light background
- Represents the "before" state

**Center Pane: Redline Visualization**
- Shows all changes with highlighting:
  - 🟩 **Green**: Text added by supplier
  - 🟥 **Red strikethrough**: Text removed by supplier
  - 🟨 **Orange**: Modified sections
- Click any change to highlight it in the summary panel

**Right Pane: Modified Document**
- Shows the supplier's updated version
- Black text on light background
- Represents the "after" state

### Toolbar Controls

**Diff Level:**
- **Word Level**: Compare changes by words (default, clearer)
- **Character Level**: Compare by individual characters (more detailed)

**Sync Scroll** (Checkbox):
- ✓ Enabled (default): All three panes scroll together
- ☐ Disabled: Scroll each pane independently

**View Mode:**
- **Three Panes**: See all documents simultaneously
- **Original Only**: Focus on company's version
- **Redline Only**: Focus on changes
- **Modified Only**: Focus on supplier's version

### Summary Panel

Located at the bottom right:

**Change Statistics:**
- Badges showing total count and breakdown by type

**Change List:**
- Shows all modifications from both documents
- Click to select and highlight in redline
- Displays change type, section name, and preview text

### Action Buttons

At the bottom:

- **📥 Export as PDF**: Save redline as PDF file
- **📄 Export as DOCX**: Save redline as Word document
- **✓ Accept All Changes**: Approve all modifications
- **← Back to Results**: Return to summary view

## Tips & Tricks

### Efficient Review
1. Start with **Word Level** comparison for overview
2. Use **Sync Scroll** to navigate both documents together
3. Switch to **Character Level** for critical sections
4. Use **view filters** to focus on specific change types

### Finding Specific Changes
1. Use the summary panel to see all changes
2. Click a change in the summary to highlight it
3. It will also be highlighted in the redline pane

### Handling Modifications
1. Review the original and modified text side-by-side
2. Read the AI reasoning explaining the change
3. Decide to Accept, Reject, or Comment
4. Make bulk decisions with "Accept All"

### Exporting Results
1. After reviewing all changes, click Export
2. Choose format: PDF or DOCX
3. File will be downloaded to your computer
4. Opens with your default document viewer

## File Formats

### Accepted Input Formats
- **PDF**: `.pdf` files up to any size
- **Word**: `.doc` and `.docx` Microsoft Word documents

### Exported Formats
- **PDF**: Professional document with formatting
- **DOCX**: Microsoft Word format for editing

## Change Analysis

### AI-Powered Insights
Each change includes AI reasoning explaining:
- Why the change was made
- What it might indicate about supplier concerns
- Potential impact on contract

### Change Types

**Added (✚ Green)**
- Supplier inserted new text
- Examples: New liability clause, Additional warranty period

**Removed (✕ Red)**
- Supplier deleted existing text
- Examples: Removed warranty, Deleted limitation clause

**Modified (✎ Orange)**
- Supplier changed existing text
- Examples: Changed payment terms, Modified notice period

## Troubleshooting

### Files Not Uploading
- Check file format (must be PDF or Word)
- Try a different file
- Clear browser cache and refresh

### Comparison Not Starting
- Ensure BOTH files are uploaded
- Check browser console for errors
- Try starting over

### Display Issues
- Refresh the browser (F5)
- Try a different browser
- Clear browser cache

### Scroll Not Synchronizing
- Check "Sync Scroll" checkbox is enabled
- Try refreshing the page
- Try switching to single-pane view then back

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Esc` | Close detail panel (when expanded) |
| `↑ / ↓` | Scroll panes (when focused) |
| `Click` | Select/expand changes |

## Best Practices

1. **Upload Clean Files**: Ensure files are properly formatted before uploading
2. **Review Systematically**: Go through changes in order, don't skip
3. **Use Filters**: Focus on one type of change at a time for clarity
4. **Document Decisions**: Use comments to explain acceptance/rejection
5. **Export Early**: Save results before closing the application
6. **Version Control**: Keep copies of original and supplier files

## Next Steps

After reviewing changes:
1. Accept or reject modifications based on your requirements
2. Negotiate with supplier on rejected items
3. Export the final redline report
4. Generate a clean document with accepted changes
5. Share results with your team for approval

---

**Questions?** Check the main README.md for technical documentation or open an issue in the repository.
