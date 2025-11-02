'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Heart, Timer, Flame, Play, Pause, SkipForward, CheckCircle } from 'lucide-react';

interface WorkoutDisplayProps {
  moodData: any;
  biometricData: any;
}

interface Exercise {
  name: string;
  type: 'yoga' | 'hiit' | 'strength' | 'cardio' | 'cooldown';
  duration: number;
  intensity: 'low' | 'medium' | 'high';
  description: string;
  caloriesBurn: number;
}

export default function WorkoutDisplay({ moodData, biometricData }: WorkoutDisplayProps) {
  const [workout, setWorkout] = useState<Exercise[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  useEffect(() => {
    // Generate personalized workout based on mood and biometric data
    const generatedWorkout = generateWorkout(moodData, biometricData);
    setWorkout(generatedWorkout);
    if (generatedWorkout.length > 0) {
      setTimeRemaining(generatedWorkout[0].duration);
    }
  }, [moodData, biometricData]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleNextExercise();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeRemaining]);

  const generateWorkout = (mood: any, bio: any): Exercise[] => {
    const exercises: Exercise[] = [];
    const totalTime = mood.timeAvailable;

    // Determine workout composition based on energy and stress
    const energyScore = (mood.energyLevel + mood.motivation + mood.sleepQuality) / 3;
    const stressScore = mood.stressLevel;

    // Warm-up (always start with this)
    if (energyScore < 5 || stressScore > 7) {
      exercises.push({
        name: 'Gentle Flow Warm-up',
        type: 'yoga',
        duration: Math.floor(totalTime * 0.15),
        intensity: 'low',
        description: 'Deep breathing with light stretches to center your mind',
        caloriesBurn: 30,
      });
    } else {
      exercises.push({
        name: 'Dynamic Warm-up',
        type: 'cardio',
        duration: Math.floor(totalTime * 0.1),
        intensity: 'medium',
        description: 'Jumping jacks, high knees, and arm circles',
        caloriesBurn: 45,
      });
    }

    // Main workout phases
    if (energyScore >= 7 && stressScore < 6) {
      // High energy, low stress: More HIIT and strength
      exercises.push(
        {
          name: 'HIIT Burpees',
          type: 'hiit',
          duration: Math.floor(totalTime * 0.15),
          intensity: 'high',
          description: '30 seconds on, 15 seconds rest',
          caloriesBurn: 120,
        },
        {
          name: 'Strength Circuit',
          type: 'strength',
          duration: Math.floor(totalTime * 0.2),
          intensity: 'high',
          description: 'Push-ups, squats, and planks',
          caloriesBurn: 100,
        },
        {
          name: 'Mountain Climbers',
          type: 'hiit',
          duration: Math.floor(totalTime * 0.15),
          intensity: 'high',
          description: 'High-intensity cardio burst',
          caloriesBurn: 110,
        }
      );
    } else if (energyScore >= 5 && stressScore >= 6) {
      // Medium energy, high stress: Balance with yoga and moderate cardio
      exercises.push(
        {
          name: 'Vinyasa Flow',
          type: 'yoga',
          duration: Math.floor(totalTime * 0.25),
          intensity: 'medium',
          description: 'Flowing yoga sequence to release tension',
          caloriesBurn: 80,
        },
        {
          name: 'Moderate Cardio',
          type: 'cardio',
          duration: Math.floor(totalTime * 0.2),
          intensity: 'medium',
          description: 'Steady-state jogging or cycling motion',
          caloriesBurn: 90,
        },
        {
          name: 'Core Strength',
          type: 'strength',
          duration: Math.floor(totalTime * 0.15),
          intensity: 'medium',
          description: 'Bicycle crunches and leg raises',
          caloriesBurn: 70,
        }
      );
    } else {
      // Low energy or very high stress: Focus on yoga and light movement
      exercises.push(
        {
          name: 'Restorative Yoga',
          type: 'yoga',
          duration: Math.floor(totalTime * 0.3),
          intensity: 'low',
          description: 'Gentle poses focusing on breath and relaxation',
          caloriesBurn: 60,
        },
        {
          name: 'Walking Meditation',
          type: 'cardio',
          duration: Math.floor(totalTime * 0.2),
          intensity: 'low',
          description: 'Mindful movement at your own pace',
          caloriesBurn: 50,
        },
        {
          name: 'Yin Yoga',
          type: 'yoga',
          duration: Math.floor(totalTime * 0.2),
          intensity: 'low',
          description: 'Deep stretches held for longer periods',
          caloriesBurn: 40,
        }
      );
    }

    // Cool-down (always end with this)
    exercises.push({
      name: 'Cool Down & Stretch',
      type: 'cooldown',
      duration: Math.floor(totalTime * 0.1),
      intensity: 'low',
      description: 'Full body stretches and breathing exercises',
      caloriesBurn: 25,
    });

    return exercises;
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < workout.length - 1) {
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setTimeRemaining(workout[currentExerciseIndex + 1].duration);
    } else {
      setIsPlaying(false);
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'yoga': return 'bg-purple-500';
      case 'hiit': return 'bg-red-500';
      case 'strength': return 'bg-blue-500';
      case 'cardio': return 'bg-orange-500';
      case 'cooldown': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getIntensityBadge = (intensity: string) => {
    const colors = {
      low: 'bg-green-100 text-green-700',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-red-100 text-red-700',
    };
    return colors[intensity as keyof typeof colors] || colors.low;
  };

  const totalCalories = workout.reduce((sum, ex) => sum + ex.caloriesBurn, 0);
  const totalDuration = workout.reduce((sum, ex) => sum + ex.duration, 0);

  if (workout.length === 0) {
    return <div className="card text-center">Generating your personalized workout...</div>;
  }

  const currentExercise = workout[currentExerciseIndex];
  const isWorkoutComplete = completedExercises.length === workout.length;

  return (
    <div className="space-y-6">
      {/* Workout Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Dumbbell className="w-6 h-6 text-purple-600" />
          Your Personalized Hybrid Workout
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
            <Timer className="w-6 h-6 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold">{Math.floor(totalDuration / 60)}m</div>
            <div className="text-sm text-gray-600">Duration</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
            <Flame className="w-6 h-6 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold">{totalCalories}</div>
            <div className="text-sm text-gray-600">Calories</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
            <Heart className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold">{workout.length}</div>
            <div className="text-sm text-gray-600">Exercises</div>
          </div>
        </div>

        {/* Current Exercise Player */}
        {!isWorkoutComplete ? (
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold uppercase tracking-wide">
                Exercise {currentExerciseIndex + 1} of {workout.length}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getIntensityBadge(currentExercise.intensity)}`}>
                {currentExercise.intensity.toUpperCase()}
              </span>
            </div>

            <h3 className="text-3xl font-bold mb-2">{currentExercise.name}</h3>
            <p className="text-purple-100 mb-4">{currentExercise.description}</p>

            <div className="text-6xl font-bold text-center my-8">{formatTime(timeRemaining)}</div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={togglePlay}
                className="bg-white text-purple-600 rounded-full p-4 hover:bg-purple-50 transition-colors"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <button
                onClick={handleNextExercise}
                className="bg-white/20 text-white rounded-full p-4 hover:bg-white/30 transition-colors"
              >
                <SkipForward className="w-6 h-6" />
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-2xl p-8 text-center mb-6"
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-2">Workout Complete!</h3>
            <p className="text-green-100 text-lg">Amazing job! You burned {totalCalories} calories in {Math.floor(totalDuration / 60)} minutes.</p>
          </motion.div>
        )}

        {/* Exercise List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg mb-3">Workout Plan</h3>
          {workout.map((exercise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border-2 transition-all ${
                completedExercises.includes(index)
                  ? 'bg-green-50 border-green-200'
                  : index === currentExerciseIndex
                  ? 'bg-purple-50 border-purple-300 shadow-md'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-12 rounded-full ${getTypeColor(exercise.type)}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold">{exercise.name}</h4>
                    {completedExercises.includes(index) && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{exercise.description}</p>
                  <div className="flex gap-3 mt-2 text-xs text-gray-500">
                    <span>⏱️ {Math.floor(exercise.duration / 60)}m</span>
                    <span>🔥 {exercise.caloriesBurn} cal</span>
                    <span className="capitalize">📊 {exercise.intensity}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
