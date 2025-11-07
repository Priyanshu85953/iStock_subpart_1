# � Stock Analysis Dashboard

An AI-powered stock market analysis dashboard built with React, Vite, and Google's Gemini AI. Analyze stock data with natural language queries, visualize trends with interactive charts, and detect patterns automatically.

![Stock Analysis Dashboard](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-5.4-purple) ![Gemini AI](https://img.shields.io/badge/Gemini-AI-green)

## ✨ Features

- 🤖 **AI-Powered Analysis**: Ask questions in natural language and let Gemini AI generate custom code to analyze your data
- 📈 **Interactive Charts**: Beautiful, responsive charts with support for moving averages, volume, and technical indicators
- 🎯 **Pattern Detection**: Automatically detect support/resistance levels and price cycles
- 📅 **Date Range Filtering**: Filter data by custom date ranges with an intuitive calendar picker
- 📊 **Real-time Statistics**: View key metrics like average price, volume, highs, and lows
- 🎨 **Demo Mode**: Explore features with sample data before uploading your own
- 📱 **Mobile Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Demo_1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   VITE_GEMINI_API_KEY=your_gemini_api_key_here

   you can also use api key in 'test-api-key.js' file
   ```
   
   To get your API key:
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy and paste it into your `.env` file

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## � Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Usage

### Demo Mode
When you first open the app, you'll see **60 days of realistic demo stock data**. This lets you explore all features before uploading your own CSV file.

### Uploading Your Data

1. Click the **"Upload CSV"** button
2. Select a CSV file with stock data in this format:
   ```csv
   Timestamp,Open,High,Low,Close,Volume
   2025-01-15T09:15:00+05:30,550.5,555.0,548.0,553.5,12345
   ```

### Natural Language Queries

Ask questions in plain English:
- "Show me all stocks where closing price is higher than opening price"
- "What is the average closing price?"
- "Find days with volume greater than 100,000"
- "Calculate the highest price in February"

The AI will generate JavaScript code and execute it to answer your query!

### Chart Features

- **Toggle Volume**: View trading volume as bars
- **Moving Averages**: Enable SMA(20), SMA(50), or EMA(12)
- **Pattern Detection**: Set price levels and tolerance to find cycles
- **Date Range**: Filter chart data by selecting start and end dates

## 🛠️ Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Chart library
- **Google Gemini AI** - Natural language processing
- **PapaParse** - CSV parsing
- **Ant Design** - Date picker component
- **dayjs** - Date manipulation

##  Project Structure

```
Demo_1/
 src/
    components/         # React components
       DataTable.jsx
       DateRangeSelector.jsx
       FileUpload.jsx
       GeminiAnalysis.jsx
       NaturalLanguageQuery.jsx
       PatternDetection.jsx
       Stats.jsx
       StockChart.jsx
    analysis/           # Stock analysis utilities
       stockAnalysis.js
    data/               # Demo data
       demoData.js
    App.jsx             # Main app component
    main.jsx            # Entry point
    index.css           # Global styles
 public/                 # Static assets
 .env                    # Environment variables (create this)
 .gitignore              # Git ignore file
 package.json
 vite.config.js
 tailwind.config.cjs
 README.md
```

##  Environment Variables

Create a `.env` file with the following:

```env
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

**Important**: Never commit your `.env` file to version control!

##  Deployment

### Deploy to Vercel

1. Build the project:
   ```bash
   npm run build
   ```

2. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```

3. Deploy:
   ```bash
   vercel --prod
   ```

4. Add environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to Environment Variables
   - Add `VITE_GEMINI_API_KEY` with your API key

##  Troubleshooting

### API Key Issues
- **404 Error**: Your API key is invalid. Get a new one from [Google AI Studio](https://aistudio.google.com/app/apikey)
- **429 Error**: Rate limit exceeded. Wait a few minutes before making more requests

### CSV Upload Issues
- Ensure your CSV has the correct headers: `Timestamp,Open,High,Low,Close,Volume`
- Check that dates are in ISO format: `2025-01-15T09:15:00+05:30`
- Verify that numeric values don't contain commas or currency symbols

##  Sample CSV Format

```csv
Timestamp,Open,High,Low,Close,Volume
2025-01-15T09:15:00+05:30,550.50,555.00,548.00,553.50,12345
2025-01-15T09:16:00+05:30,553.50,556.00,552.00,554.75,15678
```

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

##  License

MIT License - feel free to use this project for learning or commercial purposes.

##  Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for the powerful language model
- [Recharts](https://recharts.org/) for the beautiful chart library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

**Made with  using React, Vite, and Gemini AI**
