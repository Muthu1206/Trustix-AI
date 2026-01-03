import { Shield, Activity, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface ScanHistory {
  id: string;
  type: 'apk' | 'email';
  name: string;
  timestamp: string;
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
}

export function Dashboard() {
  const stats = [
    {
      label: 'Total Scans',
      value: '1,247',
      change: '+12.5%',
      icon: Activity,
      color: 'text-cyan-400',
    },
    {
      label: 'Threats Detected',
      value: '89',
      change: '-5.2%',
      icon: AlertTriangle,
      color: 'text-red-400',
    },
    {
      label: 'Apps Protected',
      value: '342',
      change: '+8.3%',
      icon: Shield,
      color: 'text-green-400',
    },
    {
      label: 'Success Rate',
      value: '98.7%',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'text-purple-400',
    },
  ];

  const recentScans: ScanHistory[] = [
    {
      id: '1',
      type: 'apk',
      name: 'banking_app_v2.3.apk',
      timestamp: '2 hours ago',
      riskLevel: 'safe',
      riskScore: 15,
    },
    {
      id: '2',
      type: 'email',
      name: 'Account Verification Required',
      timestamp: '5 hours ago',
      riskLevel: 'critical',
      riskScore: 92,
    },
    {
      id: '3',
      type: 'apk',
      name: 'game_mod_installer.apk',
      timestamp: '1 day ago',
      riskLevel: 'high',
      riskScore: 78,
    },
    {
      id: '4',
      type: 'email',
      name: 'Your package is waiting',
      timestamp: '1 day ago',
      riskLevel: 'medium',
      riskScore: 54,
    },
    {
      id: '5',
      type: 'apk',
      name: 'productivity_app.apk',
      timestamp: '2 days ago',
      riskLevel: 'low',
      riskScore: 22,
    },
  ];

  const getRiskColor = (level: string) => {
    const colors = {
      safe: 'text-green-500',
      low: 'text-blue-500',
      medium: 'text-yellow-500',
      high: 'text-orange-500',
      critical: 'text-red-500',
    };
    return colors[level as keyof typeof colors] || colors.medium;
  };

  const getRiskBadgeVariant = (level: string) => {
    const variants = {
      safe: 'default',
      low: 'secondary',
      medium: 'outline',
      high: 'outline',
      critical: 'destructive',
    };
    return variants[level as keyof typeof variants] || 'outline';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-cyan-400">Security Dashboard</h2>
        <p className="text-gray-400">Monitor your security status and scan history</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
              <div className="mb-4 flex items-center justify-between">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <Badge variant="outline" className="text-xs">
                  {stat.change}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-400">{stat.label}</p>
                <p className={`text-2xl ${stat.color}`}>{stat.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Threat Level Overview */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <h3 className="mb-4 text-gray-200">Threat Level Distribution</h3>
        <div className="space-y-3">
          {[
            { level: 'Critical', count: 12, percentage: 8, color: 'bg-red-500' },
            { level: 'High', count: 24, percentage: 15, color: 'bg-orange-500' },
            { level: 'Medium', count: 45, percentage: 28, color: 'bg-yellow-500' },
            { level: 'Low', count: 67, percentage: 42, color: 'bg-blue-500' },
            { level: 'Safe', count: 89, percentage: 55, color: 'bg-green-500' },
          ].map((item) => (
            <div key={item.level}>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm text-gray-300">{item.level}</span>
                <span className="text-sm text-gray-400">{item.count} threats</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percentage}%` }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className={`h-full ${item.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Scans */}
      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-gray-200">Recent Scans</h3>
          <Clock className="h-5 w-5 text-cyan-400" />
        </div>
        <div className="space-y-3">
          {recentScans.map((scan, idx) => (
            <motion.div
              key={scan.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-lg bg-gray-800/50 p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      scan.type === 'apk' ? 'bg-cyan-500/10' : 'bg-purple-500/10'
                    }`}
                  >
                    {scan.type === 'apk' ? (
                      <Shield className="h-5 w-5 text-cyan-400" />
                    ) : (
                      <Activity className="h-5 w-5 text-purple-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-200 truncate max-w-[200px] md:max-w-none">{scan.name}</p>
                    <p className="text-xs text-gray-500">{scan.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-gray-400">Risk Score</p>
                    <p className={`text-sm ${getRiskColor(scan.riskLevel)}`}>
                      {scan.riskScore}/100
                    </p>
                  </div>
                  <Badge variant={getRiskBadgeVariant(scan.riskLevel)} className="capitalize">
                    {scan.riskLevel}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Real-time Protection Status */}
      <Card className="border-green-500/20 bg-green-900/10 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="h-8 w-8 text-green-400" />
              <motion.div
                className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-green-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <div>
              <h3 className="text-green-400">Real-Time Protection Active</h3>
              <p className="text-sm text-gray-400">All systems monitoring for threats</p>
            </div>
          </div>
          <Badge variant="default" className="bg-green-500">
            Active
          </Badge>
        </div>
      </Card>
    </div>
  );
}
