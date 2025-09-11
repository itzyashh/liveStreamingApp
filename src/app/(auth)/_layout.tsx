import { View, Text } from 'react-native'
import React from 'react'
import { Redirect, router, Stack } from 'expo-router'
import { useAuth } from '@/contexts/AuthContext'
import * as SplashScreen from 'expo-splash-screen';
import { GoogleSignin } from '@react-native-google-signin/google-signin';





const AuthLayout = () => {

  const { user, loading  } = useAuth()
  
  if (loading) {
    SplashScreen.preventAutoHideAsync()
    return null
  }
  if (user) {
    return <Redirect href={'/(protected)/home'} />
  }

    
  return (
    <Stack screenOptions={{ headerShown: false }} />
  )
}

export default AuthLayout