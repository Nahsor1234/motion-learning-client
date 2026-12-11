import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
  Switch,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  List,
  Avatar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { useAuthStore } from '../../stores/authStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen: React.FC = () => {
  const { colors, toggleTheme, isDark } = useThemeStore();
  const { user, logout } = useAuthStore();
  const [animValue] = useState(new Animated.Value(0));
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [autoDownload, setAutoDownload] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);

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
    } catch (e) {
      // Error handled
    }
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
        {/* Account Section */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Account</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title={user?.name || 'Student'}
            description={user?.phone ? `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}` : 'Mobile not set'}
            left={() => (
              <Avatar.Icon size={48} icon="account-circle" style={{ backgroundColor: colors.primaryContainer }} iconColor={colors.primary} />
            )}
            right={() => <MaterialCommunityIcons name="pencil" size={24} color={colors.textTertiary} />}
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Edit Profile"
            description="Update your personal information"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="account-edit" size={20} color={colors.primary} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Appearance */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Appearance</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Dark Mode"
            description="Switch between light and dark theme"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.secondary + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name={isDark ? 'weather-night' : 'weather-sunny'} size={20} color={colors.secondary} />
              </Surface>
            )}
            right={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Notifications */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Notifications</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Push Notifications"
            description="Receive test reminders and updates"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.warning + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="bell" size={20} color={colors.warning} />
              </Surface>
            )}
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Email Notifications"
            description="Receive important updates via email"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.secondary + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="email" size={20} color={colors.secondary} />
              </Surface>
            )}
            right={
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Security */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Security</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Biometric Authentication"
            description="Use fingerprint or face ID for quick login"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.success + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="fingerprint" size={20} color={colors.success} />
              </Surface>
            )}
            right={
              <Switch
                value={biometricAuth}
                onValueChange={setBiometricAuth}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Change PIN"
            description="Update your 4-digit PIN"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="lock" size={20} color={colors.primary} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Data & Storage */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>Data & Storage</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Auto-download Content"
            description="Download videos and materials on WiFi"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.tertiary + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="download" size={20} color={colors.tertiary} />
              </Surface>
            )}
            right={
              <Switch
                value={autoDownload}
                onValueChange={setAutoDownload}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Data Saver Mode"
            description="Reduce data usage for videos and images"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.info + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="database" size={20} color={colors.info} />
              </Surface>
            )}
            right={
              <Switch
                value={dataSaver}
                onValueChange={setDataSaver}
                color={colors.primary}
              />
            }
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Clear Cache"
            description="Free up storage space"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.error + '15', alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="broom" size={20} color={colors.error} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* About */}
        <Title style={{ color: colors.text, ...typography.titleMedium, marginBottom: spacing.md, marginLeft: spacing.xs }}>About</Title>
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <List.Item
            title="Version"
            description="1.0.0"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="information" size={20} color={colors.primary} />
              </Surface>
            )}
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Terms of Service"
            description="Read our terms and conditions"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="file-document" size={20} color={colors.primary} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Privacy Policy"
            description="How we handle your data"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="shield" size={20} color={colors.primary} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
          <List.Item
            title="Open Source Licenses"
            description="Third-party libraries used"
            left={() => (
              <Surface style={{ width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name="github" size={20} color={colors.primary} />
              </Surface>
            )}
            right={() => <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />}
            onPress={() => {}}
            style={{ paddingHorizontal: spacing.md }}
          />
        </Card>

        {/* Logout */}
        <Button
          mode="contained"
          onPress={handleLogout}
          style={{ borderRadius: radius.full, backgroundColor: colors.error }}
          contentStyle={{ paddingVertical: spacing.md }}
        >
          <Text style={{ ...typography.labelLarge, color: colors.onError }}>
            <MaterialCommunityIcons name="logout" size={20} color={colors.onError} style={{ marginRight: spacing.sm }} />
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
    </ScrollView>
  );
};

export default SettingsScreen;