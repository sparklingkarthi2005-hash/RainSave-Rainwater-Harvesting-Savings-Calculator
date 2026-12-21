# RainSave: Rainwater Harvesting Savings Calculator

A simple, responsive web app that shows households how much free water falls on their roof every year, how much money they can save by collecting it, and how long the rainwater harvesting system takes to pay for itself.

**Live Demo:** https://<your-project-name>.vercel.app

![Project preview](screenshot.png)

> Add a screenshot of the app as `screenshot.png` in the project folder.

## Why this project?

Water scarcity and tanker water costs are a real problem for many Indian households, while rain that falls on the roof simply flows away. People often don't know how much water they could collect or whether a rainwater harvesting system is worth the cost. RainSave turns roof area and rainfall into litres, rupees and years, so the decision becomes easy to understand.

## Features

- Live calculation: results and charts update as you type, no submit button.
- Inputs for city (rainfall fills in automatically and can be edited), roof area, roof type, household size, water cost and system setup cost.
- Yearly harvestable rainwater in litres, with the equivalent number of tanker loads.
- Yearly money saved and the payback period of the system.
- **Doughnut chart** showing the share of your yearly water need met by rainwater.
- **Line chart** of cumulative savings against setup cost over 10 years, so the payback point is easy to see.
- Tips that change with your result: recharge pit for surplus water, storage tank size thumb rule, first-flush filter and safety advice.
- Responsive layout for phone, tablet and desktop, with automatic light and dark themes and a rain-themed SVG background.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| Tailwind CSS (CDN) | Responsive layout and utilities |
| Vanilla JavaScript | Calculations and UI logic |
| Chart.js | Doughnut and line charts |

## Project Structure

```
rainsave/
├── index.html      # Page structure, form, charts, tips
├── style.css       # Theme colours, dark mode, background, component styles
├── script.js       # Rainfall data, calculation, Chart.js rendering
├── bg-light.svg    # Daytime rain illustration
├── bg-dark.svg     # Night-time rain illustration
└── README.md
```

## Getting Started

No installation or build step is needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/rainsave.git
   ```
2. Open the folder and double-click `index.html` in your browser.

An internet connection is required because Tailwind CSS, Chart.js and the Google Font load from CDNs.

## How the Calculation Works

1 mm of rain on 1 m² of surface equals 1 litre of water.

| Value | Formula |
| --- | --- |
| Harvestable water (L per year) | Roof area (m²) × annual rainfall (mm) × roof coefficient × 0.9 |
| Yearly water demand (L) | People × 135 L × 365 days |
| Water used from rainwater (L) | Smaller of harvest and demand |
| Yearly savings (₹) | Water used (L) ÷ 1000 × cost per 1000 L |
| Payback period (years) | Setup cost ÷ yearly savings |

- Roof area is entered in sq ft and converted using 1 sq ft = 0.0929 m².
- **Roof coefficient:** concrete / RCC terrace 0.8, tiled roof 0.75, metal sheet 0.9, thatched / other 0.6.
- The factor 0.9 accounts for about 10% loss to first flush and splashing.
- 135 litres per person per day is the BIS standard for domestic water need.
- Storage tank thumb rule: about 10 days of household use (people × 135 L × 10).

> Rainfall values for the listed cities are approximate yearly averages, and savings assume the collected water is stored and used. The tool is meant for awareness and planning, not for engineering design. Check local rainfall data and consult a professional before building a system.

## Responsiveness

- **Mobile:** single-column layout with large touch-friendly inputs.
- **Tablet:** two-column inputs, side-by-side cards and charts.
- **Desktop:** input form on the left (stays in view while scrolling) and results on the right.

## Future Improvements

- Month-wise rainfall data and a monthly harvest chart.
- Rainfall data for more cities and districts, using a weather API.
- Tamil language option.
- Recommended tank size based on monthly rainfall pattern.
- Downloadable PDF report of the results.

## Author

**Karthikeyan C**
B.E. Computer Science and Engineering, AAA College of Engineering and Technology, Sivakasi

## License

This project is open source and available under the [MIT License](LICENSE).
