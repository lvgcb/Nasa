import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { motion } from 'motion/react';
import { CloudRain, Wind, Thermometer, Droplets, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

interface AirQualityData {
  aqi: number;
  status: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  pm25: number;
  no2: number;
  o3: number;
  so2: number;
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  lastUpdated: string;
}

interface HealthRecommendation {
  level: string;
  message: string;
  color: string;
  icon: React.ReactNode;
}

export function AirQualityDashboard() {
  const [currentData, setCurrentData] = useState<AirQualityData>({
    aqi: 85,
    status: 'Moderate',
    pm25: 25.3,
    no2: 42.1,
    o3: 68.7,
    so2: 8.2,
    location: 'New York City, NY',
    temperature: 22,
    humidity: 65,
    windSpeed: 12,
    lastUpdated: new Date().toLocaleTimeString()
  });

  const [isLoading, setIsLoading] = useState(false);

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return 'from-green-400 to-green-600';
    if (aqi <= 100) return 'from-yellow-400 to-orange-500';
    if (aqi <= 150) return 'from-orange-500 to-red-500';
    if (aqi <= 200) return 'from-red-500 to-red-700';
    if (aqi <= 300) return 'from-purple-500 to-purple-700';
    return 'from-red-800 to-red-900';
  };

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return { status: 'Good', color: 'bg-green-500' };
    if (aqi <= 100) return { status: 'Moderate', color: 'bg-yellow-500' };
    if (aqi <= 150) return { status: 'Unhealthy for Sensitive Groups', color: 'bg-orange-500' };
    if (aqi <= 200) return { status: 'Unhealthy', color: 'bg-red-500' };
    if (aqi <= 300) return { status: 'Very Unhealthy', color: 'bg-purple-500' };
    return { status: 'Hazardous', color: 'bg-red-800' };
  };

  const getHealthRecommendation = (aqi: number): HealthRecommendation => {
    if (aqi <= 50) {
      return {
        level: 'Excellent',
        message: 'Great day for outdoor activities! Air quality is excellent.',
        color: 'text-green-600',
        icon: <CheckCircle className="w-5 h-5 text-green-500" />
      };
    }
    if (aqi <= 100) {
      return {
        level: 'Good',
        message: 'Air quality is acceptable for most people. Perfect for outdoor exercise.',
        color: 'text-yellow-600',
        icon: <Activity className="w-5 h-5 text-yellow-500" />
      };
    }
    return {
      level: 'Caution',
      message: 'Sensitive individuals should limit outdoor activities. Consider wearing a mask.',
      color: 'text-red-600',
      icon: <AlertTriangle className="w-5 h-5 text-red-500" />
    };
  };

  const refreshData = async () => {
    setIsLoading(true);
    // Simulate API call with mock data update
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newAqi = Math.floor(Math.random() * 200) + 20;
    setCurrentData(prev => ({
      ...prev,
      aqi: newAqi,
      status: getAQIStatus(newAqi).status as any,
      pm25: Math.floor(Math.random() * 50) + 10,
      no2: Math.floor(Math.random() * 80) + 20,
      o3: Math.floor(Math.random() * 100) + 30,
      so2: Math.floor(Math.random() * 20) + 5,
      lastUpdated: new Date().toLocaleTimeString()
    }));
    setIsLoading(false);
  };

  const aqiStatus = getAQIStatus(currentData.aqi);
  const healthRec = getHealthRecommendation(currentData.aqi);

  return (
    <div className="space-y-6">
      {/* Main AQI Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${getAQIColor(currentData.aqi)} opacity-10`} />
          <CardHeader className="relative">
            <CardTitle className="flex items-center justify-between">
              <span>{currentData.location}</span>
              <Button 
                onClick={refreshData} 
                disabled={isLoading}
                variant="outline"
                size="sm"
              >
                {isLoading ? 'Updating...' : 'Refresh'}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="grid md:grid-cols-2 gap-6">
              {/* AQI Circle */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <motion.div
                  className="relative w-32 h-32 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getAQIColor(currentData.aqi)} opacity-20`} />
                  <div className="text-center z-10">
                    <div className="text-3xl font-bold">{currentData.aqi}</div>
                    <div className="text-sm text-muted-foreground">AQI</div>
                  </div>
                </motion.div>
                <Badge className={`${aqiStatus.color} text-white`}>
                  {aqiStatus.status}
                </Badge>
              </div>

              {/* Pollutant Levels */}
              <div className="space-y-3">
                <h3 className="font-medium">Pollutant Levels (μg/m³)</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="text-sm text-muted-foreground">PM2.5</div>
                    <div className="font-semibold">{currentData.pm25}</div>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="text-sm text-muted-foreground">NO₂</div>
                    <div className="font-semibold">{currentData.no2}</div>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="text-sm text-muted-foreground">O₃</div>
                    <div className="font-semibold">{currentData.o3}</div>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="text-sm text-muted-foreground">SO₂</div>
                    <div className="font-semibold">{currentData.so2}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weather Conditions */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Thermometer className="w-4 h-4 text-red-500" />
                <span className="text-sm">{currentData.temperature}°C</span>
              </div>
              <div className="flex items-center space-x-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="text-sm">{currentData.humidity}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wind className="w-4 h-4 text-gray-500" />
                <span className="text-sm">{currentData.windSpeed} km/h</span>
              </div>
            </div>

            <div className="mt-4 text-xs text-muted-foreground">
              Last updated: {currentData.lastUpdated}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Health Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Alert className="border-l-4 border-l-blue-500">
          <div className="flex items-start space-x-3">
            {healthRec.icon}
            <div>
              <h4 className={`font-medium ${healthRec.color}`}>
                Health Recommendation - {healthRec.level}
              </h4>
              <AlertDescription className="mt-1">
                {healthRec.message}
              </AlertDescription>
            </div>
          </div>
        </Alert>
      </motion.div>
    </div>
  );
}