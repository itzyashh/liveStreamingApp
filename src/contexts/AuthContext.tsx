import React, { createContext, useState, useContext, useEffect } from 'react';
import {FirebaseAuthTypes, onAuthStateChanged, getAuth} from '@react-native-firebase/auth'
import * as SplashScreen from 'expo-splash-screen';

interface AuthContextType {
    user: FirebaseAuthTypes.User | null
    setUser: React.Dispatch<React.SetStateAction<FirebaseAuthTypes.User | null>>
    loading: boolean
}
const AuthContext = createContext<AuthContextType>({
    user: null,
    setUser: () => {},
    loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    SplashScreen.preventAutoHideAsync()
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth State Changed: ", user);
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [])

  const value = {
    user,
    setUser,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
}