import { Button, StyleSheet, View } from 'react-native';
import { useLayoutEffect } from 'react';
import { Image } from 'expo-image';

import {
  GoogleSignin,
  statusCodes,
  GoogleSigninButton
} from '@react-native-google-signin/google-signin';
import { getAuth, GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import * as SplashScreen from 'expo-splash-screen';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';


const Page = () => {
  useLayoutEffect(() => {
    Image.prefetch(require('../../assets/AuthBackground.jpg'), { cachePolicy: 'memory-disk' });
    SplashScreen.preventAutoHideAsync();
  }, []);

  const translateY = useSharedValue(600);
  const opacity = useSharedValue(1);
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);
  const AnimatedImage = Animated.createAnimatedComponent(Image);

  const rButtonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    }
  });

  const rImageStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ rotate: `${rotate.value}deg` }, { scale: scale.value }],
    }
  });

  const onImageLoad = () => {
    translateY.value = withTiming(0, { duration: 1600 });
    opacity.value = withTiming(0.3, { duration: 1200 });
    SplashScreen.hideAsync();
  }

  return (
    <View style={styles.container}>
      <AnimatedImage
      onLoadEnd={onImageLoad}
      style={[styles.bgImage, rImageStyle]}
      source={require('../../assets/AuthBackground.jpg')} />
      <Animated.View style={[rButtonStyle]}>
      <GoogleSigninButton
        style={{ width: 192, height: 48 }}
        size={GoogleSigninButton.Size.Wide}
        color={GoogleSigninButton.Color.Dark}
        onPress={async () => {
          await GoogleSignin.hasPlayServices();
          GoogleSignin.signIn()
            .then(async (req) => {
              const idToken = req.data?.idToken
              if (!idToken) return console.error("No idToken found");

              const googleCredential = GoogleAuthProvider.credential(idToken);
              // wait 8 seconds
              scale.value = withTiming(2.5, { duration: 4000 });
              rotate.value = withDelay(1000, withTiming(360, { duration: 4000 }));
              await new Promise(resolve => setTimeout(resolve, 4000));

              return signInWithCredential(getAuth(), googleCredential)
                .then((userCredential) => {
                  // User is signed in
                  console.log("User signed in: ", userCredential);
                })
                .catch((error) => {
                  console.error("Error signing in with credential: ", error);
                });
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
      </Animated.View>
    </View>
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
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
})