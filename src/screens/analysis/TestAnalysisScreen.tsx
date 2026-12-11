import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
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

interface TestAnalysisScreenRoute {
  params: { testId: string };
}

const TestAnalysisScreen: React.FC = () => {
  const route = useRoute<TestAnalysisScreenRoute>();
  const { colors } = useThemeStore();
  const { testId } = route.params;
  const [animValue] = useState(new Animated.Value(0));

  // Mock detailed analysis data
  const analysis = {
    testName: 'AITS JEE Main - Full Syllabus Test 1',
    date: '2026-12-15',
    yourScore: 218,
    maxScore: 300,
    rank: 1247,
    percentile: 89,
    subjectWise: [
      { subject: 'Physics', score: 72, maxScore: 100, accuracy: 75, timeSpent: 55, attempted: 22, correct: 18, incorrect: 4, unattempted: 3 },
      { subject: 'Chemistry', score: 82, maxScore: 100, accuracy: 82, timeSpent: 50, attempted: 24, correct: 21, incorrect: 3, unattempted: 1 },
      { subject: 'Mathematics', score: 64, maxScore: 100, accuracy: 68, timeSpent: 75, attempted: 20, correct: 16, incorrect: 4, unattempted: 5 },
    ],
    topicWise: [
      { topic: 'Mechanics', subject: 'Physics', score: 80, maxScore: 100, questions: 8 },
      { topic: 'Electrostatics', subject: 'Physics', score: 55, maxScore: 100, questions: 6 },
      { topic: 'Thermodynamics', subject: 'Physics', score: 70, maxScore: 100, questions: 4 },
      { topic: 'Organic Chemistry', subject: 'Chemistry', score: 90, maxScore: 100, questions: 9 },
      { topic: 'Physical Chemistry', subject: 'Chemistry', score: 75, maxScore: 100, questions: 8 },
      { topic: 'Inorganic Chemistry', subject: 'Chemistry', score: 85, maxScore: 100, questions: 7 },
      { topic: 'Calculus', subject: 'Mathematics', score: 60, maxScore: 100, questions: 8 },
      { topic: 'Algebra', subject: 'Mathematics', score: 75, maxScore: 100, questions: 7 },
      { topic: 'Coordinate Geometry', subject: 'Mathematics', score: 65, maxScore: 100, questions: 5 },
    ],
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  const getScoreColor = (acc: number) => {
    if (acc >= 80) return colors.success;
    if (acc >= 60) return colors.warning;
    return colors.error;
  };

  const subjectColors = {
    Physics: '#4A7C1E',
    Chemistry: '#3E6B7C',
    Mathematics: '#7C6A1E',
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
            <Text style={{ ...typography.headlineSmall, color: colors.onPrimary }}>Test Analysis</Text>
            <Title style={{ color: colors.onPrimary, ...typography.headlineMedium }}>{analysis.testName}</Title>
            <Paragraph style={{ color: colors.onPrimary + 'CC' }}>{formatDate(analysis.date)}</Paragraph>
          </View>
        </Surface>

        {/* Score Summary */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <ScoreCard title="Your Score" value={`${analysis.yourScore}/${analysis.maxScore}`} color={colors.primary} colors={colors} />
          <ScoreCard title="Percentile" value={`${analysis.percentile}%`} color={colors.success} colors={colors} />
          <ScoreCard title="AIR" value={analysis.rank.toLocaleString()} color={colors.warning} colors={colors} />
        </View>

        {/* Subject-wise Breakdown */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Subject-wise Performance</Text>
            {analysis.subjectWise.map((sub, i) => (
              <View key={sub.subject} style={{ gap: spacing.xs }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <Surface
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: radius.full,
                        backgroundColor: subjectColors[sub.subject as keyof typeof subjectColors] + '15',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...typography.labelSmall, color: subjectColors[sub.subject as keyof typeof subjectColors], fontWeight: '700' }}>
                        {i + 1}
                      </Text>
                    </Surface>
                    <View>
                      <Text style={{ ...typography.bodyMedium, color: colors.text, fontWeight: '500' }}>{sub.subject}</Text>
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                        {sub.correct} correct • {sub.incorrect} incorrect • {sub.unattempted} unattempted
                      </Text>
                    </View>
                  </View>
                  <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{sub.score}/{sub.maxScore}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
                  <View style={{ flex: 1 }}>
                    <ProgressBar progress={sub.accuracy / 100} color={getScoreColor(sub.accuracy)} style={{ height: 6 }} />
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ ...typography.bodySmall, color: getScoreColor(sub.accuracy), fontWeight: '600' }}>{sub.accuracy}%</Text>
                    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>Accuracy</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Topic-wise Detail */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Topic-wise Analysis</Text>
            {analysis.topicWise.map((topic, i) => {
              const subColor = subjectColors[topic.subject as keyof typeof subjectColors] || colors.primary;
              return (
                <View key={i} style={{ gap: spacing.xs, paddingVertical: spacing.xs }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                      <Surface
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: radius.full,
                          backgroundColor: subColor + '15',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text style={{ ...typography.labelSmall, color: subColor, fontWeight: '700' }}>{i + 1}</Text>
                      </Surface>
                      <View>
                        <Text style={{ ...typography.bodyMedium, color: colors.text }}>{topic.topic}</Text>
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{topic.subject} • {topic.questions} Q</Text>
                      </View>
                    </View>
                    <Text style={{ ...typography.titleMedium, color: getScoreColor(topic.score), fontWeight: '700' }}>{topic.score}%</Text>
                  </View>
                  <ProgressBar progress={topic.score / 100} color={getScoreColor(topic.score)} style={{ height: 6 }} />
                </View>
              );
            })}
          </View>
        </Card>

        {/* Time Analysis */}
        <Surface style={{ padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.secondary + '15', marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
            <MaterialCommunityIcons name="timer" size={28} color={colors.secondary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.titleMedium, color: colors.text }}>Time Management</Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs, lineHeight: 20 }}>
                • Total time: 180 min | Used: 180 min (100%)
                {'\n'}• Physics: 55 min (31%) | Chemistry: 50 min (28%) | Math: 75 min (42%)
                {'\n'}• Math took 42% of time but scored lowest - practice speed
                {'\n'}• Chemistry: Best time-to-score ratio
              </Text>
            </View>
          </View>
        </Surface>
      </Animated.View>
    </ScrollView>
  );
};

const ScoreCard: React.FC<{ title: string; value: string; color: string; colors: any }> = ({ title, value, color, colors }) => (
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
      <MaterialCommunityIcons name="target" size={20} color={color} />
    </Surface>
    <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '700' }}>{value}</Text>
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{title}</Text>
  </TouchableOpacity>
);

export default TestAnalysisScreen;