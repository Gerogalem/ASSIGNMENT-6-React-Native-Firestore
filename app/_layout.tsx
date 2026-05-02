import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';

type AuthScreen = 'signin' | 'signup';

export default function RootLayout() {
  const { user, loaded, signIn, register } = useAuth();
  const [authScreen, setAuthScreen] = useState<AuthScreen>('signin');

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    if (authScreen === 'signup') {
      return (
        <SignUpScreen
          onRegister={register}
          onNavigateSignIn={() => setAuthScreen('signin')}
        />
      );
    }
    return (
      <SignInScreen
        onSignIn={signIn}
        onNavigateSignUp={() => setAuthScreen('signup')}
      />
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.text2,
    fontSize: 16,
  },
});