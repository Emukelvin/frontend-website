// ============================================
// TradingHub - Chart Configuration
// Using ApexCharts for real-time data visualization
// ============================================

/**
 * Generate sample candlestick data for demonstration
 * TODO: Replace with real API data from providers like:
 * - Alpha Vantage
 * - Finnhub
 * - CoinGecko (for crypto)
 * - TradingView API
 */
function generateCandlestickData(days = 30, basePrice = 100) {
    const data = [];
    let price = basePrice;
    const now = new Date();
    
    for (let i = days; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        // Generate realistic price movements
        const open = price;
        const volatility = price * 0.02; // 2% volatility
        const close = price + (Math.random() - 0.5) * volatility;
        const high = Math.max(open, close) + Math.random() * volatility * 0.5;
        const low = Math.min(open, close) - Math.random() * volatility * 0.5;
        
        data.push({
            x: date.getTime(),
            y: [open.toFixed(2), high.toFixed(2), low.toFixed(2), close.toFixed(2)]
        });
        
        price = close;
    }
    
    return data;
}

/**
 * Generate sample line chart data
 */
function generateLineData(points = 50, baseValue = 100, volatility = 0.02) {
    const data = [];
    let value = baseValue;
    const now = new Date();
    
    for (let i = points; i >= 0; i--) {
        const date = new Date(now);
        date.setHours(date.getHours() - i);
        
        value = value + (Math.random() - 0.5) * value * volatility;
        
        data.push({
            x: date.getTime(),
            y: value.toFixed(2)
        });
    }
    
    return data;
}

/**
 * Common chart options for ApexCharts
 */
const commonChartOptions = {
    chart: {
        type: 'candlestick',
        height: 350,
        background: 'transparent',
        foreColor: '#787b86',
        toolbar: {
            show: true,
            tools: {
                download: true,
                selection: true,
                zoom: true,
                zoomin: true,
                zoomout: true,
                pan: true,
                reset: true
            }
        },
        zoom: {
            enabled: true
        }
    },
    theme: {
        mode: 'dark'
    },
    grid: {
        borderColor: '#2a2e39',
        strokeDashArray: 3
    },
    xaxis: {
        type: 'datetime',
        labels: {
            style: {
                colors: '#787b86'
            }
        }
    },
    yaxis: {
        tooltip: {
            enabled: true
        },
        labels: {
            style: {
                colors: '#787b86'
            },
            formatter: function(val) {
                return val.toFixed(2);
            }
        }
    },
    tooltip: {
        theme: 'dark',
        x: {
            format: 'dd MMM yyyy HH:mm'
        }
    },
    plotOptions: {
        candlestick: {
            colors: {
                upward: '#22ab94',
                downward: '#f23645'
            }
        }
    }
};

/**
 * Initialize Forex Chart
 */
