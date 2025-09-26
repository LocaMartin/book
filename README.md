# Markdown Book with Turn.js

A beautiful interactive book interface for displaying markdown content with page turning effects, built with React, Next.js, and Turn.js.

## Features

- 📖 Interactive page turning with Turn.js
- 🎨 Glassmorphism design with narrow black page margins
- 📝 GitHub-style markdown rendering with syntax highlighting
- 📱 Responsive design
- 🚀 Ready for GitHub Pages deployment

## Quick Start

1. Clone this repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Deployment to GitHub Pages

### Automatic Deployment (Recommended)

1. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Set source to "GitHub Actions"

2. **Update Configuration**:
   - Edit `next.config.mjs` and replace `your-repo-name` with your actual repository name
   - If using a custom domain, update the `cname` field in `.github/workflows/deploy.yml`

3. **Push to Main Branch**:
   \`\`\`bash
   git add .
   git commit -m "Deploy markdown book"
   git push origin main
   \`\`\`

The GitHub Action will automatically build and deploy your book to GitHub Pages.

### Manual Deployment

If you prefer manual deployment:

\`\`\`bash
# Build the project
npm run build

# The static files will be in the 'dist' directory
# Upload these files to your GitHub Pages branch
\`\`\`

## Customization

### Adding Your Markdown Files

Replace the `sampleMarkdownContent` array in `app/page.tsx` with your actual markdown files:

\`\`\`javascript
const sampleMarkdownContent = [
  {
    title: "Your Chapter Title",
    content: `# Your Markdown Content
    
Your markdown content here...`
  },
  // Add more chapters...
]
\`\`\`

### Loading from GitHub Repository

To load markdown files directly from your GitHub repository:

\`\`\`javascript
// Add this function to fetch markdown files
const loadMarkdownFromGitHub = async (owner, repo, path) => {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`)
  const data = await response.json()
  
  if (Array.isArray(data)) {
    // Handle directory of files
    const markdownFiles = data.filter(file => file.name.endsWith('.md'))
    const contents = await Promise.all(
      markdownFiles.map(async (file) => {
        const fileResponse = await fetch(file.download_url)
        const content = await fileResponse.text()
        return {
          title: file.name.replace('.md', ''),
          content: content
        }
      })
    )
    return contents
  } else {
    // Handle single file
    const fileResponse = await fetch(data.download_url)
    const content = await fileResponse.text()
    return [{
      title: data.name.replace('.md', ''),
      content: content
    }]
  }
}
\`\`\`

### Styling Customization

The book uses glassmorphism design with these key classes:
- `.glassmorphism` - Semi-transparent background with backdrop blur
- `.book-page` - Individual page styling with black margins
- Modify `app/globals.css` for custom styling

## Technologies Used

- **React 19** - UI framework
- **Next.js 14** - React framework with static export
- **Turn.js** - Page turning animations
- **Marked.js** - Markdown parsing
- **Highlight.js** - Syntax highlighting
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Browser Support

- Modern browsers with CSS backdrop-filter support
- Mobile responsive design
- Touch gestures for page turning on mobile devices

## License

MIT License - feel free to use this for your own projects!
