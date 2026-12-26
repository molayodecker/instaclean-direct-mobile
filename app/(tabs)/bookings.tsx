import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader, ScreenHeaderActions } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge';
import { QueryState } from '@/components/ui/QueryState';
import {
  ADMIN_BOOKINGS_PAGE_SIZE,
  useAdminBookings,
  useAdminBookingsInfinite,
} from '@/hooks/useMithrilAdmin';
import { formatBookingWhen, formatStatusLabel } from '@/lib/mithril';
import { theme } from '@/constants/theme';

function bookingStatusTone(status: string): BadgeTone {
  const s = status.toLowerCase();
  if (s === 'cancelled' || s === 'canceled') return 'danger';
  if (s === 'completed') return 'success';
  if (s === 'pending' || s === 'confirmed' || s === 'in_progress' || s === 'in progress') return 'info';
  return 'muted';
}

function paymentStatusTone(paymentStatus: string): BadgeTone {
  const s = paymentStatus.toLowerCase();
  if (s === 'paid') return 'success';
  if (s === 'failed' || s === 'refunded') return 'danger';
  if (s === 'pending' || s === 'unpaid') return 'warning';
  return 'muted';
}

function needsWorker(booking: { cleanerName?: string | null; status: string }) {
  if (booking.cleanerName) return false;
  const s = booking.status.toLowerCase();
  return s !== 'cancelled' && s !== 'canceled' && s !== 'completed';
}

export default function BookingsScreen() {
  const router = useRouter();
  const [showUnassignedOnly, setShowUnassignedOnly] = useState(false);

  const allHead = useAdminBookings({ limit: 1, offset: 0 });
  const unassignedHead = useAdminBookings({ needsWorker: true, limit: 1, offset: 0 });
  const listFilters = showUnassignedOnly ? { needsWorker: true as const } : {};

  const {
    data: pages,
    isLoading,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useAdminBookingsInfinite(listFilters);

  const allTotal = allHead.data?.total ?? 0;
  const unassignedTotal = unassignedHead.data?.total ?? 0;
  const listTotal = pages?.pages[0]?.total ?? (showUnassignedOnly ? unassignedTotal : allTotal);

  const bookings = useMemo(
    () => pages?.pages.flatMap((page) => page.bookings) ?? [],
    [pages],
  );

  const refresh = () => {
    void Promise.all([refetch(), allHead.refetch(), unassignedHead.refetch()]);
  };

  const remaining = Math.max(0, listTotal - bookings.length);

  return (
    <Screen>
      <ScreenHeader title="Bookings" right={<ScreenHeaderActions icon="refresh" onPress={refresh} />} />
      <View style={styles.chips}>
        <Chip
          label={`All ${allTotal}`}
          active={!showUnassignedOnly}
          onPress={() => setShowUnassignedOnly(false)}
        />
        <Chip
          label={`Unassigned ${unassignedTotal}`}
          active={showUnassignedOnly}
          onPress={() => setShowUnassignedOnly(true)}
        />
      </View>
      <QueryState
        loading={isLoading || isRefetching}
        error={error}
        empty={bookings.length === 0}
        emptyMessage="No bookings from Mithril."
      />
      {bookings.map((b) => (
        <Pressable key={b.id} style={styles.row} onPress={() => router.push(`/bookings/${b.id}`)}>
          <View style={styles.main}>
            <AppText variant="subtitle">{b.customerName}</AppText>
            <AppText variant="caption">
              {b.serviceName} · {formatBookingWhen(b.scheduledDate, b.scheduledTime)}
            </AppText>
            <AppText variant="caption" style={styles.meta}>
              {b.id.slice(0, 8)}…
              {needsWorker(b) ? ' · No worker' : b.cleanerName ? ` · ${b.cleanerName}` : ''}
            </AppText>
          </View>
          <View style={styles.badges}>
            <StatusBadge label={formatStatusLabel(b.status)} tone={bookingStatusTone(b.status)} />
            <StatusBadge
              label={formatStatusLabel(b.paymentStatus)}
              tone={paymentStatusTone(b.paymentStatus)}
            />
          </View>
        </Pressable>
      ))}
      {hasNextPage ? (
        <Button
          label={
            isFetchingNextPage
              ? 'Loading…'
              : `Load more (${remaining} remaining)`
          }
          variant="outline"
          disabled={isFetchingNextPage}
          onPress={() => fetchNextPage()}
          style={styles.loadMore}
        />
      ) : null}
      {listTotal > ADMIN_BOOKINGS_PAGE_SIZE && !hasNextPage ? (
        <AppText variant="caption" style={styles.endCaption}>
          Showing all {listTotal} bookings
        </AppText>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', marginBottom: theme.spacing.lg, flexWrap: 'wrap' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderMuted,
  },
  main: { flex: 1, minWidth: 0 },
  meta: { marginTop: 4, color: theme.colors.textDim },
  badges: {
    alignItems: 'flex-end',
    gap: 6,
    flexShrink: 0,
  },
  loadMore: { marginTop: theme.spacing.lg },
  endCaption: {
    marginTop: theme.spacing.md,
    textAlign: 'center',
    color: theme.colors.textDim,
  },
});