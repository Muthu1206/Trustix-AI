import { useState } from 'react';
import { Mail, AlertTriangle, Shield, Link2, CheckCircle, XCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';

interface EmailAnalysis {
  subject: string;
  riskScore: number;
  isPhishing: boolean;
  indicators: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    detected: boolean;
  }[];
  suspiciousLinks: { url: string; reason: string }[];
  recommendations: string[];
}

export function EmailPhishingDetector() {
  const [emailContent, setEmailContent] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<EmailAnalysis | null>(null);

  const analyzeEmail = async () => {
    if (!emailContent.trim()) return;

    setAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate mock analysis
    const mockResult: EmailAnalysis = {
      subject: 'Email Analysis',
      riskScore: Math.random() * 100,
      isPhishing: Math.random() > 0.5,
      indicators: [
        {
          type: 'Urgent Language',
          severity: 'high',
          description: 'Email contains urgent or threatening language',
          detected: emailContent.toLowerCase().includes('urgent') || emailContent.toLowerCase().includes('immediately'),
        },
        {
          type: 'Suspicious Sender',
          severity: 'critical',
          description: 'Sender domain does not match claimed organization',
          detected: Math.random() > 0.6,
        },
        {
          type: 'Unusual Requests',
          severity: 'high',
          description: 'Requests for sensitive information like passwords or payment details',
          detected: emailContent.toLowerCase().includes('password') || emailContent.toLowerCase().includes('credit card'),
        },
        {
          type: 'Generic Greetings',
          severity: 'medium',
          description: 'Uses generic greetings instead of personalized ones',
          detected: emailContent.toLowerCase().includes('dear customer') || emailContent.toLowerCase().includes('dear user'),
        },
        {
          type: 'Spelling Errors',
          severity: 'low',
          description: 'Contains multiple spelling or grammar mistakes',
          detected: Math.random() > 0.7,
        },
      ],
      suspiciousLinks: [
        { url: 'http://secure-bank-login.xyz', reason: 'Suspicious domain mimicking legitimate service' },
        { url: 'http://bit.ly/abc123', reason: 'Shortened URL hiding true destination' },
      ],
      recommendations: [
        'Do not click on any links in this email',
        'Verify sender identity through official channels',
        'Report this email as phishing to your email provider',
        'Delete the email immediately',
      ],
    };

    setResult(mockResult);
    setAnalyzing(false);
  };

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
      <div className="text-center">
        <h2 className="mb-2 text-cyan-400">Email Phishing Detector</h2>
        <p className="text-gray-400">AI-powered analysis to detect phishing and spam emails</p>
      </div>

      <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
        <div className="mb-4 flex items-center gap-2">
          <Mail className="h-5 w-5 text-cyan-400" />
          <h3 className="text-gray-200">Email Content</h3>
        </div>
        <Textarea
          placeholder="Paste email content here for analysis..."
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          className="min-h-[200px] resize-none border-cyan-500/20 bg-gray-800/50 text-gray-200 placeholder:text-gray-500"
        />
        <div className="mt-4">
          <Button
            onClick={analyzeEmail}
            disabled={!emailContent.trim() || analyzing}
            className="w-full bg-cyan-500 hover:bg-cyan-600"
          >
            <Shield className="mr-2 h-4 w-4" />
            {analyzing ? 'Analyzing...' : 'Analyze Email'}
          </Button>
        </div>
      </Card>

      {analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <div className="mb-4 flex items-center gap-3">
              <Shield className="h-6 w-6 animate-pulse text-cyan-400" />
              <h3 className="text-gray-200">AI Analysis in Progress...</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-400">
              <p>• Scanning email content...</p>
              <p>• Checking for phishing indicators...</p>
              <p>• Analyzing suspicious links...</p>
              <p>• Calculating risk score...</p>
            </div>
          </Card>
        </motion.div>
      )}

      {result && !analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Overall Risk Assessment */}
          <Card
            className={`border-2 ${
              result.isPhishing ? 'border-red-500/50 bg-red-900/10' : 'border-green-500/50 bg-green-900/10'
            } backdrop-blur-sm p-6`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {result.isPhishing ? (
                  <XCircle className="h-8 w-8 text-red-400" />
                ) : (
                  <CheckCircle className="h-8 w-8 text-green-400" />
                )}
                <div>
                  <h3 className={result.isPhishing ? 'text-red-400' : 'text-green-400'}>
                    {result.isPhishing ? 'Phishing Detected' : 'Email Appears Safe'}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {result.isPhishing ? 'High risk of phishing attempt' : 'No major threats detected'}
                  </p>
                </div>
              </div>
              <Badge variant={result.isPhishing ? 'destructive' : 'default'} className="text-sm">
                Risk: {result.riskScore.toFixed(0)}/100
              </Badge>
            </div>
            <Progress value={result.riskScore} className="h-2" />
          </Card>

          {/* Phishing Indicators */}
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <h3 className="mb-4 text-gray-200">Phishing Indicators</h3>
            <div className="space-y-3">
              {result.indicators.map((indicator, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-4 ${
                    indicator.detected ? 'bg-gray-800/80 border border-red-500/20' : 'bg-gray-800/30'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {indicator.detected ? (
                        <AlertTriangle className={`h-4 w-4 ${getSeverityColor(indicator.severity)}`} />
                      ) : (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                      <span className={indicator.detected ? 'text-gray-200' : 'text-gray-500'}>
                        {indicator.type}
                      </span>
                    </div>
                    {indicator.detected && (
                      <Badge variant={getSeverityBadgeVariant(indicator.severity)} className="capitalize">
                        {indicator.severity}
                      </Badge>
                    )}
                  </div>
                  <p className={`text-sm ${indicator.detected ? 'text-gray-400' : 'text-gray-600'}`}>
                    {indicator.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Suspicious Links */}
          {result.suspiciousLinks.length > 0 && (
            <Card className="border-orange-500/20 bg-orange-900/10 backdrop-blur-sm p-6">
              <div className="mb-4 flex items-center gap-2">
                <Link2 className="h-5 w-5 text-orange-400" />
                <h3 className="text-orange-400">Suspicious Links Detected</h3>
              </div>
              <div className="space-y-3">
                {result.suspiciousLinks.map((link, idx) => (
                  <div key={idx} className="rounded-lg bg-gray-800/50 p-3">
                    <p className="mb-1 font-mono text-sm text-orange-300 break-all">{link.url}</p>
                    <p className="text-xs text-gray-400">{link.reason}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="border-cyan-500/20 bg-gray-900/50 backdrop-blur-sm p-6">
            <h3 className="mb-4 text-gray-200">Recommendations</h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{rec}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
