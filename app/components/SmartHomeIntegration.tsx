'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Lightbulb, Thermometer, Volume2, Wifi, WifiOff, CheckCircle } from 'lucide-react';

interface Device {
  id: string;
  name: string;
  type: 'light' | 'thermostat' | 'speaker' | 'tv';
  status: 'connected' | 'disconnected';
  settings: any;
}

export default function SmartHomeIntegration() {
  const [devices, setDevices] = useState<Device[]>([
    {
      id: '1',
      name: 'Living Room Lights',
      type: 'light',
      status: 'disconnected',
      settings: { brightness: 80, color: 'warm' },
    },
    {
      id: '2',
      name: 'Smart Thermostat',
      type: 'thermostat',
      status: 'disconnected',
      settings: { temperature: 20 },
    },
    {
      id: '3',
      name: 'Workout Speaker',
      type: 'speaker',
      status: 'disconnected',
      settings: { volume: 60, playlist: 'workout-mix' },
    },
  ]);

  const [isConfiguring, setIsConfiguring] = useState(false);
  const [setupComplete, setSetupComplete] = useState(false);

  const toggleDevice = (deviceId: string) => {
    setDevices(devices.map(device =>
      device.id === deviceId
        ? { ...device, status: device.status === 'connected' ? 'disconnected' : 'connected' }
        : device
    ));
  };

  const configureWorkout = () => {
    setIsConfiguring(true);

    // Simulate configuration process
    setTimeout(() => {
      setDevices(devices.map(device => ({
        ...device,
        status: 'connected',
      })));
      setIsConfiguring(false);
      setSetupComplete(true);

      setTimeout(() => setSetupComplete(false), 3000);
    }, 2000);
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'light': return <Lightbulb className="w-5 h-5" />;
      case 'thermostat': return <Thermometer className="w-5 h-5" />;
      case 'speaker': return <Volume2 className="w-5 h-5" />;
      default: return <Home className="w-5 h-5" />;
    }
  };

  const getDeviceColor = (type: string, connected: boolean) => {
    if (!connected) return 'text-gray-400';
    switch (type) {
      case 'light': return 'text-yellow-600';
      case 'thermostat': return 'text-blue-600';
      case 'speaker': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const connectedCount = devices.filter(d => d.status === 'connected').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Home className="w-6 h-6 text-purple-600" />
          Smart Home Integration
        </h2>
        <p className="text-gray-600">
          Connect your devices for an immersive workout experience
        </p>
      </div>

      {setupComplete && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3"
        >
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <p className="font-semibold text-green-700">Workout Environment Ready!</p>
            <p className="text-sm text-green-600">All devices configured for your session</p>
          </div>
        </motion.div>
      )}

      {/* Device Status */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Connected Devices</p>
            <p className="text-2xl font-bold text-purple-600">{connectedCount} / {devices.length}</p>
          </div>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            connectedCount === devices.length
              ? 'bg-green-100'
              : connectedCount > 0
              ? 'bg-yellow-100'
              : 'bg-gray-100'
          }`}>
            {connectedCount === devices.length ? (
              <Wifi className="w-8 h-8 text-green-600" />
            ) : (
              <WifiOff className="w-8 h-8 text-gray-400" />
            )}
          </div>
        </div>
      </div>

      {/* Device List */}
      <div className="space-y-3 mb-6">
        {devices.map((device) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
              device.status === 'connected'
                ? 'bg-white border-purple-200 shadow-sm'
                : 'bg-gray-50 border-gray-200'
            }`}
            onClick={() => toggleDevice(device.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`${getDeviceColor(device.type, device.status === 'connected')}`}>
                  {getDeviceIcon(device.type)}
                </div>
                <div>
                  <h4 className="font-semibold">{device.name}</h4>
                  <p className="text-sm text-gray-500 capitalize">{device.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {device.status === 'connected' && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                    Connected
                  </span>
                )}
                <div className={`w-10 h-6 rounded-full transition-colors ${
                  device.status === 'connected' ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  <div className={`w-4 h-4 bg-white rounded-full mt-1 transition-transform ${
                    device.status === 'connected' ? 'ml-5' : 'ml-1'
                  }`} />
                </div>
              </div>
            </div>

            {device.status === 'connected' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-3 pt-3 border-t border-gray-200"
              >
                <div className="text-sm text-gray-600">
                  {device.type === 'light' && (
                    <div>
                      <p>🔆 Brightness: {device.settings.brightness}%</p>
                      <p>🎨 Color: {device.settings.color}</p>
                    </div>
                  )}
                  {device.type === 'thermostat' && (
                    <p>🌡️ Set to {device.settings.temperature}°C for optimal comfort</p>
                  )}
                  {device.type === 'speaker' && (
                    <div>
                      <p>🔊 Volume: {device.settings.volume}%</p>
                      <p>🎵 Playlist: {device.settings.playlist}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Configuration Actions */}
      <div className="space-y-3">
        <button
          onClick={configureWorkout}
          disabled={isConfiguring}
          className={`btn-primary w-full ${isConfiguring ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isConfiguring ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Configuring Devices...
            </span>
          ) : (
            'Configure Workout Environment'
          )}
        </button>

        <div className="text-center text-sm text-gray-500">
          <p>💡 Lights will dim, temperature will adjust, and music will start automatically</p>
        </div>
      </div>

      {/* Smart Features */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
        <h4 className="font-semibold mb-3 text-sm text-gray-700">Smart Features</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Auto-adjusts lighting based on workout intensity</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Curates music playlists matching your energy levels</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Maintains optimal room temperature during session</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Voice announcements for exercise transitions</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
