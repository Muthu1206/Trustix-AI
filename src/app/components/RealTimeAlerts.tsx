import { useEffect, useState } from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle, Bell, Clock, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Alert {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  source: string;
}

export function RealTimeAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<'all' | 'info' | 'warning' | 'success' | 'error'>('all');

  useEffect(() => {
    // Initialize with some alerts
    const initialAlerts: Alert[] = [
      {
        id: '1',
        type: 'warning',
        title: 'New Threat Detected',
        message: 'Trojan.AndroidOS.FakeBank activity increased by 245% in the last 24 hours',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        source: 'Threat Intelligence',
      },
      {
        id: '2',
        type: 'info',
        title: 'Database Updated',
        message: '15,234 new malware signatures added to the detection engine',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        source: 'System',
      },
      {
        id: '3',
        type: 'success',
        title: 'Scan Complete',
        message: 'APK file "banking_app_v2.3.apk" is safe to install',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        source: 'APK Scanner',
      },
      {
        id: '4',
        type: 'error',
        title: 'Phishing Attempt Blocked',
        message: 'Suspicious email from fake-bank-login.xyz has been blocked and quarantined',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        source: 'Email Detector',
      },
      {
        id: '5',
        type: 'info',
        title: 'Security Policy Updated',
        message: 'Real-time protection rules have been updated with latest threat patterns',
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        source: 'System',
      },
    ];

    setAlerts(initialAlerts);

    // Simulate real-time alerts
    const alertMessages = [
      {
        type: 'warning' as const,
        title: 'Suspicious Activity Detected',
        message: 'Multiple failed login attempts from unknown location',
        source: 'Behavioral Monitor',
      },
      {
        type: 'info' as const,
        title: 'Protection Status',
        message: 'All systems operating normally. No threats detected.',
        source: 'System',
      },
      {
        type: 'success' as const,
        title: 'Threat Neutralized',
        message: 'Malicious APK prevented from installation',
        source: 'Real-Time Protection',
      },
      {
        type: 'error' as const,
        title: 'Critical Alert',
        message: 'Zero-day exploit attempt detected and blocked',
        source: 'Threat Intelligence',
      },
    ];

    const interval = setInterval(() => {
      const randomAlert = alertMessages[Math.floor(Math.random() * alertMessages.length)];
      const newAlert: Alert = {
        id: Date.now().toString(),
        type: randomAlert.type,
        title: randomAlert.title,
        message: randomAlert.message,
        timestamp: new Date(),
        source: randomAlert.source,
      };

      setAlerts((prev) => [newAlert, ...prev].slice(0, 20));
    }, 20000); // New alert every 20 seconds

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <Info className="h-5 w-5 text-blue-400" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-400" />;
      default:
        return <Bell className="h-5 w-5 text-cyan-400" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'info':
        return 'bg-blue-500/5 border-blue-500/20';
      case 'warning':
        return 'bg-yellow-500/5 border-yellow-500/20';
      case 'success':
        return 'bg-green-500/5 border-green-500/20';
      case 'error':
        return 'bg-red-500/5 border-red-500/20';
      default:
        return 'bg-cyan-500/5 border-cyan-500/20';
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'info':
        return 'secondary';
      case 'warning':
        return 'outline';
      case 'success':
        return 'default';
      case 'error':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const filteredAlerts = filter === 'all' ? alerts : alerts.filter((alert) => alert.type === filter);

  const getRelativeTime = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-cyan-400">Real-Time Alerts</h2>
        <p className="text-gray-400">Monitor security events and notifications in real-time</p>
      </div>

      {/* Alert Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-4">
          <div className="flex items-center gap-3">
            <Bell className="h-8 w-8 text-cyan-400" />
            <div>
              <p className="text-sm text-gray-400">Total Alerts</p>
              <p className="text-2xl text-cyan-400">{alerts.length}</p>
            </div>
          </div>
        </Card>
        <Card className="border-red-500/20 bg-gray-900/50 backdrop-blur-sm p-4">
          <div className="flex items-center gap-3">
            <XCircle className="h-8 w-8 text-red-400" />
            <div>
              <p className="text-sm text-gray-400">Critical</p>
              <p className="text-2xl text-red-400">
                {alerts.filter((a) => a.type === 'error').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="border-yellow-500/20 bg-gray-900/50 backdrop-blur-sm p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-yellow-400" />
            <div>
              <p className="text-sm text-gray-400">Warnings</p>
              <p className="text-2xl text-yellow-400">
                {alerts.filter((a) => a.type === 'warning').length}
              </p>
            </div>
          </div>
        </Card>
        <Card className="border-green-500/20 bg-gray-900/50 backdrop-blur-sm p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-green-400" />
            <div>
              <p className="text-sm text-gray-400">Resolved</p>
              <p className="text-2xl text-green-400">
                {alerts.filter((a) => a.type === 'success').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-cyan-400" />
          <span className="text-sm text-gray-400">Filter:</span>
          <div className="flex gap-2 flex-wrap">
            {(['all', 'error', 'warning', 'info', 'success'] as const).map((type) => (
              <Button
                key={type}
                onClick={() => setFilter(type)}
                variant={filter === type ? 'default' : 'outline'}
                size="sm"
                className={
                  filter === type
                    ? 'bg-cyan-500 hover:bg-cyan-600'
                    : 'text-gray-400 hover:text-gray-200'
                }
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Alerts List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredAlerts.map((alert, idx) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card className={`border backdrop-blur-sm ${getBackgroundColor(alert.type)}`}>
                <div className="p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-0.5">{getIcon(alert.type)}</div>
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h4 className="text-gray-200">{alert.title}</h4>
                          <Badge variant={getBadgeVariant(alert.type)} className="capitalize text-xs">
                            {alert.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-400">{alert.message}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{getRelativeTime(alert.timestamp)}</span>
                      </div>
                      <span>Source: {alert.source}</span>
                    </div>
                    <span>{alert.timestamp.toLocaleTimeString()}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredAlerts.length === 0 && (
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-8">
            <div className="text-center">
              <Bell className="mx-auto mb-3 h-12 w-12 text-gray-600" />
              <p className="text-gray-400">No alerts to display</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
