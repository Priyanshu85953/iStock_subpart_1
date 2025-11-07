# 🚀 DEPLOYMENT STEPS - Follow These Commands

## ✅ Your code is ready for deployment!

I've prepared everything. Now follow these steps:

---

## Option 1: Vercel (Recommended - Easiest) ⭐

### Step 1: Login to Vercel
```powershell
vercel login
```
- This will open your browser
- Login with GitHub, GitLab, or Email
- Come back to terminal after login

### Step 2: Deploy (First Time)
```powershell
vercel
```
Answer the prompts:
- **Set up and deploy?** → Y (press Enter)
- **Which scope?** → Select your account (press Enter)
- **Link to existing project?** → N (press Enter)
- **What's your project's name?** → stock-analysis (or press Enter)
- **In which directory is your code located?** → ./ (press Enter)
- **Want to override settings?** → N (press Enter)

### Step 3: Add Your API Key
```powershell
vercel env add VITE_GEMINI_API_KEY production
```
When prompted, paste: `AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4`

### Step 4: Deploy to Production
```powershell
vercel --prod
```

**🎉 DONE! Your site is now live!**

Copy the URL shown (something like: `https://stock-analysis-abc123.vercel.app`)

---

## Option 2: Netlify (Also Easy & Free)

### Step 1: Build the Project
```powershell
npm run build
```

### Step 2: Install Netlify CLI
```powershell
npm install -g netlify-cli
```

### Step 3: Login to Netlify
```powershell
netlify login
```

### Step 4: Deploy
```powershell
netlify deploy
```

Answer:
- **Create & configure a new site?** → Yes
- **Team?** → Select your team
- **Site name?** → stock-analysis-dashboard
- **Publish directory?** → dist

### Step 5: Set Environment Variable
Go to: https://app.netlify.com
- Find your site
- Site Settings → Environment Variables
- Add: `VITE_GEMINI_API_KEY` = `AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4`

### Step 6: Deploy to Production
```powershell
netlify deploy --prod
```

---

## Option 3: Manual Build (Host Anywhere)

### Step 1: Build
```powershell
npm run build
```

### Step 2: Test Build Locally
```powershell
npm run preview
```

### Step 3: Upload `dist` folder
- Upload the entire `dist` folder to any web host
- Examples: AWS S3, Firebase Hosting, GitHub Pages, etc.

---

## 🎯 QUICK START (Just Copy-Paste These):

### For Vercel:
```powershell
vercel login
vercel
vercel env add VITE_GEMINI_API_KEY production
# Paste: AIzaSyBGcChRqGoYqXLzLmAzADs3HE7ZVFbM3t4
vercel --prod
```

### For Netlify:
```powershell
npm run build
npm install -g netlify-cli
netlify login
netlify deploy
# Select: dist folder
netlify deploy --prod
```

---

## ⚠️ Important Notes

1. **API Key Security:**
   - Don't share your deployment URL publicly without API restrictions
   - Consider getting a new API key for production
   - Add domain restrictions in Google Cloud Console

2. **Environment Variable:**
   - Make sure to add `VITE_GEMINI_API_KEY` in hosting platform
   - Without it, queries won't work

3. **Testing After Deploy:**
   - Upload stock_data.csv
   - Try a query: "What is the average closing price?"
   - Verify both code and result panels work

---

## 🆘 Troubleshooting

### "Build failed" error:
```powershell
npm install --legacy-peer-deps
npm run build
```

### "API key not found" in deployed site:
- Make sure environment variable is set in hosting platform
- Variable name must be exactly: `VITE_GEMINI_API_KEY`
- Redeploy after adding environment variable

### CSS not loading:
- Clear browser cache (Ctrl + Shift + R)
- Check if build completed successfully
- Verify dist folder was uploaded

---

## 📊 What Happens After Deploy?

Your live site will have:
- ✅ Custom URL (e.g., stock-analysis-xyz.vercel.app)
- ✅ HTTPS enabled
- ✅ Global CDN
- ✅ Fast loading worldwide
- ✅ All features working (code display, queries, etc.)

---

## 🔄 Update Your Site Later

### If using Vercel:
```powershell
git add .
git commit -m "Updated features"
vercel --prod
```

### If using Netlify:
```powershell
npm run build
netlify deploy --prod
```

---

## 🎉 Ready? Start with:

```powershell
vercel login
```

Then follow the steps above! Your site will be live in 2-3 minutes! 🚀

---

**Need help? Check:**
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com

**Questions? Let me know!**
