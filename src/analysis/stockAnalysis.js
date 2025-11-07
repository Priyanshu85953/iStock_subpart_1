/**
 * Finds how many times the price reached a certain level and then bounced back.
 * @param {Array<object>} data The stock data.
 * @param {number} priceLevel The price level to check for.
 * @param {number} tolerance The tolerance percentage.
 * @returns {object} The analysis result.
 */
export function findPriceBounces({ data, priceLevel, tolerance }) {
  let bounceCount = 0;
  const bounces = [];
  const toleranceValue = priceLevel * (tolerance / 100);
  const lowerBound = priceLevel - toleranceValue;
  const upperBound = priceLevel + toleranceValue;

  let touched = false;

  for (let i = 1; i < data.length; i++) {
    const prevClose = data[i - 1].Close;
    const currentClose = data[i].Close;

    // Check if price enters the tolerance zone
    if (currentClose >= lowerBound && currentClose <= upperBound) {
      touched = true;
    }

    // Check for a bounce
    if (touched) {
      // Bounce up from below
      if (prevClose < lowerBound && currentClose > lowerBound) {
        bounceCount++;
        bounces.push(data[i]);
        touched = false; // Reset after a bounce
      }
      // Bounce down from above
      if (prevClose > upperBound && currentClose < upperBound) {
        bounceCount++;
        bounces.push(data[i]);
        touched = false; // Reset after a bounce
      }
    }
  }

  return {
    summary: `Found ${bounceCount} bounces around price level ${priceLevel} with a ${tolerance}% tolerance.`,
    data: bounces,
  };
}

/**
 * Counts how many times the price went above a certain level.
 * @param {Array<object>} data The stock data.
 * @param {number} priceLevel The price level to check against.
 * @returns {object} The analysis result.
 */
export function countPriceAbove({ data, priceLevel }) {
  let count = 0;
  const instances = [];

  for (let i = 1; i < data.length; i++) {
    const prevClose = data[i - 1].Close;
    const currentClose = data[i].Close;

    if (currentClose > priceLevel && prevClose <= priceLevel) {
      count++;
      instances.push(data[i]);
    }
  }

  return {
    summary: `The price went above ${priceLevel} a total of ${count} times.`,
    data: instances,
  };
}

/**
 * Calculates the Simple Moving Average (SMA) for a given period.
 * @param {Array<object>} data The stock data.
 * @param {number} period The period for the SMA.
 * @returns {Array<object>} The data with SMA values.
 */
export function calculateSMA({ data, period }) {
  const result = data.map((row, index, arr) => {
    if (index < period - 1) {
      return { ...row, sma: null };
    }
    const slice = arr.slice(index - period + 1, index + 1);
    const sum = slice.reduce((acc, val) => acc + val.Close, 0);
    return { ...row, sma: sum / period };
  });

  return {
    summary: `Calculated ${period}-day SMA.`,
    data: result,
  };
}

/**
 * Calculates the Exponential Moving Average (EMA) for a given period.
 * @param {Array<object>} data The stock data.
 * @param {number} period The period for the EMA.
 * @returns {Array<object>} The data with EMA values.
 */
export function calculateEMA({ data, period }) {
  const k = 2 / (period + 1);
  let ema = null;

  const result = data.map((row, index) => {
    if (index < period - 1) {
      return { ...row, ema: null };
    }
    if (index === period - 1) {
      const slice = data.slice(0, period);
      const sum = slice.reduce((acc, val) => acc + val.Close, 0);
      ema = sum / period;
      return { ...row, ema };
    }
    ema = (row.Close - ema) * k + ema;
    return { ...row, ema };
  });

  return {
    summary: `Calculated ${period}-day EMA.`,
    data: result,
  };
}

/**
 * Detects price cycles around a specific price level.
 * @param {Array<object>} data The stock data.
 * @param {number} anchorPrice The price level to detect cycles around.
 * @param {number} tolerancePercent The tolerance percentage.
 * @param {number} minPeakHeight Minimum height above anchor price.
 * @param {string} startDate Start date in ISO format (optional).
 * @param {string} endDate End date in ISO format (optional).
 * @returns {object} The analysis result with detected cycles.
 */
