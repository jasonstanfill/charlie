# Cloudflare Pages App

A simple vanilla HTML/CSS/JS web application deployed on Cloudflare Pages.

## Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## Deploying to Cloudflare Pages

### Option 1: Connect Git Repository

1. Push this repository to GitHub/GitLab
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your repository
4. Configure build settings:
   - **Build command**: (leave empty for static sites)
   - **Build output directory**: `/` (root directory)
5. Deploy!

### Option 2: Direct Upload

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Create a new project
3. Use "Direct Upload" option
4. Upload your project files

## Project Structure

```
├── index.html      # Main HTML file
├── style.css       # Styles
├── script.js       # JavaScript functionality
├── .gitignore      # Git ignore rules
└── README.md       # This file
```

## Features

- Responsive design
- Modern CSS with gradients and shadows
- Interactive button with click counter
- Ready for Cloudflare Pages deployment
