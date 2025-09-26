# Deployment Guide

## GitHub Pages Deployment

### Prerequisites
- GitHub repository with your markdown book code
- GitHub account with Pages enabled

### Step-by-Step Deployment

#### 1. Repository Setup
\`\`\`bash
# Clone or create your repository
git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name

# Install dependencies
npm install
\`\`\`

#### 2. Configuration
Update `next.config.mjs`:
\`\`\`javascript
// Replace 'your-repo-name' with your actual repository name
basePath: process.env.NODE_ENV === 'production' ? '/your-actual-repo-name' : '',
assetPrefix: process.env.NODE_ENV === 'production' ? '/your-actual-repo-name/' : '',
\`\`\`

#### 3. GitHub Pages Settings
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll to "Pages" section
4. Set "Source" to "GitHub Actions"

#### 4. Deploy
\`\`\`bash
# Commit your changes
git add .
git commit -m "Initial deployment setup"
git push origin main
\`\`\`

The GitHub Action will automatically:
- Install dependencies
- Build the Next.js project
- Export static files
- Deploy to GitHub Pages

#### 5. Access Your Book
Your book will be available at:
`https://yourusername.github.io/your-repo-name/`

### Custom Domain (Optional)

1. Add a `CNAME` file to your repository root:
\`\`\`
your-custom-domain.com
\`\`\`

2. Update `.github/workflows/deploy.yml`:
\`\`\`yaml
cname: your-custom-domain.com
\`\`\`

3. Configure DNS settings with your domain provider

### Troubleshooting

**Build Fails:**
- Check Node.js version (use 18+)
- Verify all dependencies are installed
- Check for TypeScript errors

**Pages Not Loading:**
- Verify basePath in next.config.mjs matches repository name
- Check GitHub Pages source is set to "GitHub Actions"
- Ensure main branch has the latest code

**Assets Not Loading:**
- Confirm assetPrefix is correctly set
- Check browser console for 404 errors
- Verify all external CDN links are accessible

### Alternative Deployment Methods

#### Vercel (Recommended for development)
\`\`\`bash
npm install -g vercel
vercel --prod
\`\`\`

#### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

#### Manual Static Hosting
\`\`\`bash
npm run build
# Upload 'dist' folder contents to any static hosting service
