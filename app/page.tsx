'use client';

import { useState } from 'react';
import MoodSurvey from './components/MoodSurvey';
import WorkoutDisplay from './components/WorkoutDisplay';
import BiometricSimulator from './components/BiometricSimulator';
import SmartHomeIntegration from './components/SmartHomeIntegration';
import { Activity, Heart, Sparkles } from 'lucide-react';

export default function Home() {
  const [step, setStep] = useState<'welcome' | 'survey' | 'biometric' | 'workout'>('welcome');
  const [moodData, setMoodData] = useState<any>(null);
  const [biometricData, setBiometricData] = useState<any>(null);

  const handleSurveyComplete = (data: any) => {
    setMoodData(data);
    setStep('biometric');
  };

  const handleBiometricComplete = (data: any) => {
    setBiometricData(data);
    setStep('workout');
  };

  const handleReset = () => {
    setStep('welcome');
    setMoodData(null);
    setBiometricData(null);
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Workout Weaver AI
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Personalized hybrid workouts woven from your energy levels
          </p>
        </header>

        {/* Main Content */}
        {step === 'welcome' && (
          <div className="card max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Activity className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Welcome to Your Personal Workout Weaver</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                We'll analyze your current energy levels through a quick survey and biometric simulation
                to create the perfect hybrid workout combining yoga, HIIT, strength training, and more.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 py-6">
              <div className="p-4 bg-purple-50 rounded-xl">
                <Heart className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Energy Analysis</h3>
                <p className="text-sm text-gray-600">Quick mood & biometric check</p>
              </div>
              <div className="p-4 bg-pink-50 rounded-xl">
                <Activity className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Hybrid Workouts</h3>
                <p className="text-sm text-gray-600">Yoga + HIIT + Strength</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <Sparkles className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Smart Integration</h3>
                <p className="text-sm text-gray-600">Connect your devices</p>
              </div>
            </div>

            <button onClick={() => setStep('survey')} className="btn-primary">
              Start Your Workout Journey
            </button>
          </div>
        )}

        {step === 'survey' && (
          <MoodSurvey onComplete={handleSurveyComplete} />
        )}

        {step === 'biometric' && (
          <BiometricSimulator onComplete={handleBiometricComplete} />
        )}

        {step === 'workout' && moodData && biometricData && (
          <div className="space-y-6">
            <WorkoutDisplay moodData={moodData} biometricData={biometricData} />
            <SmartHomeIntegration />
            <div className="text-center">
              <button onClick={handleReset} className="btn-secondary">
                Create New Workout
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
