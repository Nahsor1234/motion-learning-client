import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Surface,
  ProgressBar,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface AnalysisDashboardScreenNavigationProp {
  navigate: (screen: 'TestAnalysis' | 'SubjectAnalysis' | 'PerformanceInsights', params?: any) => void;
}

const AnalysisDashboardScreen: React.FC = () => {
  const navigation = useNavigation<AnalysisDashboardScreenNavigationProp>();
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const quickStats = [
    { label: 'Tests Taken', value: '24', icon: 'test-tube', color: colors.primary },
    { label: 'Avg Score', value: '72%', icon: 'chart-line', color: colors.success },
    { label: 'Study Hours', value: '156', icon: 'clock', color: colors.secondary },
    { label: 'Streak', value: '12 days', icon: 'fire', color: colors.warning },
  ];

  const weakAreas = [
    { subject: 'Mathematics', topic: 'Calculus', accuracy: 58, color: colors.error },
    { subject: 'Physics', topic: 'Electrostatics', accuracy: 62, color: colors.warning },
    { subject: 'Chemistry', topic: 'Organic Reactions', accuracy: 65, color: colors.warning },
  ];

  const strongAreas = [
    { subject: 'Chemistry', topic: 'Periodic Table', accuracy: 92, color: colors.success },
    { subject: 'Physics', topic: 'Mechanics', accuracy: 88, color: colors.success },
    { subject: 'Mathematics', topic: 'Algebra', accuracy: 85, color: colors.success },
  ];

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
        <View style={{ marginBottom: spacing.lg }}>
          <Title style={{ color: colors.text, ...typography.headlineMedium }}>Performance Analysis</Title>
          <Paragraph style={{ color: colors.textSecondary, marginTop: spacing.xs }}>
            Track your progress and identify improvement areas
          </Paragraph>
        </View>

        {/* Quick Stats */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.lg }}>
          {quickStats.map((stat, i) => (
            <Surface
              key={stat.label}
              style={{
                flex: 1,
                minWidth: '45%',
                padding: spacing.md,
                borderRadius: radius.lg,
                backgroundColor: colors.surface,
                alignItems: 'center',
                ...elevation.level1,
              }}
            >
              <Surface
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: radius.full,
                  backgroundColor: stat.color + '15',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: spacing.sm,
                }}
              >
                <MaterialCommunityIcons name={stat.icon} size={24} color={stat.color} />
              </Surface>
              <Text style={{ ...typography.titleLarge, color: colors.text, fontWeight: '700' }}>{stat.value}</Text>
              <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{stat.label}</Text>
            </Surface>
          ))}
        </View>

        {/* Overall Progress */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Overall Mastery</Text>
              <Chip mode="filter" selected textStyle={{ color: colors.primary }}>
                72% Mastered
              </Chip>
            </View>
            <ProgressBar progress={0.72} color={colors.primary} style={{ height: 10 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>Started</Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>Expert</Text>
            </View>
          </View>
        </Card>

        {/* Weak Areas */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <MaterialCommunityIcons name="alert-circle-outline" size={24} color={colors.error} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Focus Areas</Text>
            </View>
            {weakAreas.map((area, i) => (
              <View key={i} style={{ gap: spacing.xs, paddingVertical: spacing.xs }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <Surface
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: radius.full,
                        backgroundColor: area.color + '15',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...typography.labelSmall, color: area.color, fontWeight: '700' }}>{i + 1}</Text>
                    </Surface>
                    <View>
                      <Text style={{ ...typography.bodyMedium, color: colors.text }}>{area.topic}</Text>
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{area.subject}</Text>
                    </View>
                  </View>
                  <Text style={{ ...typography.titleMedium, color: area.color, fontWeight: '700' }}>{area.accuracy}%</Text>
                </View>
                <ProgressBar progress={area.accuracy / 100} color={area.color} style={{ height: 6 }} />
              </View>
            ))}
            <Button
              mode="text"
              onPress={() => navigation.navigate('SubjectAnalysis', { subjectId: 'math' })}
              style={{ marginTop: spacing.sm }}
            >
              <Text style={{ ...typography.labelMedium, color: colors.primary }}>View All Weak Areas →</Text>
            </Button>
          </View>
        </Card>

        {/* Strong Areas */}
        <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <MaterialCommunityIcons name="star-circle" size={24} color={colors.success} />
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Strengths</Text>
            </View>
            {strongAreas.map((area, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <MaterialCommunityIcons name="check-circle" size={20} color={area.color} />
                  <View>
                    <Text style={{ ...typography.bodyMedium, color: colors.text }}>{area.topic}</Text>
                    <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{area.subject}</Text>
                  </View>
                </View>
                <Text style={{ ...typography.titleMedium, color: area.color, fontWeight: '700' }}>{area.accuracy}%</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={{ gap: spacing.md }}>
          <ActionCard
            icon="chart-line"
            title="Test-wise Analysis"
            description="Detailed breakdown of each test"
            color={colors.primary}
            onPress={() => navigation.navigate('TestAnalysis', { testId: 'latest' })}
            colors={colors}
          />
          <ActionCard
            icon="book-multiple"
            title="Subject Analysis"
            description="Topic-wise performance across subjects"
            color={colors.secondary}
            onPress={() => navigation.navigate('SubjectAnalysis', { subjectId: 'physics' })}
            colors={colors}
          />
          <ActionCard
            icon="brain"
            title="AI Insights"
            description="Personalized recommendations & predictions"
            color={colors.tertiary}
            onPress={() => navigation.navigate('PerformanceInsights')}
            colors={colors}
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
};

interface ActionCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
  onPress: () => void;
  colors: any;
}

const ActionCard: React.FC<ActionCardProps> = ({ icon, title, description, color, onPress, colors }) => (
  <TouchableOpacity onPress={onPress} style={{ backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, ...elevation.level1 }}>
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      <Surface
        style={{
          width: 48,
          height: 48,
          borderRadius: radius.full,
          backgroundColor: color + '15',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </Surface>
      <View style={{ flex: 1, gap: spacing.xs }}>
        <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{title}</Text>
        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{description}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
    </View>
  </TouchableOpacity>
);

import { TouchableOpacity } from 'react-native';

export default AnalysisDashboardScreen;