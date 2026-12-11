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
  Button,
  FAB,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PracticeDetailScreenRoute {
  params: { practiceId: string };
}

const PracticeDetailScreen: React.FC = () => {
  const route = useRoute<PracticeDetailScreenRoute>();
  const { colors } = useThemeStore();
  const { practiceId } = route.params;
  const [animValue] = useState(new Animated.Value(0));

  // Mock practice data
  const practice = {
    id: practiceId,
    name: 'Physics - Mechanics Practice Set',
    type: 'practice' as const,
    subject: 'Physics',
    topic: 'Mechanics',
    difficulty: 'medium' as const,
    duration: 45,
    questionsCount: 20,
    attempted: false,
    score: undefined,
    sections: [
      { name: 'Kinematics', questions: 8, time: 18 },
      { name: 'Laws of Motion', questions: 7, time: 15 },
      { name: 'Work, Energy & Power', questions: 5, time: 12 },
    ],
    instructions: [
      'Each correct answer: +4 marks',
      'Each incorrect answer: -1 mark',
      'No negative marking for numerical value questions',
      'Calculator not allowed',
      'Total time: 45 minutes',
    ],
  };

  const DifficultyColors = {
    easy: { bg: colors.success + '15', text: colors.success },
    medium: { bg: colors.warning + '15', text: colors.warning },
    hard: { bg: colors.error + '15', text: colors.error },
  };

  const TypeConfig = {
    practice: { color: '#5A7C3E', label: 'Practice', icon: 'book-open-variant' },
    topic: { color: '#3E6B7C', label: 'Topic Test', icon: 'book-open-page-variant' },
    mock: { color: '#7C6A1E', label: 'Mock Test', icon: 'trophy' },
  };

  const typeConfig = TypeConfig[practice.type];
  const diffColors = DifficultyColors[practice.difficulty];

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const formatDuration = (minutes: number) => `${minutes} min`;

  const handleStartPractice = () => {
    // Navigate to taking screen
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
          transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
        }}
      >
        {/* Header */}
        <View style={{ marginBottom: spacing.lg }}>
          <Chip
            mode="assist"
            style={{ backgroundColor: typeConfig.color + '15', marginBottom: spacing.sm }}
            textStyle={{ color: typeConfig.color }}
          >
            <MaterialCommunityIcons name={typeConfig.icon} size={14} color={typeConfig.color} style={{ marginRight: 4 }} />
            {typeConfig.label}
          </Chip>
          <Title style={{ color: colors.text, ...typography.headlineMedium }}>{practice.name}</Title>
        </View>

        {/* Meta */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
              <InfoBadge icon="timer" text={formatDuration(practice.duration)} colors={colors} />
              <InfoBadge icon="help-circle" text={`${practice.questionsCount} Questions`} colors={colors} />
              <InfoBadge icon="book" text={practice.subject} colors={colors} />
              <Chip
                mode="assist"
                style={{ backgroundColor: diffColors.bg, height: 24 }}
                textStyle={{ color: diffColors.text }}
              >
                {practice.difficulty.charAt(0).toUpperCase() + practice.difficulty.slice(1)}
              </Chip>
            </View>
          </View>
        </Card>

        {/* Sections */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Test Structure</Text>
            {practice.sections.map((section, index) => (
              <View key={index} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                  <Surface
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: radius.full,
                      backgroundColor: colors.primaryContainer,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...typography.labelMedium, color: colors.primary, fontWeight: '700' }}>{index + 1}</Text>
                  </Surface>
                  <View>
                    <Text style={{ ...typography.bodyMedium, color: colors.text }}>{section.name}</Text>
                    <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                      {section.questions} Questions • {section.time} min
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Instructions */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <MaterialCommunityIcons name="file-document-alert" size={24} color={colors.primary} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Instructions</Text>
            </View>
            {practice.instructions.map((instruction, index) => (
              <View key={index} style={{ flexDirection: 'row', gap: spacing.sm, paddingVertical: spacing.xs }}>
                <Text style={{ ...typography.bodyMedium, color: colors.text, marginTop: 2 }}>{index + 1}.</Text>
                <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, flex: 1 }}>{instruction}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Scoring */}
        <Surface style={{ padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primaryContainer, ...elevation.level1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <MaterialCommunityIcons name="target" size={28} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.titleMedium, color: colors.onPrimaryContainer }}>Scoring Pattern</Text>
              <Text style={{ ...typography.bodySmall, color: colors.onPrimaryContainer, marginTop: spacing.xs }}>
                +4 for correct • -1 for incorrect • 0 for unattempted
              </Text>
            </View>
          </View>
        </Surface>
      </Animated.View>

      {/* Start Button */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: spacing.md,
          backgroundColor: colors.background,
          borderTopWidth: 1,
          borderTopColor: colors.outlineVariant,
          paddingBottom: spacing.md + 20,
        }}
      >
        <Button
          mode="contained"
          onPress={handleStartPractice}
          style={{ minHeight: touchTarget.comfortableHeight, borderRadius: radius.full }}
          buttonStyle={{ backgroundColor: colors.primary }}
          contentStyle={{ paddingVertical: spacing.md }}
        >
          <Text style={{ ...typography.labelLarge, color: colors.onPrimary }}>
            <MaterialCommunityIcons name="play" size={20} color={colors.onPrimary} style={{ marginRight: spacing.sm }} />
            Start Practice
          </Text>
        </Button>
      </View>
    </ScrollView>
  );
};

const InfoBadge: React.FC<{ icon: string; text: string; colors: any }> = ({ icon, text, colors }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
    <MaterialCommunityIcons name={icon} size={14} color={colors.textTertiary} />
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{text}</Text>
  </View>
);

export default PracticeDetailScreen;