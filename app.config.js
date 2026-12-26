/** @type {import('expo/config').ExpoConfig} */
const appJson = require('./app.json');

function readGoogleIosClientId() {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() ||
    process.env.EXPO_PUBLIC_IOS_GOOGLE_CLIENT_ID?.trim() ||
    ''
  );
}

function googleIosUrlScheme(iosClientId) {
  const prefix = iosClientId.replace(/\.apps\.googleusercontent\.com$/i, '');
  if (!prefix) return '';
  return `com.googleusercontent.apps.${prefix}`;
}

module.exports = () => {
  const expo = { ...appJson.expo };
  const iosClientId = readGoogleIosClientId();
  const iosUrlScheme = googleIosUrlScheme(iosClientId);

  if (iosClientId) {
    expo.ios = {
      ...expo.ios,
      infoPlist: {
        ...expo.ios?.infoPlist,
        GIDClientID: iosClientId,
      },
    };
  }

  if (iosUrlScheme) {
    expo.plugins = (expo.plugins ?? []).map((plugin) => {
      if (plugin === '@react-native-google-signin/google-signin') {
        return ['@react-native-google-signin/google-signin', { iosUrlScheme }];
      }
      if (Array.isArray(plugin) && plugin[0] === '@react-native-google-signin/google-signin') {
        return ['@react-native-google-signin/google-signin', { ...plugin[1], iosUrlScheme }];
      }
      return plugin;
    });
  }

  return { expo };
};