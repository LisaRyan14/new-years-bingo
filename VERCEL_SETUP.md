# Vercel Deployment Guide

Follow these steps to deploy your New Year's Resolution Bingo app to Vercel:

## Step 1: Push Your Code to GitHub

First, make sure your code is pushed to GitHub:

```bash
# If you haven't already, add and commit your changes:
git add .
git commit -m "Add account functionality and New Year's decorations"
git push
```

**Note:** If you get authentication errors, you may need to:
- Set up SSH keys, or
- Use GitHub Desktop, or
- Push manually through GitHub's web interface

## Step 2: Sign Up for Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (recommended - easiest integration)
4. Authorize Vercel to access your GitHub account

## Step 3: Deploy Your Project

1. Once logged in, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find **"new-years-bingo"** (or your repository name)
4. Click **"Import"**

## Step 4: Configure Deployment

Vercel will auto-detect your project settings. You should see:

- **Framework Preset:** Other (or automatically detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** Leave empty (no build needed for static site)
- **Output Directory:** Leave empty (serving from root)

**Just click "Deploy"** - no changes needed!

## Step 5: Your Site is Live! 🎉

After deployment (takes ~30 seconds), you'll get:
- **Production URL:** `https://your-project-name.vercel.app`
- **Deployment Status:** Success ✅

## Step 6: Share with Friends

Share your Vercel URL with your friends! They can:
- Visit the site
- Create their own accounts
- Save their resolutions
- Generate and print bingo cards

## Automatic Updates

**Best part:** Every time you push changes to GitHub, Vercel automatically:
- Detects the changes
- Rebuilds and redeploys your site
- Updates the live site (usually takes ~30 seconds)

No manual deployment needed!

## Custom Domain (Optional)

Want a custom domain like `bingo.yourname.com`?

1. Go to your project in Vercel
2. Click **Settings** → **Domains**
3. Add your domain
4. Follow the DNS configuration instructions

## Troubleshooting

**If your site doesn't load:**
- Check the deployment logs in Vercel dashboard
- Make sure `index.html` is in the root directory
- Verify all files (index.html, styles.css, script.js) are committed

**If you need to redeploy:**
- Just push new changes to GitHub - Vercel does it automatically!
- Or click "Redeploy" in the Vercel dashboard

---

**That's it!** Your app is now live and ready to share! 🎊