function initForexChart() {
    const options = {
        ...commonChartOptions,
        series: [{
            name: 'EUR/USD',
            data: generateCandlestickData(30, 1.08)
        }],
        title: {
            text: '',
            align: 'left',
            style: {
                color: '#d1d4dc'
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#forexChart"), options);
    chart.render();
    
    // TODO: Implement real-time updates
    // setInterval(() => updateChart(chart), 5000);
}

/**
 * Initialize Crypto Chart
 */
function initCryptoChart() {
    const options = {
        ...commonChartOptions,
        series: [{
            name: 'BTC/USD',
            data: generateCandlestickData(30, 43000)
        }],
        yaxis: {
            ...commonChartOptions.yaxis,
            labels: {
                ...commonChartOptions.yaxis.labels,
                formatter: function(val) {
                    return '$' + val.toFixed(0);
                }
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#cryptoChart"), options);
    chart.render();
}

/**
 * Initialize Stock Chart
 */
function initStockChart() {
    const options = {
        ...commonChartOptions,
        series: [{
            name: 'S&P 500',
            data: generateCandlestickData(30, 4567)
        }]
    };
    
    const chart = new ApexCharts(document.querySelector("#stockChart"), options);
    chart.render();
}

/**
 * Initialize Commodity Chart
 */
function initCommodityChart() {
    const options = {
        ...commonChartOptions,
        series: [{
            name: 'Gold (XAU/USD)',
            data: generateCandlestickData(30, 2040)
        }],
        yaxis: {
            ...commonChartOptions.yaxis,
            labels: {
                ...commonChartOptions.yaxis.labels,
                formatter: function(val) {
                    return '$' + val.toFixed(2);
                }
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#commodityChart"), options);
    chart.render();
}

/**
 * Initialize ETF Chart
 */
function initETFChart() {
    const options = {
        ...commonChartOptions,
        series: [{
            name: 'SPY',
            data: generateCandlestickData(30, 456)
        }],
        yaxis: {
            ...commonChartOptions.yaxis,
            labels: {
                ...commonChartOptions.yaxis.labels,
                formatter: function(val) {
                    return '$' + val.toFixed(2);
                }
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#etfChart"), options);
    chart.render();
}

/**
 * Initialize Bond Chart
 */
function initBondChart() {
    const options = {
        chart: {
            type: 'line',
            height: 350,
            background: 'transparent',
            foreColor: '#787b86',
            toolbar: {
                show: true
            }
        },
        series: [{
            name: 'US 10-Year Treasury Yield',
            data: generateLineData(60, 4.28, 0.01)
        }],
        theme: {
            mode: 'dark'
        },
        stroke: {
            curve: 'smooth',
            width: 2,
            colors: ['#2962ff']
        },
        grid: {
            borderColor: '#2a2e39',
            strokeDashArray: 3
        },
        xaxis: {
            type: 'datetime',
            labels: {
                style: {
                    colors: '#787b86'
                }
            }
        },
        yaxis: {
            labels: {
                style: {
                    colors: '#787b86'
                },
                formatter: function(val) {
                    return val.toFixed(2) + '%';
                }
            }
        },
        tooltip: {
            theme: 'dark',
            x: {
                format: 'dd MMM yyyy HH:mm'
            },
            y: {
                formatter: function(val) {
                    return val.toFixed(2) + '%';
                }
            }
        },
        markers: {
            size: 0,
            hover: {
                size: 5
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#bondChart"), options);
    chart.render();
}

/**
 * Initialize Hero Chart (Area Chart)
 */
function initHeroChart() {
    const options = {
        chart: {
            type: 'area',
            height: 400,
            background: 'transparent',
            foreColor: '#787b86',
            toolbar: {
                show: false
            },
            sparkline: {
                enabled: false
            }
        },
        series: [{
            name: 'Market Overview',
            data: generateLineData(100, 1000, 0.015)
        }],
        theme: {
            mode: 'dark'
        },
        stroke: {
            curve: 'smooth',
            width: 2,
            colors: ['#2962ff']
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.7,
                opacityTo: 0.2,
                stops: [0, 90, 100],
                colorStops: [
                    {
                        offset: 0,
                        color: '#2962ff',
                        opacity: 0.5
                    },
                    {
                        offset: 100,
                        color: '#2962ff',
                        opacity: 0
                    }
                ]
            }
        },
        grid: {
            borderColor: '#2a2e39',
            strokeDashArray: 3,
            padding: {
                left: 10,
                right: 10
            }
        },
        xaxis: {
            type: 'datetime',
            labels: {
                style: {
                    colors: '#787b86'
                }
            },
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            }
        },
        yaxis: {
            labels: {
                style: {
                    colors: '#787b86'
                },
                formatter: function(val) {
                    return val.toFixed(0);
                }
            }
        },
        tooltip: {
            theme: 'dark',
            x: {
                format: 'dd MMM HH:mm'
            }
        },
        markers: {
            size: 0
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#heroChart"), options);
    chart.render();
}

/**
 * Initialize all charts when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero chart
    if (document.querySelector("#heroChart")) {
        initHeroChart();
    }
    
    // Initialize market charts
    if (document.querySelector("#forexChart")) {
        initForexChart();
    }
    
    if (document.querySelector("#cryptoChart")) {
        initCryptoChart();
    }
    
    if (document.querySelector("#stockChart")) {
        initStockChart();
    }
    
    if (document.querySelector("#commodityChart")) {
        initCommodityChart();
    }
    
    if (document.querySelector("#etfChart")) {
        initETFChart();
    }
    
    if (document.querySelector("#bondChart")) {
        initBondChart();
    }
});

/**
 * Chart update function for real-time data
 * TODO: Implement WebSocket connection for live data
 * TODO: Add error handling and reconnection logic
 * @param {Object} chart - ApexCharts instance
 */
function updateChartData(chart, newData) {
    chart.updateSeries([{
        data: newData
    }]);
}

/**
 * Export functions for external use
 */
window.chartUtils = {
    generateCandlestickData,
    generateLineData,
    updateChartData
};

// ============================================
// Future Enhancement Placeholders
// ============================================

/**
 * TODO: Implement real-time data fetching
 * - Connect to WebSocket for live price updates
 * - Integrate with trading APIs (Alpha Vantage, Finnhub, etc.)
 * - Add data caching and optimization
 */

/**
 * TODO: Add technical indicators
 * - Moving Averages (MA, EMA)
 * - RSI (Relative Strength Index)
 * - MACD (Moving Average Convergence Divergence)
 * - Bollinger Bands
 * - Volume indicators
 */

/**
 * TODO: Enhance chart interactivity
 * - Drawing tools (trend lines, support/resistance)
 * - Multiple timeframe analysis
 * - Chart comparison feature
 * - Save and load chart layouts
 */

/**
 * TODO: Performance optimizations
 * - Implement chart lazy loading
 * - Add data aggregation for large datasets
 * - Optimize rendering for mobile devices
 */
