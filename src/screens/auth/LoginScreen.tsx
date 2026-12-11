import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Button,
  TextInput as PaperTextInput,
  Card,
  Title,
  Subtitle,
  Paragraph,
  Surface,
  Divider,
} from 'react-native-paper';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion } from '../../theme';

interface LoginScreenNavigationProp {
  navigate: (screen: 'OTPVerification', params: { phone: string }) => void;
}

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login, error, clearError } = useAuthStore();
  const { colors } = useThemeStore();
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [animValue] = useState(new Animated.Value(0));

  const handleLogin = async () => {
    if (!phone.trim()) {
      clearError();
      return;
    }
    if (phone.length !== 10) {
      clearError();
      return;
    }

    setIsLoading(true);
    try {
      await login(phone);
      navigation.navigate('OTPVerification', { phone });
    } catch (e) {
      // Error handled in store
    } finally {
      setIsLoading(false);
    }
  };

  const formattedPhone = phone.replace(/(\d{0,5})(\d{0,5})/, '$1 $2').trim();

  React.useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: spacing.lg,
        paddingTop: spacing.xxl,
        backgroundColor: colors.background,
      }}
    >
      <Animated.View
        style={{
          opacity: animValue,
          transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
        }}
      >
        {/* Logo/Brand */}
        <View style={{ alignItems: 'center', marginBottom: spacing.xxxl }}>
          <Surface
            style={{
              width: 80,
              height: 80,
              borderRadius: radius.xl,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.primaryContainer,
              ...elevation.level2,
            }}
          >
            <Text style={{ fontSize: 36, fontWeight: '700', color: colors.primary }}>M</Text>
          </Surface>
          <Title style={{ marginTop: spacing.lg, color: colors.text, ...typography.headlineLarge }}>Motion Learning</Title>
          <Subtitle style={{ marginTop: spacing.xs, color: colors.textSecondary }}>
            JEE & NEET Preparation
          </Subtitle>
        </View>

        {/* Login Card */}
        <Card style={{ padding: spacing.xl, ...elevation.level1 }}>
          <Title style={{ marginBottom: spacing.xs, color: colors.text, ...typography.headlineMedium }}>Welcome Back</Title>
          <Paragraph style={{ marginBottom: spacing.xl, color: colors.textSecondary }}>
            Enter your registered mobile number to continue
          </Paragraph>

          {error && (
            <View
              style={{
                backgroundColor: colors.errorContainer,
                padding: spacing.md,
                borderRadius: radius.md,
                marginBottom: spacing.lg,
                flexDirection: 'row',
                alignItems: 'center',
                gap: spacing.sm,
              }}
            >
              <Text style={{ color: colors.error, ...typography.bodyMedium }}>{error}</Text>
            </View>
          )}

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{ ...typography.labelMedium, color: colors.text, marginBottom: spacing.xs }}>
              Mobile Number
            </Text>
            <PaperTextInput
              mode="outlined"
              value={formattedPhone}
              onChangeText={(text) => {
                const digits = text.replace(/\D/g, '').slice(0, 10);
                setPhone(digits);
              }}
              keyboardType="phone-pad"
              placeholder="Enter 10-digit mobile number"
              style={{ minHeight: touchTarget.comfortableHeight }}
              textContentType="telephoneNumber"
              autoCompleteType="tel"
              label=""
              outlineColor={colors.outline}
              activeOutlineColor={colors.primary}
              error={phone.length > 0 && phone.length !== 10}
            />
          </View>

          <Button
            mode="contained"
            onPress={handleLogin}
            disabled={isLoading || phone.length !== 10}
            loading={isLoading}
            style={{
              minHeight: touchTarget.comfortableHeight,
              borderRadius: radius.full,
              marginTop: spacing.md,
            }}
            buttonStyle={{ backgroundColor: colors.primary }}
            contentStyle={{ paddingVertical: spacing.md }}
          >
            <Text style={{ ...typography.labelLarge, color: colors.onPrimary }}>Continue</Text>
          </Button>

          <View style={{ marginTop: spacing.xl, paddingTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.outlineVariant }}>
            <Paragraph style={{ textAlign: 'center', color: colors.textSecondary }}>
              By continuing, you agree to our{' '}
              <Text style={{ color: colors.primary }}>Terms of Service</Text>{' '}
              and{' '}
              <Text style={{ color: colors.primary }}>Privacy Policy</Text>
            </Paragraph>
          </View>
        </Card>

        {/* Features */}
        <View style={{ marginTop: spacing.xxxl, gap: spacing.md }}>
          <FeatureRow
            icon="shield-check"
            title="Secure Login"
            description="OTP & PIN based authentication"
            colors={colors}
          />
          <FeatureRow
            icon="timer-outline"
            title="Timed Tests"
            description="Real exam simulation with analytics"
            colors={colors}
          />
          <FeatureRow
            icon="chart-line"
            title="Performance Insights"
            description="Detailed analysis & weak area detection"
            colors={colors}
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
};

interface FeatureRowProps {
  icon: string;
  title: string;
  description: string;
  colors: typeof import('../../theme/colors').lightColors;
}

const FeatureRow: React.FC<FeatureRowProps> = ({ icon, title, description, colors }) => (
  <Surface style={{ padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surfaceContainer, flexDirection: 'row', gap: spacing.md, ...elevation.level1 }}>
    <View
      style={{
        width: 40,
        height: 40,
        borderRadius: radius.md,
        backgroundColor: colors.primaryContainer,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Icon placeholder - would use MaterialCommunityIcons in real app */}
      <Text style={{ fontSize: 20, color: colors.primary }}>{icon}</Text>
    </View>
    <View style={{ flex: 1 }}>
      <Text style={{ ...typography.titleMedium, color: colors.text }}>{title}</Text>
      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{description}</Text>
    </View>
  </Surface>
);

export default LoginScreen;