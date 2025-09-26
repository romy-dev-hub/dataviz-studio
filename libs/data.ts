
import { DataPoint, ChartType } from '@/types';

export function generateMonthlySales(months = 12): DataPoint[] {
    const data: DataPoint[] = [];
    const currentYear = new Date().getFullYear();

    for (let i = 0; i < months; i++){
        data.push({
            id: `sales-${i}`,
            x: new Date(currentYear, i).toLocaleString('default', {month:'short'}),
            y: Math.floor(Math.random() * 10000) + 5000, // Random sales between 5000 and 15000
            category: 'Sales',
            label: `Sales for ${new Date(currentYear, i).toLocaleString('default', {month:'long'})}`
        });
    }
    return data;
}

export function generateWebsiteTraffic(days = 30): DataPoint[] {
    const data: DataPoint[] = [];

    for (let i = 0; i < days; i++){
        data.push({
            id: `traffic-${i}`,
            x: `Day ${i + 1}`,
            y: Math.floor(Math.random() * 2000) + 500,
            category: 'Visitors',
            label: `Visitors on day ${i + 1}`
        });
    }
    return data;
}

export function generateTemperatureData(): DataPoint[]{
    const cities = [
    {name: 'New York', min: 0, max: 30},
    {name: 'Los Angeles', min: 10, max: 35},
    {name: 'Chicago', min: 3, max: 25},
    ];

    return cities.map((city, index) => ({
        id: `temp-${index}`,
        x: city.name,
        y: Math.floor(Math.random() * (city.max - city.min + 1) + city.min), 
        category: 'temperature',
        label: `avg temp in ${city.name}`

    }));
}

export function generateStockPrices(days: number = 30): DataPoint[] {
  let currentPrice = 100; // Starting price
  const data: DataPoint[] = [];
  
  for (let i = 0; i < days; i++) {
    // More realistic: each day's price depends on the previous day
    const change = (Math.random() - 0.5) * 10; // -5 to +5 change
    currentPrice = Math.max(1, currentPrice + change); // Never go below 1
    
    data.push({
      id: `stock-${i}`,
      x: `Day ${i + 1}`,
      y: Number(currentPrice.toFixed(2)), // Round to 2 decimal places
      category: 'Stock Price',
      label: `$${currentPrice.toFixed(2)} on day ${i + 1}`
    });
  }
  
  return data;
}