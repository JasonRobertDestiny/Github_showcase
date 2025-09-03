# Vercel Deployment Guide

## 🚀 Deploying to Vercel

### 1. Connect Your Repository

1. **Sign in to [Vercel](https://vercel.com)**
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect the framework as "Vite"

### 2. Configure Environment Variables

In your Vercel project dashboard, add these environment variables:

```bash
# GitHub API Token (optional but recommended)
VITE_GITHUB_TOKEN=your_github_token_here

# Your GitHub username (optional)
VITE_GITHUB_USERNAME=your_github_username
```

**Getting a GitHub Token:**
1. Go to [GitHub Settings > Developer Settings > Personal Access Tokens](https://github.com/settings/tokens)
2. Click "Generate new token"
3. Select scopes: `public_repo`, `read:user`
4. Generate and copy the token

### 3. Deploy

Click "Deploy" - Vercel will automatically:
- Install dependencies
- Build the project using `npm run build`
- Deploy the `dist` folder

### 4. Custom Domain (Optional)

1. Go to your project's "Settings" tab
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## 📋 Deployment Checklist

- [ ] Repository is pushed to GitHub
- [ ] Environment variables are configured in Vercel
- [ ] Build process completes successfully
- [ ] All routes are working correctly
- [ ] GitHub API is functioning (if using real data)
- [ ] Custom domain is configured (if applicable)

## 🔧 Troubleshooting

### Build Issues
- Check `package.json` for correct build scripts
- Ensure all dependencies are properly listed
- Verify TypeScript configuration

### Environment Variables
- Make sure variables are prefixed with `VITE_` for Vite
- Double-check GitHub token scopes
- Ensure token is not expired

### GitHub API Issues
- Verify token has correct permissions
- Check API rate limits
- Ensure username is correct

## 🌍 Production Features

The deployed site includes:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Continuous Deployment
- ✅ Automatic rollbacks
- ✅ Performance monitoring
- ✅ Analytics integration

## 🔄 Continuous Deployment

Every push to your main branch will automatically:
1. Trigger a new build
2. Run tests (if configured)
3. Deploy to production
4. Update the live site

## 📊 Monitoring

Vercel provides:
- Build logs and status
- Performance metrics
- Error tracking
- Visitor analytics
- Uptime monitoring