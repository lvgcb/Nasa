import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { MapPin, Satellite, Navigation, Layers } from 'lucide-react';

interface MonitoringStation {
  id: string;
  name: string;
  type: 'TEMPO' | 'Pandora' | 'TolNet' | 'OpenAQ';
  lat: number;
  lng: number;
  aqi: number;
  status: 'Good' | 'Moderate' | 'Unhealthy';
}

export function MapVisualization() {
  const [selectedStation, setSelectedStation] = useState<MonitoringStation | null>(null);
  const [activeLayer, setActiveLayer] = useState<'aqi' | 'pm25' | 'no2' | 'o3'>('aqi');

  const monitoringStations: MonitoringStation[] = [
    { id: '1', name: 'Manhattan Central', type: 'TEMPO', lat: 40.7589, lng: -73.9851, aqi: 85, status: 'Moderate' },
    { id: '2', name: 'Brooklyn Heights', type: 'Pandora', lat: 40.6892, lng: -73.9442, aqi: 92, status: 'Moderate' },
    { id: '3', name: 'Queens Forest', type: 'OpenAQ', lat: 40.7282, lng: -73.7949, aqi: 78, status: 'Moderate' },
    { id: '4', name: 'Bronx River', type: 'TolNet', lat: 40.8448, lng: -73.8648, aqi: 95, status: 'Moderate' },
    { id: '5', name: 'Staten Island', type: 'OpenAQ', lat: 40.5795, lng: -74.1502, aqi: 68, status: 'Good' },
    { id: '6', name: 'Central Park', type: 'TEMPO', lat: 40.7829, lng: -73.9654, aqi: 72, status: 'Good' },
  ];

  const getStationColor = (type: string) => {
    switch (type) {
      case 'TEMPO': return 'bg-blue-500';
      case 'Pandora': return 'bg-green-500';
      case 'TolNet': return 'bg-purple-500';
      case 'OpenAQ': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-yellow-500';
    if (aqi <= 150) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const layerOptions = [
    { id: 'aqi', label: 'Air Quality Index', color: 'bg-blue-500' },
    { id: 'pm25', label: 'PM2.5', color: 'bg-red-500' },
    { id: 'no2', label: 'NO₂', color: 'bg-orange-500' },
    { id: 'o3', label: 'Ozone', color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Navigation className="w-5 h-5 text-blue-500" />
              <span>Interactive Air Quality Map</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm font-medium flex items-center space-x-2">
                <Layers className="w-4 h-4" />
                <span>Layers:</span>
              </span>
              {layerOptions.map((layer) => (
                <Button
                  key={layer.id}
                  onClick={() => setActiveLayer(layer.id as any)}
                  variant={activeLayer === layer.id ? "default" : "outline"}
                  size="sm"
                  className="text-xs"
                >
                  <div className={`w-2 h-2 rounded-full ${layer.color} mr-1`} />
                  {layer.label}
                </Button>
              ))}
            </div>

            {/* Simulated Map Area */}
            <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900 dark:to-green-900 rounded-lg overflow-hidden border">
              {/* Satellite Overlay Effect */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-4 left-4 w-32 h-24 bg-gradient-to-r from-blue-300 to-transparent rounded-lg" />
                <div className="absolute bottom-8 right-8 w-40 h-32 bg-gradient-to-l from-yellow-300 to-transparent rounded-lg" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-36 bg-gradient-to-br from-red-300 to-transparent rounded-lg" />
              </div>

              {/* Monitoring Stations */}
              {monitoringStations.map((station, index) => (
                <motion.div
                  key={station.id}
                  className="absolute cursor-pointer"
                  style={{
                    left: `${20 + (index % 3) * 25}%`,
                    top: `${15 + Math.floor(index / 3) * 30}%`,
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedStation(station)}
                >
                  <div className="relative">
                    <div className={`w-4 h-4 rounded-full ${getAQIColor(station.aqi)} border-2 border-white shadow-lg`} />
                    <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${getStationColor(station.type)}`} />
                    {selectedStation?.id === station.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-lg border min-w-32 z-10"
                      >
                        <div className="text-xs font-medium">{station.name}</div>
                        <div className="text-xs text-muted-foreground">{station.type}</div>
                        <div className="text-xs">AQI: {station.aqi}</div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-800/90 p-3 rounded-lg shadow-lg">
                <div className="text-xs font-medium mb-2">Data Sources</div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>TEMPO Satellite</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Pandora Network</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>TolNet</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span>OpenAQ</span>
                  </div>
                </div>
              </div>

              {/* TEMPO Satellite Indicator */}
              <motion.div
                className="absolute top-4 right-4 flex items-center space-x-2 bg-blue-500/20 p-2 rounded-lg"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Satellite className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-blue-700 dark:text-blue-300">TEMPO Live</span>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Station Details */}
      {selectedStation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  <span>{selectedStation.name}</span>
                </span>
                <Badge className={getStationColor(selectedStation.type) + ' text-white'}>
                  {selectedStation.type}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Current AQI</div>
                  <div className="text-2xl font-bold">{selectedStation.aqi}</div>
                  <Badge className={getAQIColor(selectedStation.aqi) + ' text-white mt-1'}>
                    {selectedStation.status}
                  </Badge>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="text-sm">{selectedStation.lat.toFixed(4)}°N</div>
                  <div className="text-sm">{selectedStation.lng.toFixed(4)}°W</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground">Data Quality</div>
                  <div className="text-sm">High Accuracy</div>
                  <div className="text-xs text-green-600">Real-time updates</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}