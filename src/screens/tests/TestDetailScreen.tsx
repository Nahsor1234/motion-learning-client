import React, { useEffect, useState } from 'react';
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
  Subtitle,
  Paragraph,
  Button,
  Chip,
  Surface,
  List,
  Avatar,
  Divider,
  ProgressBar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface TestDetailScreenRoute {
  params: { testId: string; testType: 'aits' | 'practice' | 'mock' };
}

interface TestDetailScreenNavigationProp {
  navigate: (screen: 'TestTaking', params: { sessionId: string; testId: string }) => void;
  goBack: () => void;
}

const TestDetailScreen: React.FC = () => {
  const navigation = useNavigation<TestDetailScreenNavigationProp>();
  const route = useRoute<TestDetailScreenRoute>();
  const { colors } = useThemeStore();
  const { testId, testType } = route.params;
  const [animValue] = useState(new Animated.Value(0));

  // Mock test data - would come from API
  const test = {
    id: testId,
    name: 'AITS JEE Main - Full Syllabus Test 1',
    description: 'Complete syllabus test for JEE Main covering Physics, Chemistry, and Mathematics',
    date: '2026-12-15T10:00:00Z',
    duration: 180,
    totalQuestions: 75,
    totalMarks: 300,
    subject: 'Physics, Chemistry, Mathematics',
    status: 'upcoming' as const,
    sections: [
      { name: 'Physics', questions: 25, marks: 100, time: 60 },
      { name: 'Chemistry', questions: 25, marks: 100, time: 60 },
      { name: 'Mathematics', questions: 25, marks: 100, time: 60 },
    ],
    instructions: [
      'Each correct answer carries 4 marks',
      'Each incorrect answer carries -1 mark',
      'No negative marking for numerical value questions',
      'Total duration: 3 hours',
      'Use of calculator is not allowed',
      'Rough sheets will be provided',
    ],
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleStartTest = () => {
    navigation.navigate('TestTaking', { sessionId: 'mock-session-' + testId, testId });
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.lg }}>
          <View style={{ flex: 1 }}>
            <Chip
              mode="assist"
              style={{ backgroundColor: colors.primaryContainer, marginBottom: spacing.sm }}
              textStyle={{ color: colors.primary }}
            >
              <MaterialCommunityIcons name="test-tube" size={14} color={colors.primary} style={{ marginRight: 4 }} />
              AITS
            </Chip>
            <Title style={{ color: colors.text, ...typography.headlineMedium }}>{test.name}</Title>
          </View>
        </View>

        {/* Status & Meta */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <Surface
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: radius.full,
                    backgroundColor: colors.primaryContainer,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MaterialCommunityIcons name="calendar" size={24} color={colors.primary} />
                </Surface>
                <View>
                  <Text style={{ ...typography.labelMedium, color: colors.textSecondary }}>Test Date</Text>
                  <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{formatDate(test.date)}</Text>
                </View>
              </View>
              <Button
                mode="contained"
                onPress={handleStartTest}
                disabled={test.status !== 'upcoming' && test.status !== 'live'}
                style={{ minHeight: touchTarget.comfortableHeight, borderRadius: radius.full }}
                buttonStyle={{ backgroundColor: colors.primary }}
              >
                <Text style={{ ...typography.labelLarge, color: colors.onPrimary }}>
                  {test.status === 'live' ? 'Join Now' : test.status === 'upcoming' ? 'Start Test' : 'View Result'}
                </Text>
              </Button>
            </View>

            <Divider style={{ backgroundColor: colors.outlineVariant }} />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
              <MetaItem icon="timer" label="Duration" value={formatDuration(test.duration)} colors={colors} />
              <MetaItem icon="help-circle" label="Questions" value={`${test.totalQuestions}`} colors={colors} />
              <MetaItem icon="star" label="Total Marks" value={`${test.totalMarks}`} colors={colors} />
              <MetaItem icon="book" label="Subjects" value={test.subject} colors={colors} />
            </View>
          </View>
        </Card>

        {/* Sections */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Test Structure</Text>
            {test.sections.map((section, index) => (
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
                      {section.questions} Questions • {section.marks} Marks
                    </Text>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ ...typography.titleSmall, color: colors.text, fontWeight: '600' }}>{section.time} min</Text>
                  <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>Allocated</Text>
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
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Important Instructions</Text>
            </View>
            {test.instructions.map((instruction, index) => (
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
                +4 for correct • -1 for incorrect • 0 for unattempted • No negative for numerical
              </Text>
            </View>
          </View>
        </Surface>
      </Animated.View>
    </ScrollView>
  );
};

const MetaItem: React.FC<{ icon: string; label: string; value: string; colors: any }> = ({
  icon,
  label,
  value,
  colors,
}) => (
  <View style={{ flexDirection: 'column', alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.md }}>
    <MaterialCommunityIcons name={icon} size={20} color={colors.primary} />
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{label}</Text>
    <Text style={{ ...typography.titleSmall, color: colors.text, fontWeight: '600' }}>{value}</Text>
  </View>
);

export default TestDetailScreen;