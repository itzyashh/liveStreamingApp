import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  GoogleSignin,
  statusCodes,
  GoogleSigninButton
} from '@react-native-google-signin/google-signin';

const Page = () => {
  GoogleSignin.configure();


  return (
    <SafeAreaView style={styles.container}>
      <GoogleSigninButton
        style={{ width: 192, height: 48 }}
        size={GoogleSigninButton.Size.Wide}
        color={GoogleSigninButton.Color.Dark}
        onPress={async () => {
          await GoogleSignin.hasPlayServices();
          GoogleSignin.signIn()
            .then((userInfo) => {
              console.log(userInfo);
            })
            .catch((error) => {
              if (error.code === statusCodes.SIGN_IN_CANCELLED) {
                // user cancelled the login flow
              } else if (error.code === statusCodes.IN_PROGRESS) {
                // operation (e.g. sign in) is in progress already
              } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                // play services not available or outdated
              } else {
                console.error(error);
                // some other error happened
              }
            });
        }}
      />
    </SafeAreaView>
  )
}

export default Page

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0000',
  },  
})