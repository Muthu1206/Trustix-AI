import { useState, useEffect } from 'react';
import { Shield, LayoutDashboard, FileCode, Mail, Globe, Menu, X } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { APKAnalyzer } from './components/APKAnalyzer';
import { EmailPhishingDetector } from './components/EmailPhishingDetector';
import { ThreatIntelligence } from './components/ThreatIntelligence';
import { RealTimeAlerts } from './components/RealTimeAlerts';
import { Button } from './components/ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster } from './components/ui/sonner';

type Tab = 'dashboard' | 'apk' | 'email' | 'intelligence' | 'alerts';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Enable dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'apk' as Tab, label: 'APK Scanner', icon: FileCode },
    { id: 'email' as Tab, label: 'Email Detector', icon: Mail },
    { id: 'intelligence' as Tab, label: 'Threat Intel', icon: Globe },
    { id: 'alerts' as Tab, label: 'Real-Time Alerts', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
        </div>
      </div>

      {/* Header */}
      <header className="relative border-b border-cyan-500/20 bg-gray-900/50 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <Shield className="h-8 w-8 text-cyan-400" />
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                >
                  <div className="h-full w-full rounded-full border-2 border-dashed border-cyan-400/30" />
                </motion.div>
              </div>
              <div>
                <h1 className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Trustix AI
                </h1>
                <p className="text-xs text-gray-400">Advanced Security Platform</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    variant={activeTab === tab.id ? 'default' : 'ghost'}
                    className={
                      activeTab === tab.id
                        ? 'bg-cyan-500 hover:bg-cyan-600'
                        : 'text-gray-400 hover:text-gray-200'
                    }
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {tab.label}
                  </Button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-gray-400" />
              ) : (
                <Menu className="h-6 w-6 text-gray-400" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-cyan-500/20 bg-gray-900/90 backdrop-blur-lg"
            >
              <div className="px-4 py-3 space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileMenuOpen(false);
                      }}
                      variant={activeTab === tab.id ? 'default' : 'ghost'}
                      className={`w-full justify-start ${
                        activeTab === tab.id
                          ? 'bg-cyan-500 hover:bg-cyan-600'
                          : 'text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      {tab.label}
                    </Button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'apk' && <APKAnalyzer />}
            {activeTab === 'email' && <EmailPhishingDetector />}
            {activeTab === 'intelligence' && <ThreatIntelligence />}
            {activeTab === 'alerts' && <RealTimeAlerts />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative mt-12 border-t border-cyan-500/20 bg-gray-900/50 backdrop-blur-lg py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-400">
              © 2024 SecureGuard AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}