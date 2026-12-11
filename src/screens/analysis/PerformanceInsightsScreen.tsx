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
  Chip,
  Surface,
  ProgressBar,
  Button,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

const PerformanceInsightsScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));

  const insights = {
    overallScore: 74,
    trend: 'improving' as const,
    strongAreas: ['Chemistry - Periodic Table (95%)', 'Physics - Mechanics (86%)', 'Mathematics - Algebra (85%)'],
    weakAreas: ['Mathematics - Probability (44%)', 'Physics - EM Waves (55%)', 'Chemistry - Polymers (42%)'],
    studyRecommendations: [
      'Focus on Mathematics Probability & Statistics - 2h practice daily',
      'Revise Physics Electromagnetic Waves - watch concept videos',
      'Practice Chemistry Polymers & Biomolecules - solve 10 questions daily',
      'Take 2 full mock tests this week to improve time management',
    ],
    predictedRank: 2150,
    weeklyProgress: [
      { week: 'Week 1', testsTaken: 3, avgScore: 68, hoursStudied: 14 },
      { week: 'Week 2', testsTaken: 4, avgScore: 71, hoursStudied: 16 },
      { week: 'Week 3', testsTaken: 2, avgScore: 73, hoursStudied: 12 },
      { week: 'Week 4', testsTaken: 5, avgScore: 76, hoursStudied: 18 },
      { week: 'Week 5', testsTaken: 3, avgScore: 74, hoursStudied: 15 },
      { week: 'Week 6', testsTaken: 4, avgScore: 78, hoursStudied: 17 },
    ],
    subjectBreakdown: [
      { subject: 'Physics', testsTaken: 8, avgAccuracy: 74, timeSpent: 420, improvement: 8 },
      { subject: 'Chemistry', testsTaken: 10, avgAccuracy: 85, timeSpent: 380, improvement: 12 },
      { subject: 'Mathematics', testsTaken: 7, avgAccuracy: 68, timeSpent: 450, improvement: 3 },
    ],
  };

  const getTrendColor = (trend: string) => {
    if (trend === 'improving') return colors.success;
    if (trend === 'stable') return colors.secondary;
    return colors.error;
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'improving') return 'trending-up';
    if (trend === 'stable') return 'minus';
    return 'trending-down';
  };

  useEffect(() => {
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
        {/* Header */}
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
            <Surface
              style={{
                width: 80,
                height: 80,
                borderRadius: radius.xl,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons name="brain" size={40} color="#FFFFFF" />
            </Surface>
            <Title style={{ color: "#FFFFFF", ...typography.headlineMedium }}>AI Insights</Title>
            <Paragraph style={{ color: "rgba(255,255,255,0.9)" }}>
              Personalized analysis based on your performance
            </Paragraph>
          </View>
        </Surface>

        {/* Overall Score */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Overall Mastery</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <MaterialCommunityIcons name={getTrendIcon(insights.trend)} size={20} color={getTrendColor(insights.trend)} />
                <Text style={{ ...typography.bodyMedium, color: getTrendColor(insights.trend), fontWeight: '600' }}>
                  {insights.trend.charAt(0).toUpperCase() + insights.trend.slice(1)}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flex: 1 }}>
                <ProgressBar progress={insights.overallScore / 100} color={colors.primary} style={{ height: 12 }} />
              </View>
              <View style={{ alignItems: 'flex-end', marginLeft: spacing.md }}>
                <Text style={{ fontSize: 36, fontWeight: '700', color: colors.text }}>{insights.overallScore}%</Text>
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>Mastery Level</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Predicted Rank */}
        <Surface style={{ padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.secondary + '15', marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Surface
              style={{
                width: 56,
                height: 56,
                borderRadius: radius.full,
                backgroundColor: colors.secondary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons name="trophy" size={28} color="#FFFFFF" />
            </Surface>
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>Predicted AIR (JEE Main)</Text>
              <Text style={{ ...typography.headlineSmall, color: colors.text, fontWeight: '700' }}>
                {insights.predictedRank.toLocaleString()}
              </Text>
            </View>
          </View>
        </Surface>

        {/* Strong & Weak Areas */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <Surface style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
              <MaterialCommunityIcons name="star-circle" size={24} color={colors.success} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Strong Areas</Text>
            </View>
            {insights.strongAreas.map((area, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <MaterialCommunityIcons name="check-circle" size={18} color={colors.success} />
                <Text style={{ ...typography.bodyMedium, color: colors.text }}>{area}</Text>
              </View>
            ))}
          </Surface>
          <Surface style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
              <MaterialCommunityIcons name="alert-circle-outline" size={24} color={colors.error} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Focus Areas</Text>
            </View>
            {insights.weakAreas.map((area, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <MaterialCommunityIcons name="alert-circle" size={18} color={colors.error} />
                <Text style={{ ...typography.bodyMedium, color: colors.text }}>{area}</Text>
              </View>
            ))}
          </Surface>
        </View>

        {/* Recommendations */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
              <MaterialCommunityIcons name="lightbulb-outline" size={24} color={colors.warning} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Study Recommendations</Text>
            </View>
            {insights.studyRecommendations.map((rec, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <Surface
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: radius.full,
                    backgroundColor: colors.warning + '15',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ ...typography.labelSmall, color: colors.warning, fontWeight: '700' }}>{i + 1}</Text>
                </Surface>
                <Text style={{ ...typography.bodyMedium, color: colors.text, lineHeight: 22, flex: 1 }}>{rec}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Weekly Progress */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Weekly Progress</Text>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md, marginTop: spacing.md, height: 120 }}>
              {insights.weeklyProgress.map((week, i) => (
                <View key={i} style={{ flex: 1, alignItems: 'center', gap: spacing.xs }}>
                  <View
                    style={{
                      width: '100%',
                      height: (week.avgScore / 100) * 100,
                      backgroundColor: i === insights.weeklyProgress.length - 1 ? colors.primary : colors.primary + '40',
                      borderRadius: radius.sm,
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: 4,
                    }}
                  >
                    <Text style={{ ...typography.labelSmall, color: "#FFFFFF", fontWeight: '600' }}>{week.avgScore}%</Text>
                  </View>
                  <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{week.week}</Text>
                </View>
              ))}
            </View>
          </View>
        </Card>

        {/* Subject Breakdown */}
        <Card style={{ ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Subject Breakdown</Text>
            {insights.subjectBreakdown.map((sub, i) => (
              <View key={i} style={{ gap: spacing.xs, paddingVertical: spacing.xs }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <Surface
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: radius.full,
                        backgroundColor: colors.primary + '15',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...typography.labelSmall, color: colors.primary, fontWeight: '700' }}>{i + 1}</Text>
                    </Surface>
                    <View>
                      <Text style={{ ...typography.bodyMedium, color: colors.text }}>{sub.subject}</Text>
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                        {sub.testsTaken} tests • {Math.round(sub.timeSpent / 60)}h studied
                      </Text>
                    </View>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: spacing.xs }}>
                    <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{sub.avgAccuracy}%</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                      <MaterialCommunityIcons name={sub.improvement > 0 ? 'trending-up' : 'trending-down'} size={14} color={sub.improvement > 0 ? colors.success : colors.error} />
                      <Text style={{ ...typography.labelSmall, color: sub.improvement > 0 ? colors.success : colors.error, fontWeight: '600' }}>
                        {sub.improvement > 0 ? '+' : ''}{sub.improvement}%
                      </Text>
                    </View>
                  </View>
                </View>
                <ProgressBar progress={sub.avgAccuracy / 100} color={colors.primary} style={{ height: 6 }} />
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>
    </ScrollView>
  );
};

export default PerformanceInsightsScreen;