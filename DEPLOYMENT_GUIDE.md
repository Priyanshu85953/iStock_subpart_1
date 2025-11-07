# 🚀 Deploy Your Stock Analysis Dashboard

## Quick Deploy Options

### Option 1: Vercel (Recommended - FREE) ⭐

#### Step 1: Install Vercel CLI
```powershell
npm install -g vercel
```

#### Step 2: Login to Vercel
```powershell
vercel login
```

#### Step 3: Deploy
```powershell
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **stock-analysis-dashboard** (or your choice)
- Directory? **./** (press Enter)
- Override settings? **N**

#### Step 4: Set Environment Variables
After deployment, add your API key:
```powershell
vercel env add VITE_GEMINI_API_KEY
```
Then paste your API key: `AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4`

#### Step 5: Redeploy with Environment Variable
```powershell
vercel --prod
```

**Done! Your site will be live at: `https://your-project.vercel.app`**

---

### Option 2: Netlify (FREE)

#### Step 1: Install Netlify CLI
```powershell
npm install -g netlify-cli
```

#### Step 2: Login
```powershell
netlify login
```

#### Step 3: Build the Project
```powershell
npm run build
```

#### Step 4: Deploy
```powershell
netlify deploy
```

Select:
- Create & configure new site? **Yes**
- Team? Select your team
- Site name? **stock-analysis-dashboard**
- Publish directory? **dist**

#### Step 5: Add Environment Variables
Go to Netlify Dashboard → Site Settings → Environment Variables
Add: `VITE_GEMINI_API_KEY` = `AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4`

#### Step 6: Deploy to Production
```powershell
netlify deploy --prod
```

---

### Option 3: GitHub Pages (FREE but requires public repo)

#### Step 1: Update vite.config.js
Add base path:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/'
})
```

#### Step 2: Install gh-pages
```powershell
npm install --save-dev gh-pages
```

#### Step 3: Add Scripts to package.json
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

#### Step 4: Deploy
```powershell
npm run deploy
```

---

## 🎯 Recommended: Vercel (Easiest)

Vercel is the easiest and best option because:
- ✅ Free forever for personal projects
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments from Git
- ✅ Environment variables built-in
- ✅ No configuration needed

---

## 🔐 Important: API Key Security

**Current API Key in .env:**
```
AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4
```

**For Production:**
1. Never commit `.env` file to Git (already in .gitignore)
2. Add API key as environment variable in hosting platform
3. Consider getting a new API key specifically for production
4. Set up API key restrictions in Google Cloud Console

---

## 📝 Quick Start (Vercel - 2 Minutes)

```powershell
# 1. Install Vercel
npm install -g vercel

# 2. Deploy
vercel

# 3. Add API key
vercel env add VITE_GEMINI_API_KEY

# 4. Production deploy
vercel --prod
```

**That's it! Your site is live! 🎉**

---

## 🌐 Your Live Site Will Have:

✅ Custom domain (e.g., `stock-analysis.vercel.app`)
✅ HTTPS enabled automatically
✅ Global CDN for fast loading
✅ Automatic deployments on Git push
✅ Environment variables securely stored
✅ Free hosting forever

---

## 🔄 Continuous Deployment

Once deployed, connect your GitHub:
1. Push code to GitHub
2. Link repo in Vercel/Netlify dashboard
3. Every push automatically deploys!

---

## ❓ Need Help?

### Vercel Issues:
- Documentation: https://vercel.com/docs
- Support: https://vercel.com/support

### Netlify Issues:
- Documentation: https://docs.netlify.com
- Support: https://www.netlify.com/support

---

## 📊 After Deployment

Test your live site:
1. Upload stock_data.csv
2. Ask a query: "What is the average closing price?"
3. Verify code display and results work
4. Check mobile responsiveness
5. Test different queries

---

**Ready to deploy? Run: `vercel`** 🚀
