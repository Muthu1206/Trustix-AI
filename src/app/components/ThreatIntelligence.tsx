import { Globe, Database, AlertTriangle, TrendingUp, MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

export function ThreatIntelligence() {
  const globalThreats = [
    {
      name: 'Trojan.AndroidOS.FakeBank',
      type: 'Banking Malware',
      severity: 'critical',
      detections: 12847,
      regions: ['Asia', 'Europe', 'North America'],
      trend: '+245%',
    },
    {
      name: 'Phishing.Email.PayPal2024',
      type: 'Phishing Campaign',
      severity: 'high',
      detections: 8932,
      regions: ['Global'],
      trend: '+128%',
    },
    {
      name: 'Adware.MobileAds.Aggressive',
      type: 'Adware',
      severity: 'medium',
      detections: 5421,
      regions: ['Asia', 'Africa'],
      trend: '-12%',
    },
    {
      name: 'Spyware.DataCollector.v3',
      type: 'Spyware',
      severity: 'high',
      detections: 4156,
      regions: ['South America', 'Europe'],
      trend: '+89%',
    },
  ];

  const recentUpdates = [
    {
      title: 'New malware signature database updated',
      description: '15,234 new signatures added to detection engine',
      timestamp: '30 minutes ago',
      type: 'database',
    },
    {
      title: 'Critical phishing campaign detected',
      description: 'Targeting major e-commerce platforms',
      timestamp: '2 hours ago',
      type: 'alert',
    },
    {
      title: 'Behavioral analysis engine improved',
      description: 'ML model accuracy increased to 98.7%',
      timestamp: '5 hours ago',
      type: 'update',
    },
  ];

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-blue-400',
      medium: 'text-yellow-400',
      high: 'text-orange-400',
      critical: 'text-red-400',
    };
    return colors[severity as keyof typeof colors] || colors.medium;
  };

  const getSeverityBadgeVariant = (severity: string) => {
    const variants = {
      low: 'secondary',
      medium: 'outline',
      high: 'outline',
      critical: 'destructive',
    };
    return variants[severity as keyof typeof variants] || 'outline';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-cyan-400">Threat Intelligence</h2>
        <p className="text-gray-400">Real-time global threat monitoring and updates</p>
      </div>

      {/* Global Threat Map Overview */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <div className="mb-4 flex items-center gap-2">
          <Globe className="h-5 w-5 text-cyan-400" />
          <h3 className="text-gray-200">Global Threat Activity</h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-gray-800/50 p-4">
            <p className="text-sm text-gray-400">Active Threats</p>
            <p className="text-2xl text-red-400">2,847</p>
            <p className="text-xs text-gray-500 mt-1">Last 24 hours</p>
          </div>
          <div className="rounded-lg bg-gray-800/50 p-4">
            <p className="text-sm text-gray-400">Signatures Updated</p>
            <p className="text-2xl text-cyan-400">15,234</p>
            <p className="text-xs text-gray-500 mt-1">Today</p>
          </div>
          <div className="rounded-lg bg-gray-800/50 p-4">
            <p className="text-sm text-gray-400">Detection Rate</p>
            <p className="text-2xl text-green-400">98.7%</p>
            <p className="text-xs text-gray-500 mt-1">Current accuracy</p>
          </div>
        </div>
      </Card>

      {/* Top Active Threats */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-gray-200">Top Active Threats</h3>
          <Badge variant="outline" className="text-xs">
            <TrendingUp className="mr-1 h-3 w-3" />
            Live Data
          </Badge>
        </div>
        <div className="space-y-3">
          {globalThreats.map((threat, idx) => (
            <motion.div
              key={threat.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-lg bg-gray-800/50 p-4"
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h4 className="text-sm text-gray-200">{threat.name}</h4>
                    <Badge variant={getSeverityBadgeVariant(threat.severity)} className="capitalize text-xs">
                      {threat.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500">{threat.type}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm ${threat.trend.startsWith('+') ? 'text-red-400' : 'text-green-400'}`}>
                    {threat.trend}
                  </p>
                  <p className="text-xs text-gray-500">trend</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-cyan-400" />
                  <div className="flex flex-wrap gap-1">
                    {threat.regions.map((region) => (
                      <Badge key={region} variant="outline" className="text-xs">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-400">
                  {threat.detections.toLocaleString()} detections
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Recent Updates */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <div className="mb-4 flex items-center gap-2">
          <Database className="h-5 w-5 text-cyan-400" />
          <h3 className="text-gray-200">Recent Updates</h3>
        </div>
        <div className="space-y-3">
          {recentUpdates.map((update, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-lg bg-gray-800/50 p-4"
            >
              <div className="mb-2 flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg ${
                    update.type === 'alert'
                      ? 'bg-red-500/10'
                      : update.type === 'database'
                      ? 'bg-cyan-500/10'
                      : 'bg-green-500/10'
                  }`}
                >
                  {update.type === 'alert' ? (
                    <AlertTriangle className="h-4 w-4 text-red-400" />
                  ) : update.type === 'database' ? (
                    <Database className="h-4 w-4 text-cyan-400" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm text-gray-200">{update.title}</h4>
                  <p className="text-xs text-gray-400 mt-1">{update.description}</p>
                  <p className="text-xs text-gray-500 mt-2">{update.timestamp}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Database Statistics */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <h3 className="mb-4 text-gray-200">Threat Database Statistics</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Malware Signatures</span>
              <span className="text-sm text-cyan-400">847,329</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Phishing Patterns</span>
              <span className="text-sm text-cyan-400">124,567</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Behavioral Rules</span>
              <span className="text-sm text-cyan-400">45,892</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Last Update</span>
              <span className="text-sm text-green-400">30 mins ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Update Frequency</span>
              <span className="text-sm text-cyan-400">Every 15 mins</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Data Sources</span>
              <span className="text-sm text-cyan-400">127 providers</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
