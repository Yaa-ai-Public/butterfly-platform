import { useThemeColor } from '@/hooks/useThemeColor';
import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface AuthButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function AuthButton({ 
  title, 
  onPress, 
  variant = 'primary', 
  style, 
  textStyle 
}: AuthButtonProps) {
  const tintColor = useThemeColor({}, 'tint');
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');

  const buttonStyle = [
    styles.button,
    variant === 'primary' 
      ? { backgroundColor: tintColor, borderColor: tintColor }
      : { backgroundColor: 'transparent', borderColor: tintColor },
    style
  ];

  const buttonTextStyle = [
    styles.text,
    variant === 'primary' 
      ? { color: '#fff' }
      : { color: tintColor },
    textStyle
  ];

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} activeOpacity={0.8}>
      <Text style={buttonTextStyle}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 140,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
