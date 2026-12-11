import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  Avatar,
  List,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface ProfileHomeScreenNavigationProp {
  navigate: (screen: 'MySchedule' | 'MyNotes' | 'Doubts' | 'Referral' | 'Settings' | 'Handbook') => void;
}

const ProfileHomeScreen: React.FC = () => {
  const navigation = useNavigation<ProfileHomeScreenNavigationProp>();
  const { user, logout } = useAuthStore();
  const { colors, toggleTheme, isDark } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setSnackbarMessage('Logged out successfully');
      setSnackbarVisible(true);
    } catch (e) {
      setSnackbarMessage('Failed to logout');
      setSnackbarVisible(true);
    }
  };

  const menuItems = [
    { id: 'schedule', icon: 'calendar-clock', title: 'My Schedule', subtitle: 'Upcoming classes & tests', screen: 'MySchedule' },
    { id: 'notes', icon: 'note-text', title: 'My Notes', subtitle: 'Saved notes & bookmarks', screen: 'MyNotes' },
    { id: 'doubts', icon: 'help-circle', title: 'Doubts', subtitle: 'Asked & resolved doubts', screen: 'Doubts' },
    { id: 'referral', icon: 'gift', title: 'Refer & Earn', subtitle: 'Invite friends, earn rewards', screen: 'Referral' },
    { id: 'handbook', icon: 'book-open', title: 'Handbooks', subtitle: 'Study materials & PDFs', screen: 'Handbook' },
    { id: 'settings', icon: 'cog', title: 'Settings', subtitle: 'App preferences & account', screen: 'Settings' },
  ];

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
        {/* Profile Header */}
        <Surface
          style={{
            padding: spacing.xl,
            borderRadius: radius.xl,
            backgroundColor: colors.surface,
            marginBottom: spacing.lg,
            ...elevation.level2,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
            <Avatar.Icon
              size={72}
              icon="account-circle"
              style={{ backgroundColor: colors.primaryContainer }}
              iconColor={colors.primary}
            />
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Text style={{ ...typography.headlineMedium, color: colors.text, fontWeight: '700' }}>
                {user?.name || 'Student'}
              </Text>
              <Text style={{ ...typography.bodyMedium, color: colors.textSecondary }}>
                {user?.phone ? `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}` : 'Mobile not set'}
              </Text>
              <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm }}>
                <StatBadge icon="trophy" value="24" label="Tests" colors={colors} />
                <StatBadge icon="chart-line" value="72%" label="Avg Score" colors={colors} />
                <StatBadge icon="fire" value="12" label="Streak" colors={colors} />
              </View>
            </View>
          </View>
        </Surface>

        {/* Quick Stats Cards */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <QuickStatCard
            icon="star"
            title="Coins"
            value="1,250"
            color={colors.warning}
            onPress={() => navigation.navigate('Referral')}
            colors={colors}
          />
          <QuickStatCard
            icon="shield-check"
            title="Active Packs"
            value="3"
            color={colors.success}
            onPress={() => navigation.navigate('Settings')}
            colors={colors}
          />
          <QuickStatCard
            icon="book-open"
            title="Handbooks"
            value="5"
            color={colors.secondary}
            onPress={() => navigation.navigate('Handbook')}
            colors={colors}
          />
        </View>

        {/* Menu Items */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Account</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          {menuItems.map((item) => (
            <List.Item
              key={item.id}
              title={item.title}
              description={item.subtitle}
              left={() => (
                <Surface
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: radius.full,
                    backgroundColor: colors.primaryContainer,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MaterialCommunityIcons name={item.icon} size={20} color={colors.primary} />
                </Surface>
              )}
              right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
              onPress={() => navigation.navigate(item.screen as any)}
              style={{ paddingHorizontal: spacing.md }}
            />
          ))}
        </Card>

        {/* Theme Toggle */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Dark Mode"
            description="Toggle dark/light theme"
            left={() => (
              <Surface
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: radius.full,
                  backgroundColor: colors.secondary + '15',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MaterialCommunityIcons name={isDark ? 'weather-night' : 'weather-sunny'} size={20} color={colors.secondary} />
              </Surface>
            )}
            right={() => (
              <Switch value={isDark} onValueChange={toggleTheme} color={colors.primary} />
            )}
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Logout */}
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={{ borderRadius: radius.full, borderColor: colors.error }}
          contentStyle={{ paddingVertical: spacing.md }}
        >
          <Text style={{ ...typography.labelLarge, color: colors.error }}>
            <MaterialCommunityIcons name="logout" size={20} color={colors.error} style={{ marginRight: spacing.sm }} />
            Logout
          </Text>
        </Button>

        {/* App Info */}
        <View style={{ alignItems: 'center', marginTop: spacing.xxxl, paddingTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.outlineVariant }}>
          <Text style={{ ...typography.bodySmall, color: colors.textTertiary }}>Motion Learning Client v1.0.0</Text>
          <Text style={{ ...typography.bodySmall, color: colors.textTertiary, marginTop: spacing.xs }}>
            Built with React Native & Material 3 Expressive
          </Text>
        </View>
      </Animated.View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: colors.surfaceContainerHigh }}
      >
        {snackbarMessage}
      </Snackbar>
    </ScrollView>
  );
};

const StatBadge: React.FC<{ icon: string; value: string; label: string; colors: any }> = ({
  icon,
  value,
  label,
  colors,
}) => (
  <View style={{ alignItems: 'center', gap: spacing.xs }}>
    <MaterialCommunityIcons name={icon} size={16} color={colors.primary} />
    <Text style={{ ...typography.labelSmall, color: colors.text, fontWeight: '700' }}>{value}</Text>
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{label}</Text>
  </View>
);

const QuickStatCard: React.FC<{
  icon: string;
  title: string;
  value: string;
  color: string;
  onPress: () => void;
  colors: any;
}> = ({ icon, title, value, color, onPress, colors }) => (
  <TouchableOpacity onPress={onPress} style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, alignItems: 'center', gap: spacing.xs, ...elevation.level1 }}>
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

const Switch: React.FC<{ value: boolean; onValueChange: (value: boolean) => void; color: string }> = ({
  value,
  onValueChange,
  color,
}) => (
  <TouchableOpacity onPress={() => onValueChange(!value)} style={{ padding: spacing.xs }}>
    <View
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        backgroundColor: value ? color : '#858580',
        justifyContent: 'center',
        paddingHorizontal: 2,
      }}
    >
      <Animated.View
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: '#FFFFFF',
          transform: [{ translateX: value ? 20 : 0 }],
        }}
      />
    </View>
  </TouchableOpacity>
);


export default ProfileHomeScreen;