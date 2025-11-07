# 🔑 How to Get a Working Gemini API Key

## ❌ Current Problem

Your API key `AIzaSyBkWj_P0gbF_Rn7agGKhYZ5WVr_03zV3pA` is **OUTDATED** and doesn't work with current Gemini models.

**Error**: `models/gemini-1.5-flash is not found for API version v1beta`

---

## ✅ Solution: Get a NEW API Key

### Step 1: Visit Google AI Studio

**🔗 Direct Link: https://aistudio.google.com/app/apikey**

Click the link above or copy-paste it into your browser.

---

### Step 2: Sign In

- Sign in with your **Google Account**
- If you don't have one, create a free Google account first

---

### Step 3: Create API Key

You'll see a page with "Get API key" button:

1. Click **"Get API key"** button (top right or center)
2. You'll see two options:
   - **"Create API key in new project"** ← Choose this (recommended)
   - "Create API key in existing project"
3. Click **"Create API key in new project"**
4. Wait 2-3 seconds...
5. Your new API key will appear! It starts with `AIza...`

---

### Step 4: Copy the API Key

- Click the **📋 Copy** button next to your API key
- Your key will look like: `AIzaSyD...` (35-40 characters)
- **IMPORTANT**: Save it somewhere safe! You can only see it once.

---

### Step 5: Update Your .env File

1. Open your project folder: `D:\from asus\SEM\sem 7\Startup\Demo_1`
2. Open the `.env` file
3. Replace the old key with your NEW key:

```properties
VITE_GEMINI_API_KEY=YOUR_NEW_KEY_HERE
```

**Example:**
```properties
VITE_GEMINI_API_KEY=AIzaSyD1234567890abcdefghijklmnopqrst
```

---

### Step 6: Restart the Server

1. Stop the current server (Ctrl+C in terminal)
2. Run: `npm run dev`
3. Your app will now work with Gemini AI! 🎉

---

## 🧪 Test Your New API Key

After updating the .env file, run this command to test:

```bash
node test-api-key.js
```

**Expected output:**
```
✅ SUCCESS! Model "gemini-1.5-flash" works!
Response: "Hello"

🧪 Testing with stock analysis query...
📥 Gemini Generated Code:
[JavaScript code will appear here]

✅✅✅ YOUR API KEY WORKS! ✅✅✅
```

---

## 📝 Important Notes

### Free Tier Limits
- ✅ **60 requests per minute**
- ✅ **1,500 requests per day**
- ✅ **1 million tokens per minute**
- ✅ **Completely FREE** for development!

### What You Get
- ✅ Dynamic query understanding
- ✅ Gemini AI generates custom code for ANY question
- ✅ No hardcoded patterns
- ✅ Works with any CSV data
- ✅ Smart analysis like a real data analyst

### Security
- ⚠️ Never share your API key publicly
- ⚠️ Don't commit .env file to GitHub
- ⚠️ Keep it private and secure

---

## 🚀 How It Works (After You Get New Key)

### User asks:
> "Show me all stocks where closing price dropped more than 5% from opening"

### What happens:
1. **Your query** → Sent to Gemini AI
2. **Gemini AI** → Analyzes your CSV structure
3. **Gemini AI** → Generates custom JavaScript code:
```javascript
const result = data.filter(row => {
  const open = parseFloat(row.Open);
  const close = parseFloat(row.Close);
  const dropPercent = ((open - close) / open) * 100;
  return dropPercent > 5;
});
const summary = `Found ${result.length} days with >5% drop`;
({ summary, data: result });
```
4. **App** → Executes the code
5. **You** → Get instant results!

---

## 🎯 Example Queries You Can Ask

Once you have the new API key, you can ask ANYTHING:

- ✅ "Show me stocks where closing price dropped more than 5% from opening"
- ✅ "Find the day with the biggest price swing (high - low)"
- ✅ "Which days had volume more than 2x the average?"
- ✅ "Show me all green candles (close > open) with high volume"
- ✅ "Calculate the correlation between volume and price change"
- ✅ "Find patterns where price went up 3 days in a row"
- ✅ "Show me the worst performing days (biggest losses)"
- ✅ "What's the average volume on days when price increased?"

**No hardcoding needed!** Gemini understands and generates code for ANY question!

---

## 📞 Need Help?

If you get any errors after setting up the new key:

1. Make sure you copied the FULL key (35-40 characters)
2. Check there are no spaces before/after the key in .env file
3. Make sure the line starts with: `VITE_GEMINI_API_KEY=`
4. Restart the server: Stop (Ctrl+C) and run `npm run dev` again
5. Run the test: `node test-api-key.js`

---

## 🔗 Quick Links

- 🔑 **Get API Key**: https://aistudio.google.com/app/apikey
- 📚 **Gemini Docs**: https://ai.google.dev/docs
- 💬 **Help Forum**: https://discuss.ai.google.dev/

---

## ✨ Summary

1. Visit: https://aistudio.google.com/app/apikey
2. Click "Create API key in new project"
3. Copy your new key
4. Update `.env` file with new key
5. Restart server: `npm run dev`
6. Test: `node test-api-key.js`
7. Start asking ANY questions! 🎉

**Your app will work like a real AI data analyst!**
