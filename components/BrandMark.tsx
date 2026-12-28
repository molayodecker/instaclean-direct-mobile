import { Image, type ImageProps, StyleSheet } from 'react-native';

const squareLogo = require('../assets/images/brand-mark.png');
const verticalLogo = require('../assets/images/brand-mark-vertical.png');

const VERTICAL_ASPECT = 561 / 1024;

type BrandMarkProps = {
  /** Width for the vertical wordmark; height follows aspect ratio. */
  width?: number;
  /** Legacy square icon size (app icon style). */
  size?: number;
  variant?: 'vertical' | 'square';
} & Omit<ImageProps, 'source'>;

export function BrandMark({
  width = 232,
  size = 120,
  variant = 'vertical',
  style,
  ...rest
}: BrandMarkProps) {
  if (variant === 'square') {
    return (
      <Image
        accessibilityLabel="Instaclean"
        source={squareLogo}
        style={[styles.logo, { width: size, height: size }, style]}
        resizeMode="contain"
        {...rest}
      />
    );
  }

  const height = width * VERTICAL_ASPECT;

  return (
    <Image
      accessibilityLabel="Instaclean"
      source={verticalLogo}
      style={[styles.logo, { width, height }, style]}
      resizeMode="contain"
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    maxWidth: '88%',
  },
});
