import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  ProgressBar,
  List,
  Avatar,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface TestResultScreenRoute {
  params: { testId: string; score: number };
}

interface TestResultScreenNavigationProp {
  navigate: (screen: 'TestAnalysis', params: { testId: string }) => void;
  goBack: () => void;
}

const TestResultScreen: React.FC = () => {
  const navigation = useNavigation<TestResultScreenNavigationProp>();
  const route = useRoute<TestResultScreenRoute>();
  const { colors } = useThemeStore();
  const { testId, score } = route.params;
  const [animValue] = useState(new Animated.Value(0));

  // Mock result data
  const maxScore = 300;
  const percentage = Math.round((score / maxScore) * 100);
  const percentile = Math.min(99, Math.max(1, Math.round(percentage + (Math.random() - 0.5) * 20)));

  const subjectScores = [
    { subject: 'Physics', score: Math.round(score * 0.33), maxScore: 100, accuracy: 75, timeSpent: 55 },
    { subject: 'Chemistry', score: Math.round(score * 0.34), maxScore: 100, accuracy: 82, timeSpent: 50 },
    { subject: 'Mathematics', score: Math.round(score * 0.33), maxScore: 100, accuracy: 68, timeSpent: 75 },
  ];

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const getScoreColor = (acc: number) => {
    if (acc >= 80) return colors.success;
    if (acc >= 60) return colors.warning;
    return colors.error;
  };

  return (
    <ScrollView
      contentContainerStyle={{
        padding: spacing.md,
        paddingBottom: spacing.xxxl + 100,
        backgroundColor: colors.background,
      }}
    >
      <Animated.View
        style={{
          opacity: animValue,
          transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
        }}
      >
        {/* Score Circle */}
        <Surface
          style={{
            padding: spacing.xxxl,
            borderRadius: radius.xl,
            backgroundColor: colors.surface,
            alignItems: 'center',
            marginBottom: spacing.lg,
            ...elevation.level2,
          }}
        >
          <View style={{ position: 'relative', width: 160, height: 160 }}>
            <ProgressBar
              progress={percentage / 100}
              color={colors.primary}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                borderRadius: 80,
              }}
            />
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderRadius: 70, margin: 10 }}>
              <Text style={{ fontSize: 42, fontWeight: '700', color: colors.text }}>
                {score}/{maxScore}
              </Text>
              <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, marginTop: spacing.xs }}>
                ({percentage}%)
              </Text>
            </View>
          </View>
          <Text style={{ ...typography.headlineSmall, color: colors.text, marginTop: spacing.lg, fontWeight: '700' }}>
            {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good Job!' : 'Keep Practicing!'}
          </Text>
          <View style={{ flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ ...typography.titleLarge, color: colors.primary, fontWeight: '700' }}>{percentile}</Text>
              <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>Percentile</Text>
            </View>
            <View style={{ alignItems: 'center', borderLeftWidth: 1, borderLeftColor: colors.outlineVariant, paddingLeft: spacing.xl }}>
              <Text style={{ ...typography.titleLarge, color: colors.secondary, fontWeight: '700' }}>AIR 1,247</Text>
              <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>Rank</Text>
            </View>
          </View>
        </Surface>

        {/* Subject-wise Breakdown */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Subject-wise Performance</Text>
            {subjectScores.map((sub, i) => (
              <View key={sub.subject} style={{ gap: spacing.xs }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <Surface
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: radius.full,
                        backgroundColor: colors.primaryContainer,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...typography.labelSmall, color: colors.primary, fontWeight: '700' }}>{i + 1}</Text>
                    </Surface>
                    <Text style={{ ...typography.bodyMedium, color: colors.text, fontWeight: '500' }}>{sub.subject}</Text>
                  </View>
                  <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>
                    {sub.score}/{sub.maxScore}
                  </Text>
                </View>
                <ProgressBar
                  progress={sub.score / sub.maxScore}
                  color={getScoreColor(sub.accuracy)}
                  style={{ height: 6 }}
                />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs }}>
                  <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                    Accuracy: {sub.accuracy}% • Time: {sub.timeSpent} min
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Performance Insights */}
        <Surface style={{ padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primaryContainer, marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
            <MaterialCommunityIcons name="lightbulb-outline" size={28} color={colors.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.titleMedium, color: colors.onPrimaryContainer }}>Key Insights</Text>
              <Text style={{ ...typography.bodySmall, color: colors.onPrimaryContainer, marginTop: spacing.xs, lineHeight: 20 }}>
                • Strongest subject: Chemistry (82% accuracy)
                {'\n'}• Needs improvement: Mathematics (68% accuracy)
                {'\n'}• Time management: Spent 75 min on Math, consider practicing speed
                {'\n'}• Attempt rate: 89% - good balance of attempt vs accuracy
              </Text>
            </View>
          </View>
        </Surface>

        {/* Actions */}
        <View style={{ gap: spacing.md }}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('TestAnalysis', { testId })}
            style={{ minHeight: touchTarget.comfortableHeight, borderRadius: radius.full }}
            buttonStyle={{ backgroundColor: colors.primary }}
            contentStyle={{ paddingVertical: spacing.md }}
          >
            <Text style={{ ...typography.labelLarge, color: colors.onPrimary }}>
              <MaterialCommunityIcons name="chart-line" size={20} color={colors.onPrimary} style={{ marginRight: spacing.sm }} />
              View Detailed Analysis
            </Text>
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            style={{ minHeight: touchTarget.comfortableHeight, borderRadius: radius.full }}
          >
            <Text style={{ ...typography.labelLarge, color: colors.primary }}>Back to Tests</Text>
          </Button>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

export default TestResultScreen;