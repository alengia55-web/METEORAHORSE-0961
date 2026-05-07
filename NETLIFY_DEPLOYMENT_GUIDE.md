# Meteora Horse Riding - Netlify Deployment Guide

## 🚀 Quick Deploy Instructions

Your website is ready for Netlify! Follow these steps:

### Option 1: Drag & Drop (Easiest)

1. **Go to Netlify**: Visit [netlify.com](https://netlify.com) and sign in (or create free account)

2. **Drag & Drop**: 
   - Simply drag the `dist/client` folder to the Netlify drop zone
   - Or click "Add new site" → "Deploy manually"

3. **Done!** Your site will be live in seconds at a temporary URL like `random-name-123.netlify.app`

### Option 2: Connect to Git (Recommended for updates)

1. **Push to GitHub/GitLab**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Meteora Horse Riding website"
   git remote add origin YOUR_GIT_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to Netlify Dashboard
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider and repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist/client`
   - Click "Deploy site"

### Option 3: Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Deploy from the project directory
cd /home/user/meteora-horse-riding
netlify deploy --prod
```

## 📁 Important Files

- **`dist/client/`** - Built website (ready to deploy)
- **`netlify.toml`** - Netlify configuration
- **`_redirects`** - Single-page app routing configuration

## 🌐 Custom Domain Setup

After deployment, you can add your custom domain:

1. Go to "Domain settings" in Netlify
2. Click "Add custom domain"
3. Enter your domain (e.g., `meteorahorseriding.com`)
4. Follow DNS configuration instructions
5. Netlify provides free HTTPS automatically!

## 🔧 Build Settings (if needed)

- **Build command**: `npm run build`
- **Publish directory**: `dist/client`
- **Node version**: 18.x or higher

## ✨ Features Included

✅ Professional Meteora Horse Riding website
✅ Responsive mobile-friendly design
✅ Contact form ready
✅ Google Maps integration
✅ Photo gallery with lightbox
✅ Tour booking information
✅ SEO optimized
✅ Fast loading times

## 📞 Website Features

- Hero section with dramatic imagery
- Tour packages (Sunset, Morning, Private)
- Photo gallery (11+ images)
- Customer testimonials
- Booking form
- Location map with directions
- Mobile-responsive navigation
- Professional branding with logo

## 🎨 Customization

To make changes after deployment:
1. Edit files in the project
2. Run `npm run build`
3. Either:
   - Drag new `dist/client` folder to Netlify
   - Or push to Git (if connected) - auto-deploys!

## 📊 Performance

Your website is optimized:
- Compressed assets
- Lazy-loaded images
- Efficient CSS
- Fast page load times

---

**Ready to go live!** 🐴⛰️

Your Meteora Horse Riding website is production-ready and optimized for Netlify deployment.