export function analyzePriceCycles({ data, anchorPrice, tolerancePercent, minPeakHeight, startDate, endDate }) {
  const tolerance = anchorPrice * (tolerancePercent / 100);
  const lowerBound = anchorPrice - tolerance;
  const upperBound = anchorPrice + tolerance;

  // Filter by date range if provided
  let filteredData = data;
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    filteredData = data.filter(d => {
      const date = new Date(d.Timestamp);
      return date >= start && date <= end;
    });
  }

  const cycles = [];
  let inCycle = false;
  let cycleStartIndex = -1;
  let peakPrice = -Infinity;
  let peakIndex = -1;

  for (let i = 0; i < filteredData.length; i++) {
    const currentPrice = filteredData[i].Close;

    // Entering cycle zone from below or above
    if (!inCycle && currentPrice >= lowerBound && currentPrice <= upperBound) {
      inCycle = true;
      cycleStartIndex = i;
      peakPrice = currentPrice;
      peakIndex = i;
    } else if (inCycle) {
      // Track the peak
      if (currentPrice > peakPrice) {
        peakPrice = currentPrice;
        peakIndex = i;
      }

      // Completing a cycle: back to anchor zone after reaching minimum peak height
      if (currentPrice >= lowerBound && currentPrice <= upperBound && peakPrice >= anchorPrice + (minPeakHeight || 0)) {
        if (i > cycleStartIndex + 1) { // Ensure it's not the same point
          cycles.push({
            start: filteredData[cycleStartIndex].Timestamp,
            end: filteredData[i].Timestamp,
            peak: peakPrice.toFixed(2),
            peakDate: filteredData[peakIndex].Timestamp,
            duration: ((new Date(filteredData[i].Timestamp) - new Date(filteredData[cycleStartIndex].Timestamp)) / (1000 * 60 * 60 * 24)).toFixed(2),
            startPrice: filteredData[cycleStartIndex].Close.toFixed(2),
            endPrice: filteredData[i].Close.toFixed(2),
          });
          inCycle = false;
        }
      }
    }
  }

  const avgDuration = cycles.length > 0 
    ? (cycles.reduce((acc, c) => acc + parseFloat(c.duration), 0) / cycles.length).toFixed(2)
    : 0;
  const avgPeak = cycles.length > 0
    ? (cycles.reduce((acc, c) => acc + parseFloat(c.peak), 0) / cycles.length).toFixed(2)
    : 0;

  return {
    summary: `Found ${cycles.length} complete cycles around price ${anchorPrice} (±${tolerancePercent}%). Average duration: ${avgDuration} days, Average peak: ${avgPeak}`,
    data: cycles,
    stats: {
      cycleCount: cycles.length,
      avgDuration,
      avgPeak,
      anchorPrice,
      tolerancePercent,
    },
  };
}

/**
 * Identifies support and resistance levels in the data.
 * @param {Array<object>} data The stock data.
 * @param {number} threshold Number of times price must touch a level.
 * @param {number} tolerance Tolerance for price matching (percentage).
 * @returns {object} The analysis result with support and resistance levels.
 */
export function findSupportResistance({ data, threshold = 3, tolerance = 1 }) {
  const pricePoints = data.map(d => d.Close);
  const levels = {};

  // Group prices into levels
  pricePoints.forEach(price => {
    const level = Math.round(price);
    const toleranceValue = level * (tolerance / 100);
    
    let found = false;
    Object.keys(levels).forEach(key => {
      const existingLevel = parseFloat(key);
      if (Math.abs(price - existingLevel) <= toleranceValue) {
        levels[key].count++;
        levels[key].prices.push(price);
        found = true;
      }
    });

    if (!found) {
      levels[level] = { count: 1, prices: [price], avgPrice: level };
    }
  });

  // Calculate average prices and filter by threshold
  const significantLevels = Object.entries(levels)
    .filter(([_, value]) => value.count >= threshold)
    .map(([level, value]) => ({
      level: (value.prices.reduce((a, b) => a + b, 0) / value.prices.length).toFixed(2),
      touches: value.count,
      type: parseFloat(level) < (pricePoints.reduce((a, b) => a + b, 0) / pricePoints.length) ? 'support' : 'resistance',
    }))
    .sort((a, b) => b.touches - a.touches);

  const support = significantLevels.filter(l => l.type === 'support');
  const resistance = significantLevels.filter(l => l.type === 'resistance');

  return {
    summary: `Found ${support.length} support levels and ${resistance.length} resistance levels (minimum ${threshold} touches).`,
    data: significantLevels,
    support,
    resistance,
  };
}

/**
 * Calculates volatility indicators for the stock.
 * @param {Array<object>} data The stock data.
 * @param {number} period The period for volatility calculation.
 * @returns {object} The analysis result with volatility metrics.
 */
export function calculateVolatility({ data, period = 20 }) {
  const returns = [];
  
  for (let i = 1; i < data.length; i++) {
    const ret = (data[i].Close - data[i - 1].Close) / data[i - 1].Close;
    returns.push(ret);
  }

  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - avgReturn, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);
  const annualizedVolatility = (stdDev * Math.sqrt(252) * 100).toFixed(2); // 252 trading days

  // Calculate rolling volatility
  const rollingVolatility = data.map((row, index) => {
    if (index < period) return { ...row, volatility: null };
    
    const periodReturns = [];
    for (let i = index - period + 1; i <= index; i++) {
      if (i > 0) {
        periodReturns.push((data[i].Close - data[i - 1].Close) / data[i - 1].Close);
      }
    }
    
    const periodAvg = periodReturns.reduce((a, b) => a + b, 0) / periodReturns.length;
    const periodVar = periodReturns.reduce((sum, ret) => sum + Math.pow(ret - periodAvg, 2), 0) / periodReturns.length;
    const periodStdDev = Math.sqrt(periodVar);
    
    return { ...row, volatility: (periodStdDev * 100).toFixed(2) };
  });

  return {
    summary: `Annualized volatility: ${annualizedVolatility}%. Average daily return: ${(avgReturn * 100).toFixed(2)}%`,
    data: rollingVolatility,
    metrics: {
      annualizedVolatility: parseFloat(annualizedVolatility),
      avgDailyReturn: parseFloat((avgReturn * 100).toFixed(2)),
      standardDeviation: parseFloat((stdDev * 100).toFixed(2)),
    },
  };
}

