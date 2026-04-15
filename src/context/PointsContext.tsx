import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PointsContextType {
  points: number;
  addPoints: (amount: number) => void;
  resetPoints: () => void;
}

const PointsContext = createContext<PointsContextType | undefined>(undefined);

export const PointsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [points, setPoints] = useState<number>(0);

  // Load points from storage on mount
  useEffect(() => {
    const loadPoints = async () => {
      try {
        const savedPoints = await AsyncStorage.getItem('@loyalty_points');
        if (savedPoints !== null) {
          setPoints(parseInt(savedPoints, 10));
        }
      } catch (e) {
        console.error('Failed to load points', e);
      }
    };
    loadPoints();
  }, []);

  // Save points whenever they change
  const savePoints = async (newPoints: number) => {
    try {
      await AsyncStorage.setItem('@loyalty_points', newPoints.toString());
    } catch (e) {
      console.error('Failed to save points', e);
    }
  };

  const addPoints = (amount: number) => {
    const newPoints = points + amount;
    setPoints(newPoints);
    savePoints(newPoints);
  };

  const resetPoints = () => {
    setPoints(0);
    savePoints(0);
  };

  return (
    <PointsContext.Provider value={{ points, addPoints, resetPoints }}>
      {children}
    </PointsContext.Provider>
  );
};

export const usePoints = () => {
  const context = useContext(PointsContext);
  if (context === undefined) {
    throw new Error('usePoints must be used within a PointsProvider');
  }
  return context;
};
