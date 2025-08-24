import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { AuthButton } from '@/components/AuthButton';
import { ButterflyLogo } from '@/components/ButterflyLogo';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const handleLogin = () => {
    Alert.alert('Login', 'Login functionality will be implemented here');
  };

  const handleSignup = () => {
    Alert.alert('Sign Up', 'Sign up functionality will be implemented here');
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        {/* Logo and Title Section */}
        <View style={styles.headerSection}>
          <ButterflyLogo size={150} />
          <ThemedText type="title" style={styles.title}>
            Butterfly Platform
          </ThemedText>
          <ThemedText style={styles.tagline}>
            Social Media at the speed of AI
          </ThemedText>
        </View>

        {/* Auth Buttons Section */}
        <View style={styles.authSection}>
          <AuthButton 
            title="Login" 
            onPress={handleLogin}
            variant="primary"
            style={styles.loginButton}
          />
          <AuthButton 
            title="Sign Up" 
            onPress={handleSignup}
            variant="secondary"
            style={styles.signupButton}
          />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
  },
  authSection: {
    width: '100%',
    gap: 16,
  },
  loginButton: {
    marginBottom: 8,
  },
  signupButton: {
    marginBottom: 8,
  },
});
