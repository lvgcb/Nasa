import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  Heart, 
  Bell, 
  Users, 
  Activity, 
  CheckCircle, 
  X,
  BellRing,
  Shield,
  Stethoscope
} from 'lucide-react';

interface HealthAlert {
  id: string;
  level: 'info' | 'warning' | 'danger' | 'critical';
  title: string;
  message: string;
  recommendations: string[];
  affectedGroups: string[];
  timestamp: Date;
  isActive: boolean;
}

interface NotificationSettings {
  emailAlerts: boolean;
  pushNotifications: boolean;
  sensitiveGroupAlerts: boolean;
  severityThreshold: 'moderate' | 'unhealthy' | 'very-unhealthy';
}

export function HealthAlerts() {
  const [alerts, setAlerts] = useState<HealthAlert[]>([
    {
      id: '1',
      level: 'warning',
      title: 'Air Quality Alert - Moderate Levels',
      message: 'Air quality has reached moderate levels. Sensitive individuals should limit prolonged outdoor exertion.',
      recommendations: [
        'Limit outdoor activities during peak hours (10 AM - 4 PM)',
        'Consider wearing a mask if you are sensitive to air pollution',
        'Keep windows closed and use air conditioning when possible',
        'Monitor symptoms if you have respiratory conditions'
      ],
      affectedGroups: ['Children', 'Elderly', 'People with asthma', 'Heart disease patients'],
      timestamp: new Date(),
      isActive: true
    },
    {
      id: '2',
      level: 'info',
      title: 'Weather Pattern Update',
      message: 'Upcoming rain is expected to improve air quality conditions over the next 24 hours.',
      recommendations: [
        'Air quality should improve significantly after rain',
        'Good time to plan outdoor activities for tomorrow',
        'Windows can be opened for ventilation after the rain'
      ],
      affectedGroups: ['General public'],
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isActive: true
    }
  ]);

  const [settings, setSettings] = useState<NotificationSettings>({
    emailAlerts: true,
    pushNotifications: true,
    sensitiveGroupAlerts: true,
    severityThreshold: 'moderate'
  });

  const [showSettings, setShowSettings] = useState(false);

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'info': return 'border-blue-200 bg-blue-50 dark:bg-blue-950';
      case 'warning': return 'border-orange-200 bg-orange-50 dark:bg-orange-950';
      case 'danger': return 'border-red-200 bg-red-50 dark:bg-red-950';
      case 'critical': return 'border-red-500 bg-red-100 dark:bg-red-900';
      default: return 'border-gray-200 bg-gray-50 dark:bg-gray-950';
    }
  };

  const getAlertIcon = (level: string) => {
    switch (level) {
      case 'info': return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'danger': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-700" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isActive: false } : alert
    ));
  };

  const healthTips = [
    {
      icon: <Heart className="w-5 h-5 text-red-500" />,
      title: "Cardiovascular Health",
      tip: "Air pollution can affect heart health. Monitor your heart rate during outdoor activities."
    },
    {
      icon: <Activity className="w-5 h-5 text-blue-500" />,
      title: "Respiratory Wellness",
      tip: "Deep breathing exercises indoors can help when air quality is poor."
    },
    {
      icon: <Shield className="w-5 h-5 text-green-500" />,
      title: "Protection Tips",
      tip: "Use HEPA air purifiers indoors and choose outdoor activities during cleaner air periods."
    }
  ];

  return (
    <div className="space-y-6">
      {/* Settings Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <BellRing className="w-5 h-5 text-blue-500" />
                <span>Health Alerts & Notifications</span>
              </CardTitle>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                Settings
              </Button>
            </div>
          </CardHeader>
          
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <CardContent className="border-t">
                  <div className="space-y-4">
                    <h4 className="font-medium">Notification Preferences</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <label className="text-sm">Email Alerts</label>
                        <Switch
                          checked={settings.emailAlerts}
                          onCheckedChange={(checked) => 
                            setSettings(prev => ({ ...prev, emailAlerts: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm">Push Notifications</label>
                        <Switch
                          checked={settings.pushNotifications}
                          onCheckedChange={(checked) => 
                            setSettings(prev => ({ ...prev, pushNotifications: checked }))
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm">Sensitive Group Alerts</label>
                        <Switch
                          checked={settings.sensitiveGroupAlerts}
                          onCheckedChange={(checked) => 
                            setSettings(prev => ({ ...prev, sensitiveGroupAlerts: checked }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Active Alerts */}
      <div className="space-y-4">
        <AnimatePresence>
          {alerts.filter(alert => alert.isActive).map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Alert className={`${getAlertColor(alert.level)} border-l-4`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getAlertIcon(alert.level)}
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{alert.title}</h4>
                      <AlertDescription className="mb-3">
                        {alert.message}
                      </AlertDescription>
                      
                      {/* Affected Groups */}
                      <div className="mb-3">
                        <div className="text-xs font-medium mb-1 flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>Affected Groups:</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {alert.affectedGroups.map((group, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {group}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Recommendations */}
                      <div>
                        <div className="text-xs font-medium mb-2">Health Recommendations:</div>
                        <ul className="space-y-1">
                          {alert.recommendations.map((rec, idx) => (
                            <li key={idx} className="text-xs text-muted-foreground flex items-start space-x-2">
                              <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="text-xs text-muted-foreground mt-2">
                        {alert.timestamp.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dismissAlert(alert.id)}
                    className="ml-2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Alert>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Health Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-green-500" />
              <span>Health & Wellness Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {healthTips.map((tip, index) => (
                <motion.div
                  key={index}
                  className="bg-muted/30 rounded-lg p-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-start space-x-3">
                    {tip.icon}
                    <div>
                      <h4 className="font-medium text-sm mb-1">{tip.title}</h4>
                      <p className="text-xs text-muted-foreground">{tip.tip}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Emergency Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h4 className="font-medium">Emergency Health Advisory</h4>
                <p className="text-sm text-muted-foreground">
                  If you experience severe respiratory symptoms during poor air quality conditions, 
                  seek medical attention immediately or call emergency services.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}