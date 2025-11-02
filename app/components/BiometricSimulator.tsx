'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, Thermometer, Wind } from 'lucide-react';

interface BiometricSimulatorProps {
  onComplete: (data: any) => void;
}

export default function BiometricSimulator({ onComplete }: BiometricSimulatorProps) {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [heartRate, setHeartRate] = useState(0);
  const [hrv, setHrv] = useState(0);
  const [bodyTemp, setBodyTemp] = useState(0);
  const [respiratoryRate, setRespiratoryRate] = useState(0);

  useEffect(() => {
    if (scanning && progress < 100) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 2;
          if (next >= 100) {
            setScanning(false);
            setTimeout(() => {
              onComplete({
                heartRate,
                hrv,
                bodyTemp,
                respiratoryRate,
              });
            }, 1000);
          }
          return next;
        });

        // Simulate biometric readings
        setHeartRate(Math.floor(60 + Math.random() * 40));
        setHrv(Math.floor(40 + Math.random() * 60));
        setBodyTemp(Number((36.5 + Math.random() * 0.8).toFixed(1)));
        setRespiratoryRate(Math.floor(12 + Math.random() * 8));
      }, 100);

      return () => clearInterval(interval);
    }
  }, [scanning, progress, heartRate, hrv, bodyTemp, respiratoryRate, onComplete]);

  const startScan = () => {
    setScanning(true);
    setProgress(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card max-w-3xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Activity className="w-6 h-6 text-purple-600" />
          Biometric Analysis
        </h2>
        <p className="text-gray-600">
          {scanning ? 'Analyzing your biometric data...' : 'Start biometric scan to analyze your physical state'}
        </p>
      </div>

      {!scanning && progress === 0 ? (
        <div className="text-center py-12">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
            <Heart className="w-16 h-16 text-purple-600 animate-pulse" />
          </div>
          <p className="text-gray-600 mb-8">
            Place your finger on the sensor or allow camera access for biometric scanning
          </p>
          <button onClick={startScan} className="btn-primary">
            Start Biometric Scan
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Scanning Progress</span>
              <span className="font-bold text-purple-600">{progress}%</span>
            </div>
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Biometric Readings */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Heart Rate */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-xl border-2 border-red-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-600" />
                  <span className="font-semibold">Heart Rate</span>
                </div>
                <span className={`text-2xl font-bold ${scanning ? 'text-red-600' : 'text-gray-400'}`}>
                  {scanning ? heartRate : '--'}
                </span>
              </div>
              <div className="text-xs text-gray-600">BPM</div>
            </motion.div>

            {/* HRV */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl border-2 border-purple-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold">HRV</span>
                </div>
                <span className={`text-2xl font-bold ${scanning ? 'text-purple-600' : 'text-gray-400'}`}>
                  {scanning ? hrv : '--'}
                </span>
              </div>
              <div className="text-xs text-gray-600">Heart Rate Variability (ms)</div>
            </motion.div>

            {/* Body Temperature */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl border-2 border-orange-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-orange-600" />
                  <span className="font-semibold">Body Temp</span>
                </div>
                <span className={`text-2xl font-bold ${scanning ? 'text-orange-600' : 'text-gray-400'}`}>
                  {scanning ? bodyTemp : '--'}
                </span>
              </div>
              <div className="text-xs text-gray-600">°C</div>
            </motion.div>

            {/* Respiratory Rate */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold">Respiratory Rate</span>
                </div>
                <span className={`text-2xl font-bold ${scanning ? 'text-blue-600' : 'text-gray-400'}`}>
                  {scanning ? respiratoryRate : '--'}
                </span>
              </div>
              <div className="text-xs text-gray-600">Breaths per minute</div>
            </motion.div>
          </div>

          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-4 bg-green-50 rounded-xl border-2 border-green-200"
            >
              <p className="text-green-700 font-semibold">✓ Biometric scan complete!</p>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
}
