import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';

interface ForecastData {
  day: string;
  date: string;
  aqi: number;
  pm25: number;
  no2: number;
  o3: number;
  temperature: number;
  trend: 'up' | 'down' | 'stable';
}

export function ForecastChart() {
  const forecastData: ForecastData[] = [
    { day: 'Today', date: 'Oct 4', aqi: 85, pm25: 25, no2: 42, o3: 68, temperature: 22, trend: 'stable' },
    { day: 'Tomorrow', date: 'Oct 5', aqi: 92, pm25: 28, no2: 45, o3: 72, temperature: 24, trend: 'up' },
    { day: 'Sat', date: 'Oct 6', aqi: 78, pm25: 22, no2: 38, o3: 65, temperature: 21, trend: 'down' },
    { day: 'Sun', date: 'Oct 7', aqi: 65, pm25: 18, no2: 35, o3: 58, temperature: 19, trend: 'down' },
    { day: 'Mon', date: 'Oct 8', aqi: 71, pm25: 20, no2: 40, o3: 62, temperature: 20, trend: 'up' },
    { day: 'Tue', date: 'Oct 9', aqi: 88, pm25: 26, no2: 44, o3: 70, temperature: 23, trend: 'up' },
    { day: 'Wed', date: 'Oct 10', aqi: 95, pm25: 30, no2: 48, o3: 75, temperature: 25, trend: 'up' },
  ];

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return '#10b981'; // green
    if (aqi <= 100) return '#f59e0b'; // yellow
    if (aqi <= 150) return '#f97316'; // orange
    if (aqi <= 200) return '#ef4444'; // red
    if (aqi <= 300) return '#8b5cf6'; // purple
    return '#7f1d1d'; // dark red
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border">
          <p className="font-medium">{data.day} - {data.date}</p>
          <div className="space-y-1 text-sm">
            <p className="text-blue-600">AQI: {data.aqi}</p>
            <p className="text-gray-600">PM2.5: {data.pm25} μg/m³</p>
            <p className="text-gray-600">NO₂: {data.no2} μg/m³</p>
            <p className="text-gray-600">O₃: {data.o3} μg/m³</p>
            <p className="text-orange-600">Temp: {data.temperature}°C</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* 7-Day AQI Forecast */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>7-Day Air Quality Forecast</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis 
                  dataKey="day" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 'dataMax + 20']}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#aqiGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Daily Forecast Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Daily Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {forecastData.map((day, index) => (
                <motion.div
                  key={day.day}
                  className="flex items-center justify-between p-4 rounded-lg border bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-center min-w-[80px]">
                      <div className="font-medium">{day.day}</div>
                      <div className="text-sm text-muted-foreground">{day.date}</div>
                    </div>
                    
                    <div 
                      className="w-16 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: getAQIColor(day.aqi) + '20' }}
                    >
                      <span 
                        className="font-semibold text-sm"
                        style={{ color: getAQIColor(day.aqi) }}
                      >
                        {day.aqi}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm">
                    <div className="text-center">
                      <div className="text-muted-foreground">PM2.5</div>
                      <div className="font-medium">{day.pm25}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-muted-foreground">NO₂</div>
                      <div className="font-medium">{day.no2}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-muted-foreground">Temp</div>
                      <div className="font-medium">{day.temperature}°C</div>
                    </div>
                    <div className="flex items-center">
                      {day.trend === 'up' && <TrendingUp className="w-4 h-4 text-red-500" />}
                      {day.trend === 'down' && <TrendingDown className="w-4 h-4 text-green-500" />}
                      {day.trend === 'stable' && <div className="w-4 h-1 bg-gray-400 rounded" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}