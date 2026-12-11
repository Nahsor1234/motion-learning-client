import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
  Keyboard,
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
  Snackbar,
} from 'react-native-paper';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PINSetupScreenNavigationProp {
  navigate: (screen: 'MainTabs') => void;
}

const PINSetupScreen: React.FC = () => {
  const navigation = useNavigation<PINSetupScreenNavigationProp>();
  const { verifyPin, error, clearError } = useAuthStore();
  const { colors } = useThemeStore();
  const [pin, setPin] = useState(['', '', '', '']);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '']);
  const [stage, setStage] = useState<'create' | 'confirm'>('create');
  const [isLoading, setIsLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));
  const inputRefs = useRef<(React.RefObject<any> | null)[]>([null, null, null, null]);
  const confirmRefs = useRef<(React.RefObject<any> | null)[]>([null, null, null, null]);

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handlePinChange = (index: number, value: string, isConfirm = false) => {
    if (value.length > 1) return;
    const refs = isConfirm ? confirmRefs : inputRefs;
    const setter = isConfirm ? setConfirmPin : setPin;
    const currentPin = isConfirm ? confirmPin : pin;

    if (!/^\d*$/.test(value)) return;

    const newPin = [...currentPin];
    newPin[index] = value;
    setter(newPin);

    if (value && index < 3) {
      refs.current[index + 1]?.current?.focus();
    } else if (!value && index > 0) {
      refs.current[index - 1]?.current?.focus();
    }

    if (newPin.every((digit) => digit)) {
      if (!isConfirm) {
        setStage('confirm');
        setTimeout(() => confirmRefs.current[0]?.current?.focus(), 100);
      } else {
        handleVerify();
      }
    }
  };

  const handleKeyPress = (index: number, key: string, isConfirm = false) => {
    const currentPin = isConfirm ? confirmPin : pin;
    if (key === 'Backspace' && !currentPin[index] && index > 0) {
      const refs = isConfirm ? confirmRefs : inputRefs;
      refs.current[index - 1]?.current?.focus();
    }
  };

  const handleVerify = async () => {
    const pinString = pin.join('');
    const confirmString = confirmPin.join('');

    if (pinString !== confirmString) {
      setSnackbarMessage('PINs do not match. Please try again.');
      setSnackbarVisible(true);
      setConfirmPin(['', '', '', '']);
      setStage('confirm');
      setTimeout(() => confirmRefs.current[0]?.current?.focus(), 100);
      return;
    }

    setIsLoading(true);
    Keyboard.dismiss();

    try {
      await verifyPin(pinString);
      navigation.navigate('MainTabs');
    } catch (e) {
      setSnackbarMessage('Failed to set PIN. Please try again.');
      setSnackbarVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (stage === 'confirm') {
      setStage('create');
      setConfirmPin(['', '', '', '']);
      setTimeout(() => inputRefs.current[0]?.current?.focus(), 100);
    }
  };

  const currentPin = stage === 'create' ? pin : confirmPin;
  const currentRefs = stage === 'create' ? inputRefs : confirmRefs;
  const isComplete = currentPin.every((d) => d);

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
          onPress={handleBack}
          style={{
            padding: spacing.sm,
            marginBottom: stage === 'confirm' ? spacing.md : spacing.xl,
            alignSelf: 'flex-start',
          }}
          hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={28} color={colors.text} />
        </TouchableOpacity>

        {/* Progress Indicator */}
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xxxl, justifyContent: 'center' }}>
          {[0, 1].map((i) => (
            <Animated.View
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                backgroundColor: i < (stage === 'confirm' ? 2 : 1) ? colors.primary : colors.outlineVariant,
              }}
            />
          ))}
        </View>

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
          <Title style={{ marginTop: spacing.lg, color: colors.text, ...typography.headlineLarge }}>
            {stage === 'create' ? 'Create PIN' : 'Confirm PIN'}
          </Title>
          <Subtitle style={{ marginTop: spacing.xs, color: colors.textSecondary, textAlign: 'center', paddingHorizontal: spacing.xl }}>
            {stage === 'create'
              ? 'Set a 4-digit PIN for quick access'
              : 'Re-enter your PIN to confirm'}
          </Subtitle>
        </View>

        {/* PIN Inputs */}
        <Card style={{ padding: spacing.xl, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm, marginBottom: spacing.xl }}>
            {currentPin.map((digit, index) => (
              <PaperTextInput
                key={index}
                ref={(ref) => (currentRefs.current[index] = ref)}
                mode="outlined"
                value={digit}
                onChangeText={(value) => handlePinChange(index, value, stage === 'confirm')}
                onKeyPress={(e) => handleKeyPress(index, e.nativeEvent.key, stage === 'confirm')}
                maxLength={1}
                keyboardType="number-pad"
                textAlign="center"
                secureTextEntry
                style={{
                  flex: 1,
                  width: 56,
                  height: 64,
                  fontSize: 28,
                  fontWeight: '600',
                  borderRadius: radius.md,
                  padding: 0,
                }}
                outlineColor={colors.outline}
                activeOutlineColor={colors.primary}
                error={!!error}
                autoFocus={index === 0}
                autoCompleteType="off"
                textContentType={stage === 'create' ? 'newPassword' : 'password'}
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

          <View style={{ marginBottom: spacing.lg }}>
            <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, textAlign: 'center' }}>
              {stage === 'create' ? 'Enter your new PIN' : 'Re-enter your PIN'}
            </Text>
          </View>

          {stage === 'confirm' && (
            <Button
              mode="text"
              onPress={handleBack}
              style={{ marginBottom: spacing.md }}
              contentStyle={{ paddingVertical: spacing.xs }}
            >
              <Text style={{ ...typography.labelMedium, color: colors.primary }}>← Back</Text>
            </Button>
          )}
        </Card>

        {/* Security Info */}
        <Surface style={{ padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surfaceContainer, marginTop: spacing.lg, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
            <MaterialCommunityIcons name="shield-lock-outline" size={24} color={colors.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.titleSmall, color: colors.text, marginBottom: spacing.xs }}>Your PIN is secure</Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                Stored locally on your device. Never shared with servers. Use biometrics for faster access.
              </Text>
            </View>
          </View>
        </Surface>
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

import { useRef } from 'react';

export default PINSetupScreen;