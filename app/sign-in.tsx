import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppIcon } from '@/components/ui/AppIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandMark } from '@/components/BrandMark';
import { SocialSignInButtons } from '@/components/SocialSignInButtons';
import { Button } from '@/components/ui/Button';
import { ContentColumn } from '@/components/ui/ContentColumn';
import { AppText } from '@/components/ui/Typography';
import { useAuth } from '@/context/AuthContext';
import { fetchAuthMethods } from '@/lib/mithril';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { layout } from '@/constants/layout';
import { theme } from '@/constants/theme';

export default function SignInScreen() {
  const { formMaxWidth, isTablet, isLargeTablet } = useResponsiveLayout();
  const signInColumnMaxWidth = isLargeTablet
    ? layout.formMaxWidthLargeTablet
    : isTablet
      ? layout.formMaxWidthTablet
      : formMaxWidth;
  const { signInWithEmail, signInWithOAuth, requestOtp, verifyOtp } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [methods, setMethods] = useState({
    email_password: true,
    phone: false,
    google: false,
    facebook: false,
  });

  useEffect(() => {
    fetchAuthMethods()
      .then((response) => {
        const next = {
          email_password: response.methods?.email_password ?? true,
          phone: response.methods?.phone ?? false,
          google: response.methods?.google ?? false,
          facebook: response.methods?.facebook ?? false,
        };
        setMethods(next);
        if (!next.email_password && next.phone) {
          setTab('phone');
        }
      })
      .catch(() => {});
  }, []);

  const showAppleSocial = Platform.OS === 'ios';
  const hasSocial = methods.google || methods.facebook || showAppleSocial;
  const hasCredentialForm = methods.email_password || methods.phone;
  const showSocialDivider = hasSocial && hasCredentialForm;

  const showTabs = methods.email_password && methods.phone;

  const sheetTitle = useMemo(() => {
    if (showTabs) return 'Sign in';
    if (methods.phone) return 'Phone sign-in';
    return 'Email sign-in';
  }, [methods.phone, showTabs]);

  const finishOAuth = useCallback(
    async (provider: 'google' | 'facebook' | 'apple', token: string) => {
      setError(null);
      setLoading(true);
      try {
        await signInWithOAuth(provider, token);
        router.replace('/(tabs)');
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Sign in failed.');
      } finally {
        setLoading(false);
      }
    },
    [router, signInWithOAuth],
  );

  const handleEmailSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithEmail(email, password);
      router.replace('/(tabs)');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    setError(null);
    setLoading(true);
    try {
      await requestOtp(phone.trim());
      setOtpSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not send code.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError(null);
    setLoading(true);
    try {
      await verifyOtp(phone.trim(), otp.trim());
      router.replace('/(tabs)');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} testID="admin-sign-in-screen">
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.scroll, isTablet && styles.scrollTablet]}>
          <ContentColumn maxWidth={signInColumnMaxWidth} style={styles.column}>
            <View style={[styles.hero, isTablet && styles.heroTablet]}>
              <BrandMark variant="square" size={isTablet ? 100 : 88} />
              <Text style={[styles.title, isTablet && styles.titleTablet]} accessibilityRole="header">
                Operations
              </Text>
              <AppText variant="caption" style={[styles.sub, isTablet && styles.subTablet]}>
                Team sign-in for bookings, workers, and billing desks.
              </AppText>
            </View>

            <View style={[styles.sheet, isTablet && styles.sheetTablet]}>
              {error ? (
                <View style={styles.errorBanner}>
                  <AppIcon name="alert" size={18} color={theme.colors.danger} />
                  <AppText variant="caption" style={styles.errorBannerText}>
                    {error}
                  </AppText>
                </View>
              ) : null}

              {hasSocial ? (
                <View style={styles.block}>
                  <AppText variant="section" style={styles.blockLabel}>
                    Quick sign-in
                  </AppText>
                  <SocialSignInButtons
                    layout="compact"
                    googleEnabled={methods.google}
                    facebookEnabled={methods.facebook}
                    appleEnabled
                    busy={loading}
                    onGoogle={(token) => void finishOAuth('google', token)}
                    onFacebook={(token) => void finishOAuth('facebook', token)}
                    onApple={(token) => void finishOAuth('apple', token)}
                    onError={setError}
                  />
                </View>
              ) : null}

              {showSocialDivider ? (
                <View style={styles.dividerRow}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>or</Text>
                  <View style={styles.dividerLine} />
                </View>
              ) : null}

              {hasCredentialForm ? (
                <View style={styles.block}>
                  {!showTabs ? (
                    <AppText variant="section" style={styles.blockLabel}>
                      {sheetTitle}
                    </AppText>
                  ) : null}

                  {showTabs ? (
                    <View style={styles.segment}>
                      <Pressable
                        onPress={() => setTab('email')}
                        style={[styles.segmentItem, tab === 'email' && styles.segmentItemActive]}>
                        <Text style={[styles.segmentText, tab === 'email' && styles.segmentTextActive]}>
                          Email
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => setTab('phone')}
                        style={[styles.segmentItem, tab === 'phone' && styles.segmentItemActive]}>
                        <Text style={[styles.segmentText, tab === 'phone' && styles.segmentTextActive]}>
                          Phone
                        </Text>
                      </Pressable>
                    </View>
                  ) : null}

                  {tab === 'email' && methods.email_password ? (
                    <View style={styles.fields}>
                      <Field label="Email">
                        <TextInput
                          style={[styles.input, isTablet && styles.inputTablet]}
                          value={email}
                          onChangeText={setEmail}
                          autoCapitalize="none"
                          keyboardType="email-address"
                          placeholder="you@tryinstaclean.com"
                          placeholderTextColor={theme.colors.textDim}
                        />
                      </Field>
                      <Field label="Password">
                        <View style={styles.passwordRow}>
                          <TextInput
                            style={[styles.input, isTablet && styles.inputTablet, styles.passwordInput]}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                            placeholderTextColor={theme.colors.textDim}
                          />
                          <Pressable
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eye}
                            hitSlop={8}>
                            <AppIcon
                              name={showPassword ? 'eye-off' : 'eye'}
                              size={20}
                              color={theme.colors.textMuted}
                            />
                          </Pressable>
                        </View>
                      </Field>
                      <Button
                        label={loading ? 'Signing in…' : 'Continue with email'}
                        onPress={handleEmailSignIn}
                        disabled={loading}
                        style={styles.submit}
                      />
                    </View>
                  ) : methods.phone ? (
                    <View style={styles.fields}>
                      <Field label="Phone">
                        <TextInput
                          style={[styles.input, isTablet && styles.inputTablet]}
                          value={phone}
                          onChangeText={setPhone}
                          placeholder="+233…"
                          placeholderTextColor={theme.colors.textDim}
                          keyboardType="phone-pad"
                        />
                      </Field>
                      {otpSent ? (
                        <Field label="Verification code">
                          <TextInput
                            style={[styles.input, isTablet && styles.inputTablet]}
                            value={otp}
                            onChangeText={setOtp}
                            keyboardType="number-pad"
                            placeholder="6-digit code"
                            placeholderTextColor={theme.colors.textDim}
                          />
                        </Field>
                      ) : null}
                      <Button
                        label={loading ? 'Please wait…' : otpSent ? 'Verify & sign in' : 'Send code'}
                        onPress={otpSent ? handleVerifyOtp : handleSendOtp}
                        disabled={loading}
                        style={styles.submit}
                      />
                    </View>
                  ) : null}
                </View>
              ) : null}
            </View>
          </ContentColumn>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.field}>
      <AppText variant="label" style={styles.fieldLabel}>
        {label}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  scrollTablet: {
    justifyContent: 'center',
    minHeight: '100%',
    paddingHorizontal: theme.spacing.xl,
  },
  column: {
    width: '100%',
    alignSelf: 'center',
  },
  hero: {
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  heroTablet: {
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  sheetTablet: {
    padding: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  title: {
    marginTop: theme.spacing.md,
    color: theme.colors.text,
    fontSize: 26,
    fontWeight: '600',
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  titleTablet: {
    fontSize: 30,
  },
  sub: {
    marginTop: theme.spacing.sm,
    textAlign: 'center',
    lineHeight: 21,
    maxWidth: 280,
    color: theme.colors.textMuted,
  },
  subTablet: {
    maxWidth: 400,
    fontSize: 15,
    lineHeight: 22,
  },
  sheet: {
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.card,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  block: {
    gap: theme.spacing.md,
  },
  blockLabel: {
    marginTop: 0,
    marginBottom: 0,
    color: theme.colors.textDim,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.borderMuted,
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textDim,
    textTransform: 'lowercase',
  },
  segment: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.chipInactive,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: theme.radius.pill,
  },
  segmentItemActive: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.borderMuted,
  },
  segmentText: {
    color: theme.colors.textMuted,
    fontWeight: '600',
    fontSize: 14,
  },
  segmentTextActive: {
    color: theme.colors.text,
  },
  fields: {
    gap: theme.spacing.sm,
  },
  field: {
    gap: 0,
  },
  fieldLabel: {
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.inputBg,
    borderWidth: 1,
    borderColor: theme.colors.borderMuted,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 14,
    color: theme.colors.text,
    fontSize: 16,
  },
  inputTablet: {
    paddingVertical: 16,
    fontSize: 17,
  },
  passwordRow: { position: 'relative' },
  passwordInput: { paddingRight: 48 },
  eye: { position: 'absolute', right: 14, top: 14 },
  submit: {
    marginTop: theme.spacing.sm,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.35)',
    backgroundColor: 'rgba(248, 113, 113, 0.08)',
  },
  errorBannerText: {
    flex: 1,
    color: theme.colors.danger,
  },
});
