// src/types/index.ts

// Basic data point that all charts will use
export interface DataPoint {
  id: string;
  x: number | string; // Can be numeric (for scatter plots) or categorical (for bar charts)
  y: number;
  label?: string; // Optional display label
  category?: string; // For grouping data points
  color?: string; // Custom color for this specific point
  metadata?: Record<string, any>; // Flexible field for additional data
}

// Supported chart types
export type ChartType = 'line' | 'bar' | 'pie' | 'scatter' | 'area';

// Chart configuration - defines how a chart looks and behaves
export interface ChartConfig {
  id: string;
  type: ChartType;
  title: string;
  description?: string;
  data: DataPoint[];
  
  // Styling
  color: string; // Primary color
  backgroundColor?: string; // Chart background
  textColor?: string; // Text color
  
  // Layout within dashboard
  position: {
    x: number; // Grid column start (0-based)
    y: number; // Grid row start (0-based)
    w: number; // Width in grid units
    h: number; // Height in grid units
  };
  
  // Animation settings
  animation?: {
    duration: number; // Animation duration in seconds
    easing: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
    enabled: boolean;
  };
  
  // Interactive features
  interactive?: {
    tooltips: boolean;
    zoom: boolean;
    pan: boolean;
    highlight: boolean;
  };
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// Dashboard state - the entire application state
export interface DashboardState {
  charts: ChartConfig[];
  theme: 'light' | 'dark' | 'auto';
  layout: {
    columns: number; // Number of columns in the grid
    rowHeight: number; // Height of each row in pixels
    gap: number; // Gap between charts in pixels
  };
  filters: {
    dateRange?: [Date, Date]; // Optional date filtering
    categories: string[]; // Selected categories to show
    searchQuery: string; // Search term for chart titles/data
  };
  settings: {
    animationsEnabled: boolean;
    autoSave: boolean;
    exportQuality: 'low' | 'medium' | 'high';
  };
}

// Chart interaction events
export interface ChartInteraction {
  type: 'hover' | 'click' | 'select' | 'zoom';
  chartId: string;
  dataPoint?: DataPoint;
  selection?: DataPoint[];
  timestamp: Date;
}

// Theme configuration
export interface Theme {
  name: 'light' | 'dark';
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    grid: string;
    tooltip: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      small: string;
      medium: string;
      large: string;
    };
  };
}

// Filter options for data manipulation
export interface FilterOptions {
  dateRange?: {
    start: Date;
    end: Date;
  };
  categories?: string[];
  numericRange?: {
    min: number;
    max: number;
  };
  searchTerm?: string;
}

// Export options
export interface ExportOptions {
  format: 'png' | 'svg' | 'pdf';
  quality: number;
  width: number;
  height: number;
  includeTitle: boolean;
  includeLegend: boolean;
}

// Utility types for more specific typing
export type ChartDataUpdate = Partial<Pick<ChartConfig, 'data' | 'title' | 'color'>>;
export type ChartPositionUpdate = Partial<ChartConfig['position']>;
export type ChartStyleUpdate = Partial<Pick<ChartConfig, 'color' | 'backgroundColor' | 'textColor'>>;

// API response types (for when we add data fetching later)
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: Date;
}

// Error handling types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

// Custom event types for inter-component communication
export interface DashboardEvent {
  type: 'CHART_ADDED' | 'CHART_REMOVED' | 'THEME_CHANGED' | 'FILTER_APPLIED';
  payload: any;
  source: string; // Component that emitted the event
}