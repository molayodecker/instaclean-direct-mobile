import { Platform } from 'react-native';

/** Matches instaclean-mobile-mithril env names plus direct-mobile names. */
export function readGoogleIosClientId() {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() ||
    process.env.EXPO_PUBLIC_IOS_GOOGLE_CLIENT_ID?.trim() ||
    ''
  );
}

export function readGoogleWebClientId() {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim() ||
    process.env.EXPO_PUBLIC_WEB_CLIENT_ID?.trim() ||
    process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID?.trim() ||
    ''
  );
}

export function readFacebookAppId() {
  return process.env.EXPO_PUBLIC_FACEBOOK_APP_ID?.trim() ?? '';
}

/** Must match an Authorized redirect URI on the Google *Web* OAuth client. */
export function googleOAuthRedirectUri() {
  return 'instacleandirectmobile:/oauthredirect';
}

/** iOS URL scheme derived from the Google iOS client (for native Google Sign-In). */
export function googleIosUrlScheme(iosClientId: string) {
  const prefix = iosClientId.replace(/\.apps\.googleusercontent\.com$/i, '');
  return `com.googleusercontent.apps.${prefix}`;
}

export function isGoogleSignInConfigured() {
  const web = readGoogleWebClientId();
  if (Platform.OS === 'ios') {
    return Boolean(web && readGoogleIosClientId());
  }
  return Boolean(web);
}

export function isFacebookSignInConfigured() {
  return Boolean(readFacebookAppId());
}
