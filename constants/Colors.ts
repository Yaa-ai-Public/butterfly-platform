/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#6366f1'; // Indigo blue
const tintColorDark = '#8b5cf6'; // Purple

export const Colors = {
  light: {
    text: '#1e293b', // Slate 800
    background: '#ffffff', // White
    tint: tintColorLight,
    icon: '#64748b', // Slate 500
    tabIconDefault: '#64748b', // Slate 500
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#f1f5f9', // Slate 100
    background: '#0f172a', // Slate 900
    tint: tintColorDark,
    icon: '#94a3b8', // Slate 400
    tabIconDefault: '#94a3b8', // Slate 400
    tabIconSelected: tintColorDark,
  },
};
