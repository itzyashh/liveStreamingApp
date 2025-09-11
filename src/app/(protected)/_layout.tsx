import { View, Text } from 'react-native'
import React from 'react'
import { Redirect, router, SplashScreen, Stack } from 'expo-router'
import { useAuth } from '@/contexts/AuthContext'

const ProtectedLayout = () => {
    const { user, loading } = useAuth()
    if (loading) {
        SplashScreen.preventAutoHideAsync()
        return null
    }
    if (!user) {
        return <Redirect href={'/(auth)'} />
    }
    SplashScreen.hideAsync()
  return (
    <Stack />
  )
}

export default ProtectedLayout