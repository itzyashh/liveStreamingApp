import { StyleSheet } from 'react-native'
import React from 'react'
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { Text, View } from '@/components/general/Themed';


const Page = () => {
  const auth = getAuth()
  const onSignout = async () => {
        await GoogleSignin.signOut();
        await signOut(auth)
  }
  return (
    <View style={styles.container}>
      <Text onPress={onSignout} style={{color: 'white'}}>Sign Out</Text>
    </View>
  )
}

export default Page

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center'
  }
})