# Google Sign-In (Instaclean Admin)

The admin app uses **native** Google Sign-In (`@react-native-google-signin/google-signin`), not an in-app browser. That avoids `redirect_uri_mismatch`.

## Required env

```bash
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=…7ar66….apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=…<ios-client-for-this-app>….apps.googleusercontent.com
```

The **Web** client ID is shared with instaclean-mobile-mithril. The **iOS** client must be **for this app’s bundle ID**.

## Google Cloud (one-time)

1. Open [Google Cloud Console](https://console.cloud.google.com/) → **APIs & Services** → **Credentials** (same project as the Web client).
2. **Create credentials** → **OAuth client ID** → **iOS**.
3. **Bundle ID:** `com.mdecker84.instaclean-direct-mobile`
4. Copy the new **iOS client ID** into `.env` as `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`.
5. Rebuild native iOS (not just Metro):

```bash
npx expo prebuild --platform ios
pnpm ios -- --port 8082
```

`app.config.js` wires `GIDClientID` and the Google URL scheme from `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`.

## Do not reuse the consumer iOS client

The mithril consumer app uses bundle `com.tryinstaclean`. Its iOS OAuth client only works for that bundle. Using it on the admin app causes **DEVELOPER_ERROR** / sign-in failure.

## Mithril

`POST /auth/oauth/google` must accept the Web client ID as the ID token `aud` (same as the consumer app). The shared Web client ID already works with staging Mithril if consumer Google sign-in works.