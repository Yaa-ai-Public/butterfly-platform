import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface ButterflyLogoProps {
  size?: number;
}

export function ButterflyLogo({ size = 80 }: ButterflyLogoProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image
        source={require('@/assets/images/Logo-300x300.png')}
        style={[styles.logo, { width: size, height: size }]}
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
});
