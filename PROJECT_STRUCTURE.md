# KV Cognition - Project Structure

```
kv-cognition-dashboard/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout wrapper
│   ├── page.tsx                 # Home page (dashboard)
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── Dashboard.tsx            # Main dashboard container
│   ├── Header.tsx               # Top header with live indicator
│   ├── MetricsGrid.tsx          # KPI cards (4 metrics)
│   ├── RequestRoutingVisualization.tsx  # Bar chart
│   ├── GPUSchedulingChart.tsx   # Area chart
│   ├── KVCacheReuse.tsx         # Donut chart
│   ├── ModelSelection.tsx       # Model cards
│   ├── BatchFormation.tsx       # Horizontal bar chart
│   └── PerformanceTimeline.tsx  # Multi-line chart
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.js           # Tailwind theming
├── postcss.config.js            # PostCSS config
├── next.config.js               # Next.js config
├── .eslintrc.json               # ESLint rules
├── Dockerfile                   # Production Docker image
├── docker-compose.yml           # Docker compose setup
├── vercel.json                  # Vercel deployment config
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
└── README.md                    # Project documentation
```

## Component Hierarchy

```
Dashboard
├── Header
├── MetricsGrid
│   ├── MetricCard (x4)
├── RequestRoutingVisualization
├── GPUSchedulingChart
├── KVCacheReuse
├── ModelSelection
├── BatchFormation
└── PerformanceTimeline
```

## Key Technologies

- **Next.js 14**: Framework for production React apps
- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable React charts
- **Lucide React**: Icon library

## Data Flow

1. **MetricsGrid** - Updates every 3 seconds with simulated data
2. **Charts** - Consume static data with configurable refresh intervals
3. **Header** - Shows live indicator and pause/resume controls
4. **All Components** - Support dark theme responsive design

## Styling Approach

- **Dark Theme**: Slate-950 background with slate-700/800 cards
- **Accent Colors**: Cyan/blue gradients for primary CTAs
- **Responsive**: Responsive grid layout (1 col mobile, 2 cols tablet, 4 cols desktop)
- **Borders**: Subtle rgba borders for card separation
- **Spacing**: Consistent padding/margin system via Tailwind

## Future Component Ideas

- `ClusterComparison.tsx` - Compare metrics across clusters
- `AlertPanel.tsx` - Real-time alerts and notifications
- `HistoricalAnalysis.tsx` - Trend analysis component
- `CostBreakdown.tsx` - Detailed cost attribution
- `OptimizerRecommendations.tsx` - ML-driven suggestions
- `RequestDetails.tsx` - Deep dive into individual requests
