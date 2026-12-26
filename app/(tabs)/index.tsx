import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader, ScreenHeaderActions } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { Surface } from '@/components/ui/Surface';
import { QueryState } from '@/components/ui/QueryState';
import {
  useAdminBookings,
  useAdminLiveJobs,
  useAdminReportsSummary,
  useAdminServiceRequests,
} from '@/hooks/useMithrilAdmin';
import { formatMinorAmount, isOpenServiceRequestStatus } from '@/lib/mithril';
import { theme } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const bookingsHead = useAdminBookings({ limit: 1, offset: 0 });
  const unassignedHead = useAdminBookings({ needsWorker: true, limit: 1, offset: 0 });
  const live = useAdminLiveJobs();
  const requests = useAdminServiceRequests();
  const reports = useAdminReportsSummary(7);

  const unassigned = unassignedHead.data?.total ?? 0;
  const liveCount = live.data?.jobs.length ?? 0;
  const openRequests = (requests.data?.requests ?? []).filter((r) =>
    isOpenServiceRequestStatus(r.status),
  ).length;
  const summary = reports.data?.summary;

  const loading =
    bookingsHead.isLoading ||
    unassignedHead.isLoading ||
    live.isLoading ||
    requests.isLoading ||
    reports.isLoading;
  const error =
    bookingsHead.error ?? unassignedHead.error ?? live.error ?? requests.error ?? reports.error;

  const refresh = () => {
    bookingsHead.refetch();
    unassignedHead.refetch();
    live.refetch();
    requests.refetch();
    reports.refetch();
  };

  return (
    <Screen>
      <ScreenHeader
        title="Today"
        subtitle="Last 7 days"
        right={<ScreenHeaderActions icon="refresh" onPress={refresh} />}
      />

      <View>
          <Surface style={styles.metricsBlock} padded={false}>
            <View style={styles.metricRow}>
              <Metric
                label="Revenue"
                value={summary ? formatMinorAmount(summary.revenueMinor, summary.currency) : '—'}
              />
              <Metric
                label="Bookings"
                value={String(summary?.bookingsCount ?? bookingsHead.data?.total ?? '—')}
              />
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricRow}>
              <Metric
                label="Unassigned"
                value={String(unassigned)}
                highlight={unassigned > 0}
              />
              <Metric label="Live now" value={String(liveCount)} />
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricRow}>
              <Metric label="Open concierge" value={String(openRequests)} />
              <Metric
                label="Fill rate"
                value={summary ? `${summary.fillRatePercent}%` : '—'}
              />
            </View>
          </Surface>
          <QueryState loading={loading} error={error} />

          <AppText variant="section">Needs attention</AppText>
          <Surface padded={false}>
            <AttentionRow
              title={`${unassigned} bookings need a worker`}
              subtitle="Bookings desk"
              urgent={unassigned > 0}
              onPress={() => router.push('/(tabs)/bookings')}
            />
            <Hairline />
            <AttentionRow
              title={`${openRequests} concierge requests`}
              subtitle="Service requests"
              onPress={() => router.push('/concierge')}
            />
            <Hairline />
            <AttentionRow
              title={`${liveCount} jobs in progress`}
              subtitle="Live map"
              onPress={() => router.push('/live')}
            />
          </Surface>
      </View>
    </Screen>
  );
}

function Metric({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <View style={styles.metric}>
      <AppText
        style={[styles.metricValue, highlight && styles.metricHighlight]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}>
        {value}
      </AppText>
      <AppText variant="caption">{label}</AppText>
    </View>
  );
}

function AttentionRow({
  title,
  subtitle,
  urgent,
  onPress,
}: {
  title: string;
  subtitle: string;
  urgent?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.attentionRow, pressed && styles.pressed]}>
      {urgent ? <View style={styles.urgentDot} /> : <View style={styles.neutralDot} />}
      <View style={styles.attentionText}>
        <AppText variant="subtitle" style={styles.attentionTitle}>
          {title}
        </AppText>
        <AppText variant="caption">{subtitle}</AppText>
      </View>
      <AppIcon name="chevron-forward" size={18} color={theme.colors.textDim} />
    </Pressable>
  );
}

function Hairline() {
  return <View style={styles.hairline} />;
}

const styles = StyleSheet.create({
  metricsBlock: {
    marginBottom: theme.spacing.md,
  },
  metricRow: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  metric: {
    flex: 1,
    gap: 2,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    letterSpacing: -0.3,
  },
  metricHighlight: {
    color: theme.colors.warning,
  },
  metricDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.borderMuted,
    marginHorizontal: theme.spacing.lg,
  },
  attentionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  pressed: {
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  urgentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.warning,
  },
  neutralDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.textDim,
  },
  attentionText: {
    flex: 1,
    gap: 2,
  },
  attentionTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  hairline: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.borderMuted,
    marginLeft: theme.spacing.lg + 8 + theme.spacing.md,
  },
});