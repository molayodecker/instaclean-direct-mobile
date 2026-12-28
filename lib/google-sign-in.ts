import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { Platform } from 'react-native';
import { readGoogleIosClientId, readGoogleWebClientId } from '@/lib/oauth-config';

let configured = false;

export function configureGoogleSignIn(): boolean {
  const webClientId = readGoogleWebClientId();
  const iosClientId = readGoogleIosClientId();
  const canConfigure =
    Boolean(webClientId) && (Platform.OS !== 'ios' || Boolean(iosClientId));

  if (!canConfigure) {
    configured = false;
    return false;
  }

  if (configured) return true;

  GoogleSignin.configure({
    webClientId,
    ...(Platform.OS === 'ios' && iosClientId ? { iosClientId } : {}),
    scopes: ['openid', 'profile', 'email'],
    offlineAccess: false,
  });
  configured = true;
  return true;
}

export async function signInWithGoogleNative(): Promise<string> {
  if (!configureGoogleSignIn()) {
    throw new Error(
      'Google is not configured. Set EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID and EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID.',
    );
  }

  if (Platform.OS === 'android') {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  }

  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response) || !response.data?.idToken) {
    throw new Error('SIGN_IN_CANCELLED');
  }

  return response.data.idToken;
}

export function isGoogleSignInCancelled(error: unknown) {
  if (error instanceof Error && error.message === 'SIGN_IN_CANCELLED') return true;
  return isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED;
}

export function formatGoogleSignInError(error: unknown): string {
  if (isGoogleSignInCancelled(error)) return '';

  if (isErrorWithCode(error) && error.code === statusCodes.IN_PROGRESS) {
    return 'Google sign-in is already in progress.';
  }

  if (isErrorWithCode(error) && error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
    return 'Google Play Services are not available on this device.';
  }

  // DEVELOPER_ERROR (10): iOS bundle ID must match the Google iOS OAuth client.
  const message = error instanceof Error ? error.message : '';
  if (
    message.includes('DEVELOPER_ERROR') ||
    (isErrorWithCode(error) && String(error.code) === '10')
  ) {
    return (
      'Google iOS client mismatch. In Google Cloud, create an iOS OAuth client for bundle ' +
      'com.mdecker84.instaclean-direct-mobile (same project as the Web client), then set ' +
      'EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID to that client ID and rebuild the app.'
    );
  }

  return message || 'Google sign-in did not complete.';
}