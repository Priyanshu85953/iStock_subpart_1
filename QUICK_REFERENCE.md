# 🚀 Quick Reference Card

## Essential Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Setup

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Edit .env and add your API key
VITE_GEMINI_API_KEY=your_actual_key_here

# 3. Get API key from:
# https://makersuite.google.com/app/apikey
```

## CSV File Format

Required columns:
```
Timestamp, Open, High, Low, Close, Volume
```

Example:
```csv
Timestamp,Open,High,Low,Close,Volume
2025-01-10 09:15:00,530.5,535.2,529.8,532.1,125000
```

## Natural Language Query Examples

### Quick Queries
```
"How many times did the stock reach 530 and bounce back?"
"Find cycles around 532 with 2% tolerance"
"Show me support and resistance levels"
"Calculate 20-day moving average"
"What's the volatility?"
"Analyze volume at 532"
```

### Detailed Queries
```
"Find cycles around 530 with 2% tolerance from Jan 10 to Jan 20"
"Calculate success rate of bounces from 530 level"
"What's the average volume when price cycles around 532?"
"Show me price momentum over 14 days"
```

## Analysis Functions

| Function | Description | Example Query |
|----------|-------------|---------------|
| **analyzePriceCycles** | Detect complete price cycles | "Find cycles around 532" |
| **findPriceBounces** | Find price bounces at levels | "How many times price bounced at 530?" |
| **findSupportResistance** | Identify key levels | "Show support and resistance" |
| **calculateSMA** | Simple moving average | "Calculate 20-day SMA" |
| **calculateEMA** | Exponential moving average | "Show 12-period EMA" |
| **calculateVolatility** | Volatility metrics | "What's the volatility?" |
| **analyzeVolumeAtLevel** | Volume at price level | "Volume at 532?" |
| **calculateMomentum** | Price momentum | "Show momentum over 14 days" |
| **calculateBounceSuccessRate** | Success rate of bounces | "Success rate at 530?" |
| **countPriceAbove** | Count price crossings | "Times price went above 540?" |

## Pattern Detection Parameters

### Price Cycles
- **Price Level A**: Target price (e.g., 530)
- **Tolerance %**: Variance allowed (1-3% typical)
- **Min Peak Height**: Minimum rise (e.g., 5 points)

### Support/Resistance
- **Threshold**: Min touches (default: 3)
- **Tolerance**: Price grouping (default: 1%)

## Chart Features

### Toggleable Overlays
- ☑️ Volume bars
- ☑️ SMA(20) - Green line
- ☑️ SMA(50) - Orange line
- ☑️ EMA(12) - Pink line

### Visual Indicators
- 🟢 Green dashed lines = Support
- 🔴 Red dashed lines = Resistance
- 🟠 Orange shaded areas = Price cycles

## Common Use Cases

### Swing Trading
1. Find support/resistance
2. Detect 3-5 day cycles
3. Check volume confirmation
4. Calculate success rates

### Day Trading
1. Use 1-2 week date range
2. Apply 1-2% tolerance
3. Monitor volume spikes
4. Track momentum

### Long-Term Analysis
1. Use SMA(200) for trend
2. Check volatility patterns
3. Find multi-month cycles
4. Focus on key support levels

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Run query | Enter (in query box) |
| Refresh page | F5 |
| Open DevTools | F12 |

## Export Options

- 📥 **CSV**: For Excel/Google Sheets
- 📥 **JSON**: For programmatic analysis

Available for:
- Price cycle results
- Support/resistance data
- All query results

## Troubleshooting

### No API Response
1. Check `.env` file exists
2. Verify API key is correct
3. Restart dev server
4. Check internet connection

### No Patterns Found
1. Increase tolerance %
2. Expand date range
3. Lower min peak height
4. Verify price level exists in data

### Slow Performance
1. Filter by date range
2. Reduce data size
3. Disable unused chart overlays
4. Close other apps/tabs

## Best Practices

### ✅ DO
- Start with 2% tolerance
- Use date filters for focus
- Export results regularly
- Combine multiple analyses

### ❌ DON'T
- Use extremely tight tolerances (<0.5%)
- Upload incomplete data
- Ignore error messages
- Overload with all overlays at once

## Quick Tips

💡 **Tip 1**: Click example queries to auto-fill  
💡 **Tip 2**: Use AI insights before manual analysis  
💡 **Tip 3**: Higher volatility = higher tolerance needed  
💡 **Tip 4**: Volume confirms price patterns  
💡 **Tip 5**: Export data before closing session  

## Gemini Model Info

**Current Model**: gemini-1.5-flash  
**Best For**: Fast queries, cost efficiency  
**Alternative**: gemini-1.5-pro (more complex analysis)

To change model, edit:
- `src/App.jsx` line 46
- `src/components/GeminiAnalysis.jsx` line 12

## Resources

- 📖 Full Guide: See `USAGE_GUIDE.md`
- 📋 Main Docs: See `README.md`
- 🔑 API Key: https://makersuite.google.com/app/apikey
- 💬 Issues: Open on GitHub

## Support

**Need help?**
1. Check USAGE_GUIDE.md
2. Review README.md
3. Check browser console
4. Open GitHub issue

---

**Version**: 1.0  
**Last Updated**: 2025-01-07  
**Tech Stack**: React + Vite + Gemini + Recharts + Tailwind
