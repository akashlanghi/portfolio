# Akash Langhi - Electrical Engineering Portfolio

## GitHub Pages Deployment Guide

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `portfolio-akash` (or any name)
3. Make it **Public**
4. Click **Create repository**

### Step 2: Upload Files
Upload these files to your repository:
- `index.html` - Main portfolio page
- `diagrams.html` - Diagrams display page
- `styles.css` - Stylesheet
- `script.js` - JavaScript
- `2610nanoai.jpg` - Profile photo
- `images/` folder containing:
  - `autocad1.jpeg`
  - `autocad2.jpeg`
  - `autocad3.jpeg`

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Click **Pages** in left sidebar
3. Source: Select **Deploy from a branch**
4. Branch: Select **main** and **/ (root)** folder
5. Click **Save**
6. Wait 2-3 minutes for deployment
7. Your site will be at: `https://yourusername.github.io/portfolio-akash/`

### Image Paths (Important!)
Images use **relative paths** which work on GitHub Pages:
- Hero image: `2610nanoai.jpg`
- Diagram images: `images/autocad1.jpeg`

Make sure the `images/` folder is uploaded to the repository root.

### Troubleshooting Images Not Showing
1. Check image files are committed to the repo
2. Verify image paths are correct (case-sensitive!)
3. Use browser DevTools (F12) → Network tab to check image loading
4. Common issues:
   - Wrong file extension (.jpg vs .jpeg)
   - Images not included in git commit
   - Case sensitivity (use lowercase: `.jpeg`)

### Live Site
After deployment, your portfolio will be live at:
`https://yourusername.github.io/repository-name/`