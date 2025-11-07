# 📈 Stock Data Analysis Dashboard

A comprehensive, AI-powered stock analysis dashboard built with React, Recharts, and Google Gemini API. Analyze stock data with natural language queries, detect price patterns, identify support/resistance levels, and visualize trends with advanced charting capabilities.

## ✨ Features

### 📊 Core Functionality
- **CSV File Upload**: Import stock data with columns (Timestamp, Open, High, Low, Close, Volume)
- **Date Range Filtering**: Analyze specific time periods with an intuitive date selector
- **Interactive Data Table**: View and navigate through stock data with pagination
- **Real-time Statistics**: Display key metrics (min/max prices, date ranges, total records)

### 🤖 AI-Powered Analysis (Google Gemini)
- **Natural Language Queries**: Ask questions in plain English
  - "How many times did the stock reach 530 and bounce back?"
  - "Find cycles around 532 with 2% tolerance"
  - "Show me support and resistance levels"
  - "What's the average volume when price is around 532?"
  - "Calculate 20-day moving average"
- **Intelligent Function Calling**: Gemini automatically detects the right analysis to run
- **Comprehensive Insights**: Get AI-generated trend analysis and trading recommendations

### 📉 Pattern Detection
- **Price Cycle Detection**: Identify when prices reach a level, rise, and return
  - Customizable anchor price, tolerance percentage, and minimum peak height
  - View cycle count, average duration, and average peak prices
  - Export results to CSV/JSON
- **Support & Resistance Levels**: Automatically detect key price levels
  - Identify the strongest support and resistance points
  - See touch count for each level
  - Visual representation on charts

### 📈 Advanced Analytics
- **Moving Averages**: 
  - Simple Moving Average (SMA) for any period
  - Exponential Moving Average (EMA) for any period
  - Toggle SMA(20), SMA(50), and EMA(12) directly on charts
- **Volatility Indicators**: 
  - Annualized volatility calculation
  - Rolling volatility over custom periods
  - Standard deviation and average daily returns
- **Volume Analysis**: 
  - Analyze volume patterns at specific price levels
  - Volume visualization on price charts
- **Momentum Indicators**: 
  - Price momentum calculation
  - Rate of Change (ROC) indicators
- **Bounce Success Rate**: 
  - Calculate success rate of bounces from support levels
  - Customizable success thresholds

### 📊 Advanced Charting
- **Interactive Price Charts**: Zoom, pan, and explore your data
- **Multiple Overlays**:
  - Moving averages (SMA 20/50, EMA 12)
  - Volume bars
  - Support/resistance lines
  - Price cycle highlighting
- **Customizable Views**: Toggle different indicators on/off
- **Professional Visualization**: Built with Recharts for smooth performance

### 💾 Data Export
- Export analysis results to CSV
- Export complete analyses to JSON
- Download cycle detection results
- Export support/resistance data

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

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

3. **Configure Gemini API Key**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env and add your Gemini API key
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📖 Usage Guide

### 1. Upload Your Stock Data
- Click "Upload CSV" and select your stock data file
- Ensure your CSV has these columns: `Timestamp`, `Open`, `High`, `Low`, `Close`, `Volume`
- The dashboard supports ~11,750 rows efficiently

### 2. Select Date Range
- Use the date range selector to filter data for specific periods
- All analyses will automatically update based on the selected range

### 3. Use Natural Language Queries
Click on example queries or type your own:
- **Price Bounces**: "How many times did the stock reach 530 and bounce back?"
- **Cycle Detection**: "Find cycles around 532 with 2% tolerance from Jan 10 to Jan 20"
- **Support/Resistance**: "Show me all support and resistance levels"
- **Volume Analysis**: "What's the average volume when price cycles around 532?"
- **Moving Averages**: "Calculate 20-day moving average"
- **Volatility**: "What's the volatility of this stock?"
- **Success Rates**: "Calculate success rate of bounces from 530 level"

### 4. Manual Pattern Detection
- Navigate to the "Pattern Detection" section
- Enter:
  - **Price Level A**: The anchor price (e.g., 530)
  - **Tolerance %**: Acceptable variance (e.g., 2 for ±2%)
  - **Min Peak Height**: Minimum rise above anchor price
- Click "Detect Cycles" to see results
- Switch to "Support & Resistance" tab for level detection

### 5. Visualize Results
- View interactive charts with detected patterns
- Toggle moving averages, volume, and other indicators
- Support/resistance levels appear as dashed lines
- Price cycles are highlighted as shaded areas
- Export any results for further analysis

## 🛠️ Technical Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **AI Integration**: Google Gemini API (@google/generative-ai)
- **CSV Parsing**: PapaParse
- **Date Handling**: date-fns

## 🧮 Analysis Functions

The dashboard includes these algorithmic trading-style analysis functions:

1. **analyzePriceCycles**: Detect complete price cycles with customizable parameters
2. **findPriceBounces**: Identify price bounces at specific levels
3. **findSupportResistance**: Automatically detect support and resistance levels
4. **calculateSMA**: Simple Moving Average for any period
5. **calculateEMA**: Exponential Moving Average for any period
6. **calculateVolatility**: Volatility indicators and metrics
7. **analyzeVolumeAtLevel**: Volume analysis at specific price levels
8. **calculateMomentum**: Price momentum and rate of change
9. **calculateBounceSuccessRate**: Success rate of bounces from support levels
10. **countPriceAbove**: Count instances when price crosses a threshold

## 🔑 Gemini API Integration

### Model Configuration
The dashboard uses **Gemini 1.5 Flash** by default for:
- Fast response times
- Cost efficiency
- Excellent accuracy for financial queries

You can switch to **Gemini 1.5 Pro** in the code for more complex pattern recognition.

### Function Calling
The dashboard leverages Gemini's function calling feature to:
1. Parse natural language queries
2. Extract parameters (prices, dates, tolerances)
3. Execute the appropriate analysis function
4. Return structured results

### Cost Optimization Tips
- Gemini 1.5 Flash is more cost-effective for most queries
- The dashboard caches system prompts to reduce token usage
- Function calling is used instead of code generation for safety

## 📊 Sample Data Format

Your CSV file should look like this:

```csv
Timestamp,Open,High,Low,Close,Volume
2025-01-10 09:15:00,530.5,535.2,529.8,532.1,125000
2025-01-10 09:30:00,532.1,533.5,531.0,531.8,98000
...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Google Gemini API for AI-powered analysis
- Recharts for beautiful visualizations
- The React and Vite communities

## 📞 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Built with ❤️ using React, Gemini AI, and Tailwind CSS**
