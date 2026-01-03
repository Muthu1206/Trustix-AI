import { useState } from 'react';
import { Shield, Upload, AlertTriangle, CheckCircle, XCircle, FileCode, Lock, Database } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface AnalysisResult {
  fileName: string;
  riskScore: number;
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical';
  permissions: { name: string; risk: string }[];
  behaviors: { type: string; severity: string; description: string }[];
  certificate: { valid: boolean; issuer: string };
  malwareSignatures: string[];
}

export function APKAnalyzer() {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    setProgress(0);
    setResult(null);

    // Simulate analysis progress
    const stages = [
      { name: 'Extracting APK...', duration: 800 },
      { name: 'Analyzing permissions...', duration: 1000 },
      { name: 'Scanning for malware...', duration: 1200 },
      { name: 'Behavioral analysis...', duration: 1000 },
      { name: 'Generating risk score...', duration: 600 },
    ];

    let totalProgress = 0;
    for (const stage of stages) {
      await new Promise((resolve) => {
        setTimeout(() => {
          totalProgress += 100 / stages.length;
          setProgress(totalProgress);
          resolve(null);
        }, stage.duration);
      });
    }

    // Generate mock analysis result
    const mockResult: AnalysisResult = {
      fileName: file.name,
      riskScore: Math.random() * 100,
      riskLevel: ['safe', 'low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 5)] as any,
      permissions: [
        { name: 'ACCESS_FINE_LOCATION', risk: 'medium' },
        { name: 'READ_CONTACTS', risk: 'high' },
        { name: 'CAMERA', risk: 'low' },
        { name: 'INTERNET', risk: 'low' },
        { name: 'READ_SMS', risk: 'critical' },
      ],
      behaviors: [
        { type: 'Network Activity', severity: 'medium', description: 'App connects to unknown servers' },
        { type: 'Data Collection', severity: 'high', description: 'Accesses sensitive user data' },
      ],
      certificate: {
        valid: Math.random() > 0.3,
        issuer: 'CN=Developer, O=Company Inc.',
      },
      malwareSignatures: Math.random() > 0.7 ? ['Trojan.Generic.KD.12345'] : [],
    };

    setResult(mockResult);
    setAnalyzing(false);
  };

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
      <div className="text-center">
        <h2 className="mb-2 text-cyan-400">APK Security Analyzer</h2>
        <p className="text-gray-400">Upload an APK file for comprehensive security analysis</p>
      </div>

      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-8">
        <div className="text-center">
          <label htmlFor="apk-upload" className="cursor-pointer">
            <div className="mb-4 flex justify-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Upload className="h-16 w-16 text-cyan-400" />
              </motion.div>
            </div>
            <h3 className="mb-2 text-gray-200">Upload APK File</h3>
            <p className="text-sm text-gray-400">Click to select or drag and drop your APK file here</p>
            <input
              id="apk-upload"
              type="file"
              accept=".apk"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </Card>

      {analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <div className="mb-4 flex items-center gap-3">
              <Shield className="h-6 w-6 animate-pulse text-cyan-400" />
              <h3 className="text-gray-200">Analyzing APK...</h3>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="mt-2 text-sm text-gray-400">{Math.round(progress)}% complete</p>
          </Card>
        </motion.div>
      )}

      {result && !analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Risk Score Overview */}
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-gray-200">Analysis Results</h3>
              <Badge variant={getRiskBadgeVariant(result.riskLevel)} className="capitalize">
                {result.riskLevel} Risk
              </Badge>
            </div>

            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-gray-400">Risk Score</span>
                <span className={`${getRiskColor(result.riskLevel)}`}>
                  {result.riskScore.toFixed(1)}/100
                </span>
              </div>
              <Progress value={result.riskScore} className="h-3" />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="flex items-center gap-2">
                <FileCode className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-400">File Name</p>
                  <p className="text-sm text-gray-200 truncate">{result.fileName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-400">Certificate</p>
                  <div className="flex items-center gap-1">
                    {result.certificate.valid ? (
                      <CheckCircle className="h-3 w-3 text-green-500" />
                    ) : (
                      <XCircle className="h-3 w-3 text-red-500" />
                    )}
                    <p className="text-sm text-gray-200">
                      {result.certificate.valid ? 'Valid' : 'Invalid'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-400">Signatures</p>
                  <p className="text-sm text-gray-200">
                    {result.malwareSignatures.length} detected
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Permissions Analysis */}
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <h3 className="mb-4 text-gray-200">Permission Analysis</h3>
            <div className="space-y-2">
              {result.permissions.map((perm, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-gray-800/50 p-3"
                >
                  <span className="font-mono text-sm text-gray-300">{perm.name}</span>
                  <Badge variant={getRiskBadgeVariant(perm.risk)} className="capitalize">
                    {perm.risk}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Behavioral Analysis */}
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <h3 className="mb-4 text-gray-200">Behavioral Analysis</h3>
            <div className="space-y-3">
              {result.behaviors.map((behavior, idx) => (
                <div key={idx} className="rounded-lg bg-gray-800/50 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`h-4 w-4 ${getRiskColor(behavior.severity)}`} />
                      <span className="text-gray-200">{behavior.type}</span>
                    </div>
                    <Badge variant={getRiskBadgeVariant(behavior.severity)} className="capitalize">
                      {behavior.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-400">{behavior.description}</p>
                </div>
              ))}
            </div>
          </Card>

          {result.malwareSignatures.length > 0 && (
            <Card className="border-red-500/20 bg-red-900/10 backdrop-blur-sm p-6">
              <div className="mb-4 flex items-center gap-2">
                <XCircle className="h-6 w-6 text-red-500" />
                <h3 className="text-red-400">Malware Detected</h3>
              </div>
              <div className="space-y-2">
                {result.malwareSignatures.map((sig, idx) => (
                  <div key={idx} className="font-mono text-sm text-red-300">
                    {sig}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}