/**
 * Analyzes volume patterns during price movements.
 * @param {Array<object>} data The stock data.
 * @param {number} priceLevel The price level to analyze.
 * @param {number} tolerance Tolerance percentage.
 * @returns {object} The analysis result with volume insights.
 */
export function analyzeVolumeAtLevel({ data, priceLevel, tolerance = 2 }) {
  const toleranceValue = priceLevel * (tolerance / 100);
  const lowerBound = priceLevel - toleranceValue;
  const upperBound = priceLevel + toleranceValue;

  const volumeData = data.filter(d => 
    d.Close >= lowerBound && d.Close <= upperBound && d.Volume
  );

  if (volumeData.length === 0) {
    return {
      summary: `No data found at price level ${priceLevel} (±${tolerance}%)`,
      data: [],
    };
  }

  const avgVolume = volumeData.reduce((sum, d) => sum + d.Volume, 0) / volumeData.length;
  const maxVolume = Math.max(...volumeData.map(d => d.Volume));
  const minVolume = Math.min(...volumeData.map(d => d.Volume));

  return {
    summary: `At price ${priceLevel} (±${tolerance}%): ${volumeData.length} occurrences, Avg volume: ${avgVolume.toFixed(0)}, Max: ${maxVolume}, Min: ${minVolume}`,
    data: volumeData,
    metrics: {
      occurrences: volumeData.length,
      avgVolume: Math.round(avgVolume),
      maxVolume,
      minVolume,
      priceLevel,
    },
  };
}

/**
 * Calculates momentum indicators.
 * @param {Array<object>} data The stock data.
 * @param {number} period The period for momentum calculation.
 * @returns {object} The analysis result with momentum data.
 */
export function calculateMomentum({ data, period = 14 }) {
  const momentum = data.map((row, index) => {
    if (index < period) {
      return { ...row, momentum: null, roc: null };
    }
    
    const mom = row.Close - data[index - period].Close;
    const roc = ((row.Close - data[index - period].Close) / data[index - period].Close) * 100;
    
    return {
      ...row,
      momentum: mom.toFixed(2),
      roc: roc.toFixed(2), // Rate of Change
    };
  });

  const avgMomentum = momentum
    .filter(d => d.momentum !== null)
    .reduce((sum, d) => sum + parseFloat(d.momentum), 0) / momentum.filter(d => d.momentum !== null).length;

  return {
    summary: `${period}-period momentum calculated. Average momentum: ${avgMomentum.toFixed(2)}`,
    data: momentum,
    avgMomentum: avgMomentum.toFixed(2),
  };
}

/**
 * Calculates the success rate of price bounces from a level.
 * @param {Array<object>} data The stock data.
 * @param {number} supportLevel The support level to check.
 * @param {number} tolerance Tolerance percentage.
 * @param {number} successThreshold Minimum price increase to consider a successful bounce (percentage).
 * @returns {object} The analysis result with bounce success rate.
 */
export function calculateBounceSuccessRate({ data, supportLevel, tolerance = 2, successThreshold = 3 }) {
  const toleranceValue = supportLevel * (tolerance / 100);
  const lowerBound = supportLevel - toleranceValue;
  const upperBound = supportLevel + toleranceValue;

  const bounces = [];
  let touchedSupport = false;

  for (let i = 0; i < data.length - 5; i++) { // -5 to ensure we have data after the bounce
    const currentPrice = data[i].Close;

    if (currentPrice >= lowerBound && currentPrice <= upperBound) {
      if (!touchedSupport) {
        touchedSupport = true;
        
        // Check next 5 days for success
        let maxIncrease = 0;
        for (let j = i + 1; j < Math.min(i + 6, data.length); j++) {
          const increase = ((data[j].Close - currentPrice) / currentPrice) * 100;
          if (increase > maxIncrease) {
            maxIncrease = increase;
          }
        }

        bounces.push({
          date: data[i].Timestamp,
          price: currentPrice.toFixed(2),
          maxIncrease: maxIncrease.toFixed(2),
          successful: maxIncrease >= successThreshold,
        });
      }
    } else if (currentPrice > upperBound + toleranceValue) {
      touchedSupport = false;
    }
  }

  const successfulBounces = bounces.filter(b => b.successful).length;
  const successRate = bounces.length > 0 
    ? ((successfulBounces / bounces.length) * 100).toFixed(2)
    : 0;

  return {
    summary: `Found ${bounces.length} touches at ${supportLevel}. Success rate: ${successRate}% (${successfulBounces}/${bounces.length} bounces resulted in ${successThreshold}%+ increase)`,
    data: bounces,
    metrics: {
      totalBounces: bounces.length,
      successfulBounces,
      successRate: parseFloat(successRate),
      supportLevel,
      successThreshold,
    },
  };
}