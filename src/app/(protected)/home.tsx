import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getAuth, signOut } from '@react-native-firebase/auth';


const Page = () => {
  const auth = getAuth()
  const onSignout = async () => {
        await GoogleSignin.signOut();
        await signOut(auth)
  }
  return (
    <View>
      <Text onPress={onSignout} style={{color: 'white'}}>Sign Out</Text>
    </View>
  )
}

export default Page

const styles = StyleSheet.create({})