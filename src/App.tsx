import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { 
  Satellite, 
  TrendingUp, 
  Map, 
  Heart, 
  Database,
  Sun,
  Moon
} from 'lucide-react';

import { AirQualityDashboard } from './components/AirQualityDashboard';
import { ForecastChart } from './components/ForecastChart';
import { MapVisualization } from './components/MapVisualization';
import { HealthAlerts } from './components/HealthAlerts';
import { DataSources } from './components/DataSources';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen bg-background transition-all duration-300 ${isDarkMode ? 'dark' : ''}`}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Header */}
      <motion.header 
        className="relative z-10 border-b bg-background/80 backdrop-blur-sm"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.div 
                className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Satellite className="w-6 h-6" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  AirWatch Pro
                </h1>
                <p className="text-sm text-muted-foreground">
                  NASA Earth Data • Real-time Air Quality Forecasting
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                Live Data
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDarkMode}
                className="border-gray-300 dark:border-gray-600"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="dashboard" className="space-y-6">
            {/* Navigation Tabs */}
            <TabsList className="grid w-full grid-cols-5 lg:w-fit lg:grid-cols-none lg:flex">
              <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="forecast" className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Forecast</span>
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center space-x-2">
                <Map className="w-4 h-4" />
                <span className="hidden sm:inline">Map</span>
              </TabsTrigger>
              <TabsTrigger value="alerts" className="flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Health</span>
              </TabsTrigger>
              <TabsTrigger value="sources" className="flex items-center space-x-2">
                <Database className="w-4 h-4" />
                <span className="hidden sm:inline">Data</span>
              </TabsTrigger>
            </TabsList>

            {/* Tab Content */}
            <TabsContent value="dashboard" className="space-y-6">
              <AirQualityDashboard />
            </TabsContent>

            <TabsContent value="forecast" className="space-y-6">
              <ForecastChart />
            </TabsContent>

            <TabsContent value="map" className="space-y-6">
              <MapVisualization />
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <HealthAlerts />
            </TabsContent>

            <TabsContent value="sources" className="space-y-6">
              <DataSources />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        className="relative z-10 mt-12 border-t bg-background/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">
              Powered by NASA Earth Science Data • TEMPO • Pandora • TolNet • OpenAQ
            </p>
            <p>
              Making environmental data accessible for public health and decision-making
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}