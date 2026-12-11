import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

const ReferralScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [copied, setCopied] = useState(false);

  const referralData = {
    code: 'MOTION123',
    totalReferrals: 12,
    successfulReferrals: 8,
    earnings: 2450,
    referralLink: 'https://motion.ac.in/ref/MOTION123',
  };

  const rewards = [
    { milestone: 1, reward: '₹100 Cash', claimed: true },
    { milestone: 3, reward: '₹300 Cash', claimed: true },
    { milestone: 5, reward: 'Free Mock Test', claimed: true },
    { milestone: 10, reward: '₹1000 Cash', claimed: false },
    { milestone: 20, reward: 'Premium Pack 1 Month', claimed: false },
  ];

  const recentActivity = [
    { name: 'Rahul S.', date: '2026-12-08', amount: 100, status: 'credited' },
    { name: 'Priya M.', date: '2026-12-05', amount: 100, status: 'credited' },
    { name: 'Amit K.', date: '2026-12-01', amount: 100, status: 'pending' },
  ];

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <ScrollView
      contentContainerStyle={{
        padding: spacing.md,
        paddingBottom: spacing.xxxl,
        backgroundColor: colors.background,
      }}
    >
      <Animated.View
        style={{
          opacity: animValue,
          transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        }}
      >
        {/* Referral Code Card */}
        <Surface
          style={{
            padding: spacing.xl,
            borderRadius: radius.xl,
            backgroundColor: colors.primary,
            marginBottom: spacing.lg,
            ...elevation.level2,
          }}
        >
          <View style={{ alignItems: 'center', gap: spacing.md }}>
            <MaterialCommunityIcons name="gift" size={48} color={colors.onPrimary} />
            <Title style={{ color: colors.onPrimary, ...typography.headlineMedium }}>Your Referral Code</Title>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.onPrimary + '20', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.full }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: colors.onPrimary, letterSpacing: 2 }}>{referralData.code}</Text>
              <Button
                mode="text"
                onPress={handleCopyCode}
                style={{ padding: 0 }}
                contentStyle={{ padding: 0 }}
              >
                <Text style={{ ...typography.labelMedium, color: colors.onPrimary }}>
                  {copied ? '✓ Copied!' : 'Copy'}
                </Text>
              </Button>
            </View>
            <Paragraph style={{ color: colors.onPrimary + 'CC', textAlign: 'center' }}>
              Share this code with friends. You both earn rewards!
            </Paragraph>
          </View>
        </Surface>

        {/* Stats */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <StatCard title="Total Referrals" value={referralData.totalReferrals.toString()} icon="account-multiple" color={colors.primary} colors={colors} />
          <StatCard title="Successful" value={referralData.successfulReferrals.toString()} icon="check-circle" color={colors.success} colors={colors} />
          <StatCard title="Earnings" value={`₹${referralData.earnings.toLocaleString()}`} icon="currency-inr" color={colors.warning} colors={colors} />
        </View>

        {/* Referral Link */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Share Link</Text>
            </View>
            <Surface style={{ padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surfaceContainer }}>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary, fontFamily: 'monospace' }}>
                {referralData.referralLink}
              </Text>
            </Surface>
            <Button
              mode="outlined"
              onPress={handleCopyLink}
              style={{ alignSelf: 'flex-start' }}
              buttonStyle={{ backgroundColor: 'transparent' }}
            >
              <Text style={{ ...typography.labelMedium, color: colors.primary }}>
                {copied ? 'Link Copied!' : 'Copy Link'}
              </Text>
            </Button>
          </View>
        </Card>

        {/* Rewards */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Referral Rewards</Text>
            {rewards.map((reward, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                  <Surface
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: radius.full,
                      backgroundColor: reward.claimed ? colors.success + '15' : colors.outlineVariant,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...typography.labelSmall, color: reward.claimed ? colors.success : colors.textTertiary, fontWeight: '700' }}>
                      {i + 1}
                    </Text>
                  </Surface>
                  <View>
                    <Text style={{ ...typography.bodyMedium, color: colors.text }}>Refer {reward.milestone} friend{reward.milestone > 1 ? 's' : ''}</Text>
                    <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{reward.reward}</Text>
                  </View>
                </View>
                <Chip
                  mode="assist"
                  style={{
                    backgroundColor: reward.claimed ? colors.success + '15' : colors.outlineVariant,
                    height: 24,
                  }}
                  textStyle={{ color: reward.claimed ? colors.success : colors.textTertiary }}
                >
                  {reward.claimed ? 'Claimed' : 'Locked'}
                </Chip>
              </View>
            ))}
          </View>
        </Card>

        {/* Recent Activity */}
        <Card style={{ ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Recent Activity</Text>
            {recentActivity.map((activity, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                  <Avatar.Text size={40} label={activity.name[0]} style={{ backgroundColor: colors.primaryContainer }} />
                  <View>
                    <Text style={{ ...typography.bodyMedium, color: colors.text }}>{activity.name}</Text>
                    <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{formatDate(activity.date)}</Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end', gap: spacing.xs }}>
                  <Text style={{ ...typography.titleMedium, color: colors.success, fontWeight: '700' }}>+₹{activity.amount}</Text>
                  <Chip
                    mode="assist"
                    style={{
                      backgroundColor: activity.status === 'credited' ? colors.success + '15' : colors.warning + '15',
                      height: 20,
                    }}
                    textStyle={{
                      color: activity.status === 'credited' ? colors.success : colors.warning,
                      fontSize: 10,
                    }}
                  >
                    {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                  </Chip>
                </View>
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>
    </ScrollView>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: string; color: string; colors: any }> = ({
  title,
  value,
  icon,
  color,
  colors,
}) => (
  <TouchableOpacity style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, alignItems: 'center', gap: spacing.xs, ...elevation.level1 }}>
    <Surface
      style={{
        width: 40,
        height: 40,
        borderRadius: radius.full,
        backgroundColor: color + '15',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xs,
      }}
    >
      <MaterialCommunityIcons name={icon} size={20} color={color} />
    </Surface>
    <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '700' }}>{value}</Text>
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{title}</Text>
  </TouchableOpacity>
);

export default ReferralScreen;