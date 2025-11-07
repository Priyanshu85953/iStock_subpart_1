# 📚 Stock Analysis Dashboard - Complete Usage Guide

## Table of Contents
1. [Quick Start](#quick-start)
2. [Natural Language Queries](#natural-language-queries)
3. [Pattern Detection](#pattern-detection)
4. [Advanced Analytics](#advanced-analytics)
5. [Chart Features](#chart-features)
6. [Best Practices](#best-practices)
7. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Step 1: Setup
1. Install dependencies: `npm install`
2. Create `.env` file from `.env.example`
3. Add your Gemini API key to `.env`
4. Run: `npm run dev`

### Step 2: Upload Data
1. Click the "Upload CSV" button
2. Select your stock data file (must include: Timestamp, Open, High, Low, Close, Volume)
3. Data will automatically load and display statistics

### Step 3: Start Analyzing
- Use the Natural Language Query box for quick insights
- Or navigate to Pattern Detection for manual analysis
- View results on interactive charts

---

## Natural Language Queries

### How It Works
The dashboard uses Google Gemini AI to understand your questions and automatically run the appropriate analysis. Simply type your question in plain English!

### Example Queries by Category

#### 💹 Price Bounces & Cycles
```
"How many times did the stock reach 530 and bounce back?"
"Find cycles around 532 with 2% tolerance"
"Find patterns where price went from 530 to 540 and back"
"Show me all price cycles between January 10 and January 20"
"Detect cycles at 532 with 3% tolerance and minimum 5 point rise"
```

#### 🎯 Support & Resistance
```
"Show me all support and resistance levels"
"Find the strongest support levels"
"What are the key resistance levels?"
"Identify price levels with at least 3 touches"
```

#### 📊 Moving Averages
```
"Calculate 20-day moving average"
"Show me the 50-day SMA"
"Calculate 12-period EMA"
"What's the 200-day moving average?"
```

#### 📈 Volume Analysis
```
"What's the average volume when price is around 532?"
"Analyze volume at 530 level"
"Show me volume patterns at price 535 with 2% tolerance"
```

#### 🌡️ Volatility & Momentum
```
"What's the volatility of this stock?"
"Calculate 20-day volatility"
"Show me price momentum over 14 days"
"What's the rate of change?"
```

#### ✅ Success Rates
```
"Calculate success rate of bounces from 530 level"
"What's the success rate at 532 support with 3% threshold?"
"How often do bounces from 530 result in 5% gains?"
```

#### 📊 General Queries
```
"How many times did price go above 540?"
"Count instances where price exceeded 535"
```

### Understanding Query Results

When you submit a query, you'll see:
1. **Summary**: A text description of what was found
2. **Data Table**: Detailed records of matching instances
3. **Chart Updates**: Visual representation (if applicable)

**Example Result:**
```
Summary: "Found 8 complete cycles around price 532 (±2%). 
         Average duration: 3.5 days, Average peak: 537.8"

Data Table showing each cycle's:
- Start date
- End date  
- Peak price
- Duration
- Start/end prices
```

---

## Pattern Detection

### Price Cycle Detection

**What It Does:** Identifies complete cycles where price reaches a level, rises, and returns to that level.

**How to Use:**
1. Navigate to "Pattern Detection" section
2. Select "Price Cycles" tab
3. Enter parameters:
   - **Price Level A**: Your anchor price (e.g., 530)
   - **Tolerance %**: How close to the price (e.g., 2 = ±2%)
   - **Min Peak Height**: Minimum rise required (e.g., 5 points)
4. Click "🔍 Detect Cycles"

**Example Scenario:**
```
Price Level A: 532
Tolerance: 2%
Min Peak Height: 5

This will find cycles where:
- Price touches 532 (±2%, so 521.36 to 542.64)
- Price rises at least 5 points above 532 (to 537+)
- Price returns to the 532 range
```

**Results Include:**
- Total cycles found
- Average cycle duration (days)
- Average peak price
- Detailed table of each cycle
- Export options (CSV/JSON)

### Support & Resistance Detection

**What It Does:** Automatically identifies key price levels based on frequency of touches.

**How to Use:**
1. Select "Support & Resistance" tab
2. Click "🎯 Find Levels"
3. View results organized by:
   - Support levels (prices that hold)
   - Resistance levels (prices that stop rises)

**Results Show:**
- Price level
- Number of touches
- Color-coded by type (green = support, red = resistance)

**Export Options:**
- CSV format for spreadsheet analysis
- JSON format for programmatic use

---

## Advanced Analytics

### Moving Averages

**Available Types:**
- **SMA (Simple Moving Average)**: Average of last N periods
- **EMA (Exponential Moving Average)**: Weighted average favoring recent data

**Common Periods:**
- **SMA(20)**: Short-term trend (green line)
- **SMA(50)**: Medium-term trend (orange line)
- **SMA(200)**: Long-term trend
- **EMA(12)**: Fast EMA (pink line)
- **EMA(26)**: Slow EMA

**How to Use:**
1. Toggle checkboxes on the chart to show/hide
2. Or use Natural Language: "Calculate 20-day moving average"

**Trading Signals:**
- Price above SMA(20) → Short-term bullish
- SMA(20) crosses above SMA(50) → Golden cross (bullish)
- SMA(20) crosses below SMA(50) → Death cross (bearish)

### Volatility Analysis

**Metrics Provided:**
- Annualized volatility (%)
- Average daily return (%)
- Standard deviation
- Rolling volatility over time

**Query Examples:**
```
"What's the volatility?"
"Calculate 20-day volatility"
"Show me rolling volatility"
```

**Interpretation:**
- High volatility (>30%) = More risk, more opportunity
- Low volatility (<15%) = Stable, less dramatic moves
- Increasing volatility = Uncertainty, potential breakout

### Volume Analysis

**What It Shows:**
- Average volume at specific price levels
- Volume spikes and patterns
- Volume confirmation of price moves

**Query Examples:**
```
"What's the average volume when price is around 532?"
"Show volume at 530 level"
```

**Trading Use:**
- High volume at support = Strong support
- Low volume at resistance = Weak resistance
- Volume + price rise = Confirmed uptrend

### Momentum Indicators

**Metrics:**
- **Momentum**: Price change over N periods
- **ROC (Rate of Change)**: Percentage change

**Query Examples:**
```
"Show me price momentum over 14 days"
"Calculate momentum"
```

**Interpretation:**
- Positive momentum = Upward pressure
- Negative momentum = Downward pressure
- Increasing momentum = Acceleration

---

## Chart Features

### Interactive Controls

**Checkboxes Available:**
- ☑️ Volume: Show/hide volume bars
- ☑️ SMA(20): 20-day simple moving average
- ☑️ SMA(50): 50-day simple moving average
- ☑️ EMA(12): 12-day exponential moving average

### Visual Elements

**Price Line:**
- Blue line showing close prices
- Hover to see exact values

**Support Lines:**
- Green dashed horizontal lines
- Indicate key support levels

**Resistance Lines:**
- Red dashed horizontal lines
- Indicate key resistance levels

**Cycle Highlighting:**
- Orange shaded areas
- Show detected price cycles

**Volume Bars:**
- Blue bars below price chart
- Height indicates volume magnitude

### Chart Interactions

**Hover:** View detailed tooltips with:
- Date
- Close price
- Volume (if enabled)
- Moving average values (if enabled)

**Zoom:** Use mouse wheel or pinch on mobile

**Pan:** Click and drag to move along timeline

---

## Best Practices

### Data Quality
✅ **DO:**
- Use CSV files with complete data
- Ensure consistent timestamp format
- Include all required columns

❌ **DON'T:**
- Upload files with missing data
- Mix different time intervals (e.g., 1min and 5min)

### Query Optimization
✅ **DO:**
- Be specific with price levels and dates
- Use tolerance percentages (1-3% typical)
- Start with broad queries, then narrow down

❌ **DON'T:**
- Use extremely tight tolerances (<0.5%)
- Expect results from illogical parameters

### Analysis Workflow

**Recommended Order:**
1. **Upload & Review**: Load data, check statistics
2. **AI Insights**: Run AI-powered analysis for overview
3. **Support/Resistance**: Identify key levels
4. **Cycle Detection**: Find recurring patterns
5. **Natural Language**: Explore specific questions
6. **Export**: Save findings for reports

### Pattern Detection Tips

**For Price Cycles:**
- Start with 2% tolerance
- Adjust based on stock volatility
- Higher volatility → Higher tolerance
- Use date ranges for focused analysis

**For Support/Resistance:**
- Look for levels with 3+ touches
- Focus on levels near current price
- Combine with volume analysis

---

## Troubleshooting

### Common Issues

#### "Gemini API key not configured"
**Solution:**
1. Create `.env` file from `.env.example`
2. Get API key from https://makersuite.google.com/app/apikey
3. Add to `.env`: `VITE_GEMINI_API_KEY=your_key`
4. Restart dev server: `npm run dev`

#### No Results Found
**Possible Causes:**
- Parameters too strict (reduce tolerance)
- Date range doesn't contain pattern
- Price level never reached in data

**Solutions:**
- Increase tolerance percentage
- Expand date range
- Check if price level exists in your data

#### Chart Not Updating
**Solutions:**
1. Ensure date range is selected
2. Click "Detect Patterns" again
3. Refresh the page
4. Check browser console for errors

#### Slow Performance
**Solutions:**
- Reduce data size (use date filters)
- Disable unnecessary chart overlays
- Close other browser tabs
- Use Gemini 1.5 Flash (already default)

### Error Messages

**"Please enter valid numbers for all fields"**
→ Ensure all inputs are numeric values

**"No data to export"**
→ Run analysis first before exporting

**"Failed to retrieve analysis"**
→ Check API key and internet connection

### Getting Help

1. Check this guide first
2. Review the main README.md
3. Check browser console for error details
4. Open an issue on GitHub with:
   - Error message
   - Steps to reproduce
   - Browser and OS details

---

## Tips for Maximum Insight

### Combine Multiple Analyses
1. Find support levels
2. Check volume at those levels
3. Calculate bounce success rate
4. Verify with AI insights

### Use Date Filtering
- Focus on recent data for current trends
- Compare different time periods
- Isolate specific events

### Export and Document
- Export CSV for Excel analysis
- Save JSON for programmatic use
- Document your findings
- Track patterns over time

### Iterate and Refine
- Start with default parameters
- Adjust based on results
- Compare different tolerance levels
- Test various time periods

---

## Advanced Use Cases

### Swing Trading Setup
1. Identify support/resistance levels
2. Detect cycles with 3-5 day duration
3. Check volume confirmation
4. Calculate success rates >60%

### Day Trading Analysis
1. Use narrow date ranges (1-2 weeks)
2. Focus on tight tolerances (1-2%)
3. Monitor volume spikes
4. Track momentum changes

### Long-Term Investment
1. Use SMA(200) for trend
2. Check volatility patterns
3. Identify multi-month cycles
4. Focus on fundamental support levels

---

**Need more help?** Open an issue or consult the main README.md for technical details.

**Happy Analyzing! 📈**
