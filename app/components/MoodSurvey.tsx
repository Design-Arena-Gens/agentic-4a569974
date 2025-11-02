'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Battery, Zap, Coffee, Moon, Sun, Activity } from 'lucide-react';

interface MoodSurveyProps {
  onComplete: (data: any) => void;
}

export default function MoodSurvey({ onComplete }: MoodSurveyProps) {
  const [energyLevel, setEnergyLevel] = useState(5);
  const [stressLevel, setStressLevel] = useState(5);
  const [sleepQuality, setSleepQuality] = useState(5);
  const [motivation, setMotivation] = useState(5);
  const [timeAvailable, setTimeAvailable] = useState(30);

  const handleSubmit = () => {
    onComplete({
      energyLevel,
      stressLevel,
      sleepQuality,
      motivation,
      timeAvailable,
    });
  };

  const getEnergyIcon = () => {
    if (energyLevel <= 3) return <Moon className="w-6 h-6" />;
    if (energyLevel <= 6) return <Coffee className="w-6 h-6" />;
    return <Zap className="w-6 h-6" />;
  };

  const getEnergyColor = () => {
    if (energyLevel <= 3) return 'text-blue-600';
    if (energyLevel <= 6) return 'text-yellow-600';
    return 'text-orange-600';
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
          Tell Us How You're Feeling
        </h2>
        <p className="text-gray-600">Help us understand your current state</p>
      </div>

      <div className="space-y-8">
        {/* Energy Level */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-semibold text-lg flex items-center gap-2">
              <Battery className="w-5 h-5" />
              Energy Level
            </label>
            <div className={`flex items-center gap-2 ${getEnergyColor()}`}>
              {getEnergyIcon()}
              <span className="text-2xl font-bold">{energyLevel}/10</span>
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(Number(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-blue-200 via-yellow-200 to-orange-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Exhausted</span>
            <span>Energized</span>
          </div>
        </div>

        {/* Stress Level */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-semibold text-lg flex items-center gap-2">
              <Sun className="w-5 h-5" />
              Stress Level
            </label>
            <span className="text-2xl font-bold text-purple-600">{stressLevel}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={stressLevel}
            onChange={(e) => setStressLevel(Number(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-green-200 to-red-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Calm</span>
            <span>Stressed</span>
          </div>
        </div>

        {/* Sleep Quality */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-semibold text-lg flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Sleep Quality
            </label>
            <span className="text-2xl font-bold text-indigo-600">{sleepQuality}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={sleepQuality}
            onChange={(e) => setSleepQuality(Number(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-gray-300 to-indigo-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Poor</span>
            <span>Excellent</span>
          </div>
        </div>

        {/* Motivation */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-semibold text-lg flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Motivation Level
            </label>
            <span className="text-2xl font-bold text-pink-600">{motivation}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={motivation}
            onChange={(e) => setMotivation(Number(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-gray-200 to-pink-300 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Not Motivated</span>
            <span>Very Motivated</span>
          </div>
        </div>

        {/* Time Available */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-semibold text-lg">Time Available</label>
            <span className="text-2xl font-bold text-teal-600">{timeAvailable} min</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[15, 30, 45, 60].map((time) => (
              <button
                key={time}
                onClick={() => setTimeAvailable(time)}
                className={`py-3 rounded-lg font-semibold transition-all ${
                  timeAvailable === time
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-purple-300'
                }`}
              >
                {time}m
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={handleSubmit} className="btn-primary w-full mt-8">
        Continue to Biometric Scan
      </button>
    </motion.div>
  );
}
