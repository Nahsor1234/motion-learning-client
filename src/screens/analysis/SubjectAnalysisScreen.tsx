import React, { useState, useEffect } from 'react';
import { useRoute } from '@react-navigation/native';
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

interface SubjectAnalysisScreenRoute {
  params: { subjectId: string };
}

const SubjectAnalysisScreen: React.FC = () => {
  const route = useRoute<SubjectAnalysisScreenRoute>();
  const { colors } = useThemeStore();
  const { subjectId } = route.params;
  const [animValue] = useState(new Animated.Value(0));

  const subjectData = {
    Physics: {
      name: 'Physics',
      icon: 'atom',
      color: '#4A7C1E',
      totalQuestions: 1247,
      attempted: 892,
      correct: 678,
      accuracy: 76,
      strongTopics: ['Mechanics', 'Thermodynamics', 'Modern Physics'],
      weakTopics: ['Electrostatics', 'Optics', 'Electromagnetic Waves'],
      recommendedHours: 12,
      topicBreakdown: [
        { name: 'Mechanics', questions: 280, attempted: 245, correct: 210, accuracy: 86 },
        { name: 'Thermodynamics', questions: 180, attempted: 155, correct: 135, accuracy: 87 },
        { name: 'Modern Physics', questions: 150, attempted: 130, correct: 110, accuracy: 85 },
        { name: 'Electrodynamics', questions: 220, attempted: 170, correct: 125, accuracy: 74 },
        { name: 'Optics', questions: 190, attempted: 105, correct: 60, accuracy: 57 },
        { name: 'EM Waves', questions: 120, attempted: 55, correct: 30, accuracy: 55 },
        { name: 'Semiconductors', questions: 107, attempted: 37, correct: 28, accuracy: 76 },
      ],
    },
    Chemistry: {
      name: 'Chemistry',
      icon: 'flask',
      color: '#3E6B7C',
      totalQuestions: 1189,
      attempted: 956,
      correct: 812,
      accuracy: 85,
      strongTopics: ['Periodic Table', 'Chemical Bonding', 'Coordination Compounds'],
      weakTopics: ['Organic Reactions', 'Biomolecules', 'Polymers'],
      recommendedHours: 8,
      topicBreakdown: [
        { name: 'Periodic Table', questions: 150, attempted: 148, correct: 140, accuracy: 95 },
        { name: 'Chemical Bonding', questions: 180, attempted: 175, correct: 165, accuracy: 94 },
        { name: 'Coordination Compounds', questions: 120, attempted: 115, correct: 108, accuracy: 94 },
        { name: 'Physical Chemistry', questions: 250, attempted: 220, correct: 195, accuracy: 89 },
        { name: 'Organic Chemistry', questions: 280, attempted: 210, correct: 155, accuracy: 74 },
        { name: 'Biomolecules', questions: 100, attempted: 55, correct: 35, accuracy: 64 },
        { name: 'Polymers', questions: 109, attempted: 33, correct: 14, accuracy: 42 },
      ],
    },
    Mathematics: {
      name: 'Mathematics',
      icon: 'function',
      color: '#7C6A1E',
      totalQuestions: 1056,
      attempted: 720,
      correct: 504,
      accuracy: 70,
      strongTopics: ['Algebra', 'Calculus', 'Coordinate Geometry'],
      weakTopics: ['Vector Algebra', '3D Geometry', 'Probability'],
      recommendedHours: 15,
      topicBreakdown: [
        { name: 'Algebra', questions: 220, attempted: 195, correct: 165, accuracy: 85 },
        { name: 'Calculus', questions: 250, attempted: 180, correct: 140, accuracy: 78 },
        { name: 'Coordinate Geometry', questions: 180, attempted: 150, correct: 120, accuracy: 80 },
        { name: 'Trigonometry', questions: 120, attempted: 90, correct: 65, accuracy: 72 },
        { name: 'Vector Algebra', questions: 100, attempted: 45, correct: 25, accuracy: 56 },
        { name: '3D Geometry', questions: 96, attempted: 35, correct: 18, accuracy: 51 },
        { name: 'Probability', questions: 90, attempted: 25, correct: 11, accuracy: 44 },
      ],
    },
  };

  const subject = subjectData[subjectId as keyof typeof subjectData] || subjectData.Physics;
  const { name, icon, color, totalQuestions, attempted, correct, accuracy, strongTopics, weakTopics, recommendedHours, topicBreakdown } = subject;

  const getScoreColor = (acc: number) => {
    if (acc >= 80) return colors.success;
    if (acc >= 60) return colors.warning;
    return colors.error;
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
            backgroundColor: color,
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
              <MaterialCommunityIcons name={icon} size={40} color="#FFFFFF" />
            </Surface>
            <Title style={{ color: "#FFFFFF", ...typography.headlineMedium }}>{name}</Title>
            <Paragraph style={{ color: "rgba(255,255,255,0.9)" }}>
              {attempted} of {totalQuestions} questions attempted
            </Paragraph>
          </View>
        </Surface>

        {/* Stats */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <StatCard title="Accuracy" value={`${accuracy}%`} color={getScoreColor(accuracy)} colors={colors} />
          <StatCard title="Correct" value={correct.toString()} color={colors.success} colors={colors} />
          <StatCard title="Attempted" value={`${attempted}/${totalQuestions}`} color={colors.primary} colors={colors} />
          <StatCard title="Study Time" value={`${recommendedHours}h`} color={colors.secondary} colors={colors} />
        </View>

        {/* Strengths & Weaknesses */}
        <View style={{ flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg }}>
          <Surface style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
              <MaterialCommunityIcons name="star-circle" size={24} color={colors.success} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Strengths</Text>
            </View>
            {strongTopics.map((topic, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <MaterialCommunityIcons name="check-circle" size={18} color={colors.success} />
                <Text style={{ ...typography.bodyMedium, color: colors.text }}>{topic}</Text>
              </View>
            ))}
          </Surface>
          <Surface style={{ flex: 1, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
              <MaterialCommunityIcons name="alert-circle-outline" size={24} color={colors.error} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Focus Areas</Text>
            </View>
            {weakTopics.map((topic, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <MaterialCommunityIcons name="alert-circle" size={18} color={colors.error} />
                <Text style={{ ...typography.bodyMedium, color: colors.text }}>{topic}</Text>
              </View>
            ))}
          </Surface>
        </View>

        {/* Topic Breakdown */}
        <Card style={{ ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Topic-wise Breakdown</Text>
            {topicBreakdown.map((topic, i) => (
              <View key={i} style={{ gap: spacing.xs, paddingVertical: spacing.xs }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <Surface
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: radius.full,
                        backgroundColor: color + '15',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...typography.labelSmall, color: color, fontWeight: '700' }}>{i + 1}</Text>
                    </Surface>
                    <View>
                      <Text style={{ ...typography.bodyMedium, color: colors.text }}>{topic.name}</Text>
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                        {topic.attempted}/{topic.questions} attempted • {topic.correct} correct
                      </Text>
                    </View>
                  </View>
                  <Text style={{ ...typography.titleMedium, color: getScoreColor(topic.accuracy), fontWeight: '700' }}>{topic.accuracy}%</Text>
                </View>
                <ProgressBar progress={topic.accuracy / 100} color={getScoreColor(topic.accuracy)} style={{ height: 6 }} />
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>
    </ScrollView>
  );
};

const StatCard: React.FC<{ title: string; value: string; color: string; colors: any }> = ({ title, value, color, colors }) => (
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

export default SubjectAnalysisScreen;