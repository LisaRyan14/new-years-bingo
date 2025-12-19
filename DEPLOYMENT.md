# Deployment Guide

This app is a static website (HTML, CSS, JavaScript) that can be easily deployed to various free hosting platforms. Here are the best options:

## Option 1: GitHub Pages (Recommended - Easiest & Free)

**Best for:** If you already use GitHub or want version control

### Steps:

1. **Create a GitHub repository** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/new-years-bingo.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **main** branch and **/ (root)** folder
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/new-years-bingo/`

**Pros:** Free, easy, automatic updates when you push changes  
**Cons:** Requires a GitHub account

---

## Option 2: Netlify (Drag & Drop - Super Easy)

**Best for:** Quick deployment without git

### Steps:

1. Go to [netlify.com](https://netlify.com) and sign up (free)

2. **Drag & Drop Method**:
   - Drag your entire project folder onto the Netlify dashboard
   - Your site is live instantly!
   - You'll get a URL like: `https://random-name-123.netlify.app`

3. **Or use Netlify Drop**:
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag your folder
   - Done!

**Pros:** Easiest method, free, custom domain support  
**Cons:** Need to manually drag folder for updates (or connect git)

---

## Option 3: Vercel (Great for Git Integration)

**Best for:** If you want automatic deployments from GitHub

### Steps:

1. Push your code to GitHub (see Option 1, step 1)

2. Go to [vercel.com](https://vercel.com) and sign up with GitHub

3. Click **"New Project"** → Import your repository

4. Click **Deploy** (no configuration needed!)

5. Your site is live at: `https://your-project.vercel.app`

**Pros:** Free, automatic deployments, great performance  
**Cons:** Requires GitHub account

---

## Option 4: Surge.sh (Command Line - Fast)

**Best for:** Developers comfortable with command line

### Steps:

1. Install Surge:
   ```bash
   npm install -g surge
   ```

2. Deploy:
   ```bash
   cd /path/to/new-years-bingo
   surge
   ```
   - Enter your email
   - Choose a domain name (or use the suggested one)
   - Done!

**Pros:** Very fast, simple, free  
**Cons:** Requires command line knowledge

---

## Option 5: Firebase Hosting (Google)

**Best for:** If you want Google's infrastructure

### Steps:

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login:
   ```bash
   firebase login
   ```

3. Initialize:
   ```bash
   firebase init hosting
   ```
   - Select your project folder
   - Set public directory to `.` (current directory)
   - Configure as single-page app: **No**
   - Don't overwrite index.html: **No**

4. Deploy:
   ```bash
   firebase deploy
   ```

**Pros:** Free tier, reliable, Google infrastructure  
**Cons:** More setup steps

---

## Quick Comparison

| Platform | Difficulty | Setup Time | Best For |
|----------|-----------|------------|----------|
| **GitHub Pages** | ⭐ Easy | 5 min | Already using GitHub |
| **Netlify Drop** | ⭐⭐ Very Easy | 2 min | Quickest deployment |
| **Vercel** | ⭐ Easy | 5 min | Automatic deployments |
| **Surge** | ⭐⭐ Medium | 3 min | Command line users |
| **Firebase** | ⭐⭐⭐ Medium | 10 min | Google ecosystem |

---

## Recommendation

**For most users:** Start with **Netlify Drop** - it's the fastest way to get your app online!

**For ongoing updates:** Use **GitHub Pages** or **Vercel** - they automatically update when you push changes.

---

## Sharing Your App

Once deployed, share the URL with your friends! They can:
- Create their own accounts
- Save their resolutions (stored in their browser)
- Generate and print their bingo cards

**Note:** Each user's data is stored locally in their browser (localStorage), so each person needs to create their own account when they visit the site.

