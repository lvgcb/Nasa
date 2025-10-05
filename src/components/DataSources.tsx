import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { Satellite, Globe, Activity, Database, CheckCircle, Clock, TrendingUp } from 'lucide-react';

interface DataSourceInfo {
  name: string;
  description: string;
  type: 'Satellite' | 'Ground' | 'Weather' | 'Network';
  coverage: string;
  updateFrequency: string;
  accuracy: 'High' | 'Very High' | 'Ultra High';
  icon: React.ReactNode;
  color: string;
  features: string[];
}

export function DataSources() {
  const dataSources: DataSourceInfo[] = [
    {
      name: 'TEMPO',
      description: 'Tropospheric Emissions: Monitoring of Pollution - NASA\'s advanced geostationary satellite providing hourly air quality measurements over North America.',
      type: 'Satellite',
      coverage: 'North America',
      updateFrequency: 'Hourly',
      accuracy: 'Ultra High',
      icon: <Satellite className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      features: ['Real-time NO₂ monitoring', 'Ozone measurements', 'Formaldehyde tracking', 'Aerosol detection']
    },
    {
      name: 'Pandora Network',
      description: 'Global network of ground-based spectrometers providing precise atmospheric column measurements for satellite validation.',
      type: 'Ground',
      coverage: 'Global',
      updateFrequency: 'Every 80 seconds',
      accuracy: 'Very High',
      icon: <Globe className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      features: ['Column density measurements', 'Satellite validation', 'High temporal resolution', 'Multi-pollutant detection']
    },
    {
      name: 'TolNet',
      description: 'Tropospheric Ozone Lidar Network providing vertical ozone profile measurements using advanced lidar technology.',
      type: 'Ground',
      coverage: 'North America, Europe',
      updateFrequency: 'Continuous',
      accuracy: 'High',
      icon: <Activity className="w-6 h-6" />,
      color: 'from-purple-500 to-violet-500',
      features: ['Vertical ozone profiles', 'Lidar technology', '24/7 monitoring', 'Research-grade accuracy']
    },
    {
      name: 'OpenAQ',
      description: 'Open-source platform aggregating air quality data from monitoring stations worldwide, providing accessible environmental information.',
      type: 'Network',
      coverage: 'Worldwide',
      updateFrequency: 'Real-time',
      accuracy: 'High',
      icon: <Database className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      features: ['Global coverage', 'Open data access', 'Multi-source aggregation', 'Community-driven']
    }
  ];

  const getAccuracyColor = (accuracy: string) => {
    switch (accuracy) {
      case 'Ultra High': return 'bg-green-600';
      case 'Very High': return 'bg-green-500';
      case 'High': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Satellite': return <Satellite className="w-4 h-4" />;
      case 'Ground': return <Globe className="w-4 h-4" />;
      case 'Weather': return <Activity className="w-4 h-4" />;
      case 'Network': return <Database className="w-4 h-4" />;
      default: return <Database className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">NASA Earth Data Integration</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Our air quality forecasting platform integrates multiple cutting-edge data sources from NASA and international partners 
                to provide the most comprehensive and accurate air quality information available.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Data Sources Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {dataSources.map((source, index) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${source.color} text-white`}>
                      {source.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{source.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getTypeIcon(source.type)}
                          <span className="ml-1">{source.type}</span>
                        </Badge>
                        <Badge className={`${getAccuracyColor(source.accuracy)} text-white text-xs`}>
                          {source.accuracy}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {source.description}
                </p>

                {/* Specifications */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-1">
                      <Globe className="w-3 h-3" />
                      <span>Coverage</span>
                    </div>
                    <div className="text-sm font-medium">{source.coverage}</div>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-1">
                      <Clock className="w-3 h-3" />
                      <span>Updates</span>
                    </div>
                    <div className="text-sm font-medium">{source.updateFrequency}</div>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <div className="text-sm font-medium mb-2">Key Features</div>
                  <div className="space-y-1">
                    {source.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Integration Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span>Integration Benefits</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-medium mb-2">Enhanced Accuracy</h3>
                <p className="text-sm text-muted-foreground">
                  Cross-validation between satellite and ground-based measurements ensures the highest data quality.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-medium mb-2">Comprehensive Coverage</h3>
                <p className="text-sm text-muted-foreground">
                  Combining satellite imagery with ground stations provides complete spatial and temporal coverage.
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-medium mb-2">Real-time Updates</h3>
                <p className="text-sm text-muted-foreground">
                  Multiple data streams enable continuous monitoring and immediate alert capabilities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}