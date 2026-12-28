import { AppIcon } from '@/components/ui/AppIcon';
import { AuthProviderMark, type AuthProviderId } from '@/components/AuthProviderMarks';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Facebook from 'expo-auth-session/providers/facebook';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useRef } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import {
  formatGoogleSignInError,
  isGoogleSignInCancelled,
  signInWithGoogleNative,
} from '@/lib/google-sign-in';
import {
  isFacebookSignInConfigured,
  isGoogleSignInConfigured,
  readFacebookAppId,
} from '@/lib/oauth-config';

WebBrowser.maybeCompleteAuthSession();

type Props = {
  googleEnabled: boolean;
  facebookEnabled: boolean;
  appleEnabled: boolean;
  busy: boolean;
  layout?: 'compact' | 'list';
  onGoogle: (idToken: string) => void;
  onFacebook: (accessToken: string) => void;
  onApple: (idToken: string) => void;
  onError: (message: string) => void;
};

export function SocialSignInButtons({
  googleEnabled,
  facebookEnabled,
  appleEnabled,
  busy,
  layout = 'compact',
  onGoogle,
  onFacebook,
  onApple,
  onError,
}: Props) {
  const showGoogle = googleEnabled;
  const showFacebook = facebookEnabled;
  const showApple = appleEnabled && Platform.OS === 'ios';
  const googleConfigured = isGoogleSignInConfigured();
  const facebookConfigured = isFacebookSignInConfigured();

  if (!showGoogle && !showFacebook && !showApple) {
    return null;
  }

  const compact = layout === 'compact';

  return (
    <View style={[styles.wrap, compact && styles.wrapCompact]}>
      {showGoogle && googleConfigured ? (
        <GoogleSignInButton compact={compact} busy={busy} onGoogle={onGoogle} onError={onError} />
      ) : showGoogle ? (
        <SocialButton
          compact={compact}
          label="Google"
          provider="google"
          disabled={busy}
          onPress={() =>
            onError(
              'Set EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID and EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID in .env, then rebuild the app.',
            )
          }
        />
      ) : null}

      {showApple ? (
        <AppleSignInButton compact={compact} busy={busy} onApple={onApple} onError={onError} />
      ) : null}

      {showFacebook && facebookConfigured ? (
        <FacebookSignInButton compact={compact} busy={busy} onFacebook={onFacebook} onError={onError} />
      ) : showFacebook ? (
        <SocialButton
          compact={compact}
          label="Facebook"
          provider="facebook"
          disabled={busy}
          onPress={() => onError('Set EXPO_PUBLIC_FACEBOOK_APP_ID in .env, then restart Expo with -c.')}
        />
      ) : null}
    </View>
  );
}

function GoogleSignInButton({
  compact,
  busy,
  onGoogle,
  onError,
}: {
  compact: boolean;
  busy: boolean;
  onGoogle: (idToken: string) => void;
  onError: (message: string) => void;
}) {
  return (
    <SocialButton
      compact={compact}
      label="Google"
      provider="google"
      disabled={busy}
      onPress={() => {
        void (async () => {
          try {
            const idToken = await signInWithGoogleNative();
            onGoogle(idToken);
          } catch (error) {
            if (isGoogleSignInCancelled(error)) return;
            const message = formatGoogleSignInError(error);
            if (message) onError(message);
          }
        })();
      }}
    />
  );
}

function FacebookSignInButton({
  compact,
  busy,
  onFacebook,
  onError,
}: {
  compact: boolean;
  busy: boolean;
  onFacebook: (accessToken: string) => void;
  onError: (message: string) => void;
}) {
  const clientId = readFacebookAppId();

  const [facebookRequest, facebookResponse, promptFacebook] = Facebook.useAuthRequest({
    clientId,
  });

  const consumedResponse = useRef<typeof facebookResponse>(null);

  useEffect(() => {
    if (facebookResponse?.type !== 'success' || consumedResponse.current === facebookResponse) return;
    // Loading and error updates can change the callbacks during the exchange.
    consumedResponse.current = facebookResponse;
    const accessToken = facebookResponse.authentication?.accessToken;
    if (accessToken) {
      onFacebook(accessToken);
      return;
    }
    onError('Facebook did not return a sign-in token.');
  }, [facebookResponse, onFacebook, onError]);

  return (
    <SocialButton
      compact={compact}
      label="Facebook"
      provider="facebook"
      disabled={busy || !facebookRequest}
      onPress={() => {
        promptFacebook().catch(() => onError('Facebook sign-in was cancelled.'));
      }}
    />
  );
}

function AppleSignInButton({
  compact,
  busy,
  onApple,
  onError,
}: {
  compact: boolean;
  busy: boolean;
  onApple: (idToken: string) => void;
  onError: (message: string) => void;
}) {
  return (
    <SocialButton
      compact={compact}
      label="Apple"
      provider="apple"
      disabled={busy}
      onPress={async () => {
        if (busy) return;
        try {
          const available = await AppleAuthentication.isAvailableAsync();
          if (!available) {
            onError('Apple Sign In is not available on this device.');
            return;
          }
          const credential = await AppleAuthentication.signInAsync({
            requestedScopes: [
              AppleAuthentication.AppleAuthenticationScope.EMAIL,
              AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
            ],
          });
          if (!credential.identityToken) {
            onError('Apple did not return a sign-in token.');
            return;
          }
          onApple(credential.identityToken);
        } catch (error) {
          if (error instanceof Error && error.message.includes('ERR_REQUEST_CANCELED')) {
            return;
          }
          onError('Apple sign-in did not complete.');
        }
      }}
    />
  );
}

function SocialButton({
  compact,
  label,
  provider,
  onPress,
  disabled,
}: {
  compact: boolean;
  label: string;
  provider: AuthProviderId;
  onPress: () => void;
  disabled?: boolean;
}) {
  const markSize = compact ? 24 : 20;

  if (compact) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Sign in with ${label}`}
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.compactBtn,
          disabled && styles.socialBtnDisabled,
          pressed && !disabled && styles.compactBtnPressed,
        ]}>
        <AuthProviderMark provider={provider} size={markSize} />
        <Text style={styles.compactLabel}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Sign in with ${label}`}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.socialBtn,
        disabled && styles.socialBtnDisabled,
        pressed && !disabled && { opacity: 0.9 },
      ]}>
      <View style={styles.iconWrap}>
        <AuthProviderMark provider={provider} size={markSize} />
      </View>
      <Text style={styles.socialLabel}>{label}</Text>
      <AppIcon name="chevron-forward" size={16} color={theme.colors.textDim} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: theme.spacing.sm,
  },
  wrapCompact: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  compactBtn: {
    flex: 1,
    minHeight: 76,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderMuted,
    backgroundColor: theme.colors.card,
  },
  compactBtnPressed: {
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.backgroundElevated,
  },
  compactLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textMuted,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.borderMuted,
    backgroundColor: theme.colors.card,
  },
  socialBtnDisabled: {
    opacity: 0.45,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialLabel: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
