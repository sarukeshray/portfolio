# Deployment Guide

This guide will help you deploy your portfolio website for free on popular hosting platforms.

## Option 1: Vercel (Recommended)

Vercel is the recommended platform for deploying React applications - it's fast, free, and easy to use.

### Steps:

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com) and create a new repository
   - Push your portfolio code to this repository

2. **Sign Up for Vercel**
   - Go to [Vercel](https://vercel.com)
   - Sign up with your GitHub account

3. **Import Your Project**
   - Click "New Project" in the Vercel dashboard
   - Select your portfolio repository from GitHub
   - Vercel will automatically detect it's a Vite/React project

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site is now live at `your-project-name.vercel.app`

5. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow the DNS instructions provided

### Automatic Updates
Every time you push to your main branch, Vercel will automatically rebuild and deploy your site!

---

## Option 2: Netlify

Netlify is another excellent free hosting option.

### Steps:

1. **Create a GitHub Repository**
   - Push your portfolio code to GitHub

2. **Sign Up for Netlify**
   - Go to [Netlify](https://netlify.com)
   - Sign up with your GitHub account

3. **Import Your Project**
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account and select your repository

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

5. **Deploy**
   - Click "Deploy site"
   - Your site will be live at a random Netlify URL

6. **Custom Domain (Optional)**
   - Go to Domain Settings
   - Add your custom domain and follow DNS instructions

---

## Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   Add your repo name as base:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Set source to "gh-pages" branch

---

## Custom Domain Setup

To connect a custom domain (e.g., `sarukesh.dev`):

### For Vercel/Netlify:
1. Add your domain in the platform's domain settings
2. Update your domain's DNS records:
   - For apex domain: Add an A record pointing to the platform's IP
   - For subdomain: Add a CNAME record pointing to your deployment URL

### Common DNS Settings:

**Vercel:**
- A Record: `76.76.19.19`
- CNAME: `cname.vercel-dns.com`

**Netlify:**
- A Record: Check Netlify dashboard for current IP
- CNAME: `your-site.netlify.app`

---

## Environment Variables

If you add any environment variables (API keys, etc.), make sure to:
1. Add them in your hosting platform's environment variables settings
2. Never commit sensitive keys to your repository

---

## Troubleshooting

### Build Fails
- Make sure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run build` locally first

### 404 on Page Refresh
- This is a SPA routing issue
- Add a `_redirects` file to public folder:
  ```
  /* /index.html 200
  ```

### Images Not Loading
- Make sure images are in the `public` folder or properly imported
- Check file paths are correct

---

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
