import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Easing,
  Keyboard,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Button,
  TextInput as PaperTextInput,
  Card,
  Title,
  Subtitle,
  Paragraph,
  Surface,
  Snackbar,
} from 'react-native-paper';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface OTPVerificationScreenRoute {
  params: { phone: string };
}

interface OTPVerificationScreenNavigationProp {
  navigate: (screen: 'MainTabs') => void;
  goBack: () => void;
}

const OTPVerificationScreen: React.FC = () => {
  const navigation = useNavigation<OTPVerificationScreenNavigationProp>();
  const route = useRoute<OTPVerificationScreenRoute>();
  const { verifyOtp, error, clearError } = useAuthStore();
  const { colors } = useThemeStore();
  const { phone } = route.params;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));
  const inputRefs = useRef<(React.RefObject<any> | null)[]>([null, null, null, null, null, null]);

  const formattedPhone = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.current?.focus();
    } else if (!value && index > 0) {
      inputRefs.current[index - 1]?.current?.focus();
    }

    if (newOtp.every((digit) => digit)) {
      handleVerify();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.current?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) return;

    setIsLoading(true);
    Keyboard.dismiss();

    try {
      await verifyOtp(phone, otpString);
      navigation.navigate('MainTabs');
    } catch (e) {
      setSnackbarMessage('Invalid OTP. Please try again.');
      setSnackbarVisible(true);
      // Clear OTP on error
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.current?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setCanResend(false);
      setTimeLeft(60);
      await useAuthStore.getState().login(phone);
      setSnackbarMessage('OTP resent successfully');
      setSnackbarVisible(true);
    } catch (e) {
      setSnackbarMessage('Failed to resend OTP');
      setSnackbarVisible(true);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: spacing.lg,
        paddingTop: spacing.xxl,
        backgroundColor: colors.background,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <Animated.View
        style={{
          opacity: animValue,
          transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
        }}
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            padding: spacing.sm,
            marginBottom: spacing.md,
            alignSelf: 'flex-start',
          }}
          hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={28} color={colors.text} />
        </TouchableOpacity>

        {/* Brand */}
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
          <Title style={{ marginTop: spacing.lg, color: colors.text, ...typography.headlineLarge }}>Verify OTP</Title>
        </View>

        {/* Phone Info */}
        <Surface
          style={{
            padding: spacing.md,
            borderRadius: radius.md,
            backgroundColor: colors.primaryContainer,
            marginBottom: spacing.xl,
            alignItems: 'center',
            ...elevation.level1,
          }}
        >
          <Text style={{ ...typography.bodyMedium, color: colors.onPrimaryContainer }}>
            We sent a 6-digit code to
          </Text>
          <Text style={{ ...typography.titleLarge, color: colors.primary, fontWeight: '700', marginTop: spacing.xs }}>
            {formattedPhone}
          </Text>
        </Surface>

        {/* OTP Inputs */}
        <Card style={{ padding: spacing.xl, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm, marginBottom: spacing.xl }}>
            {otp.map((digit, index) => (
              <PaperTextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                mode="outlined"
                value={digit}
                onChangeText={(value) => handleOtpChange(index, value)}
                onKeyPress={(e) => handleKeyPress(index, e.nativeEvent.key)}
                maxLength={1}
                keyboardType="number-pad"
                textAlign="center"
                style={{
                  flex: 1,
                  width: 48,
                  height: 56,
                  fontSize: 24,
                  fontWeight: '600',
                  borderRadius: radius.md,
                  padding: 0,
                }}
                outlineColor={colors.outline}
                activeOutlineColor={colors.primary}
                error={!!error}
                autoFocus={index === 0}
                autoCompleteType="one-time-code"
                textContentType="oneTimeCode"
              />
            ))}
          </View>

          {error && (
            <View
              style={{
                backgroundColor: colors.errorContainer,
                padding: spacing.md,
                borderRadius: radius.md,
                marginBottom: spacing.lg,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: spacing.sm,
              }}
            >
              <MaterialCommunityIcons name="alert-circle-outline" size={20} color={colors.error} />
              <Text style={{ color: colors.error, ...typography.bodyMedium }}>{error}</Text>
            </View>
          )}

          <Button
            mode="contained"
            onPress={handleVerify}
            disabled={isLoading || otp.some((d) => !d)}
            loading={isLoading}
            style={{
              minHeight: touchTarget.comfortableHeight,
              borderRadius: radius.full,
              marginBottom: spacing.lg,
            }}
            buttonStyle={{ backgroundColor: colors.primary }}
            contentStyle={{ paddingVertical: spacing.md }}
          >
            <Text style={{ ...typography.labelLarge, color: colors.onPrimary }}>Verify & Continue</Text>
          </Button>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.md }}>
            <Text style={{ ...typography.bodyMedium, color: colors.textSecondary }}>Didn't receive the code? </Text>
            <TouchableOpacity
              onPress={handleResend}
              disabled={!canResend || isLoading}
              style={{ padding: spacing.xs }}
            >
              {canResend ? (
                <Text style={{ ...typography.labelMedium, color: colors.primary, fontWeight: '600' }}>
                  Resend OTP
                </Text>
              ) : (
                <Text style={{ ...typography.labelMedium, color: colors.textTertiary }}>
                  Resend in {timeLeft}s
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginTop: spacing.lg, padding: spacing.md, alignItems: 'center' }}
          >
            <Text style={{ ...typography.bodyMedium, color: colors.textSecondary }}>
              Change mobile number
            </Text>
          </TouchableOpacity>
        </Card>
      </Animated.View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        action={{
          label: 'Dismiss',
          onPress: () => setSnackbarVisible(false),
        }}
        style={{ backgroundColor: colors.surfaceContainerHigh }}
      >
        {snackbarMessage}
      </Snackbar>
    </ScrollView>
  );
};

export default OTPVerificationScreen;