// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'chart.bar.fill': 'bar-chart',
  'gearshape.fill': 'settings',
  'person.2.fill': 'people',
  'heart.fill': 'favorite',
  'message.fill': 'message',
  'plus.circle.fill': 'add-circle',
  'camera.fill': 'camera-alt',
  'video.fill': 'videocam',
  'person.badge.plus.fill': 'person-add',
  'brain.head.profile': 'psychology',
  'chart.line.uptrend.xyaxis': 'trending-up',
  'person.circle.fill': 'account-circle',
  'lock.fill': 'lock',
  'shield.fill': 'security',
  'bell.fill': 'notifications',
  'moon.fill': 'dark-mode',
  'photo.fill': 'photo',
  'wifi': 'wifi',
  'globe': 'language',
  'questionmark.circle.fill': 'help',
  'envelope.fill': 'email',
  'star.fill': 'star',
  'arrow.right.square.fill': 'logout',
  'trash.fill': 'delete',
  'key.fill': 'vpn-key',
  'eye.fill': 'visibility',
  'eye.slash.fill': 'visibility-off',
  'link.fill': 'link',
  'checkmark.circle.fill': 'check-circle',
  'link.slash.fill': 'link-off',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
