# dataviz-studio

dataviz-studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── charts/
│   │   │   ├── LineChart.tsx
│   │   │   ├── BarChart.tsx
│   │   │   ├── PieChart.tsx
│   │   │   └── ChartWrapper.tsx
│   │   ├── dashboard/
│   │   │   ├── DashboardGrid.tsx
│   │   │   ├── ChartContainer.tsx
│   │   │   └── AddChartPanel.tsx
│   │   ├── controls/
│   │   │   ├── FilterPanel.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── ExportControls.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Modal.tsx
│   ├── hooks/
│   │   ├── useChartData.ts
│   │   ├── useDragAndDrop.ts
│   │   └── useLocalStorage.ts
│   ├── lib/
│   │   ├── data.ts
│   │   ├── animations.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json