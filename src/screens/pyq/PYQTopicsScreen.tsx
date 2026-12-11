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
  Chip,
  Surface,
  Button,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PYQTopicsScreenRoute {
  params: { subjectId: string; subjectName: string; color: string };
}

interface PyqTopic {
  id: string;
  name: string;
  yearRange: string;
  questionsCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

const PYQTopicsScreen: React.FC = () => {
  const route = useRoute<PYQTopicsScreenRoute>();
  const { colors } = useThemeStore();
  const { subjectId, subjectName, color } = route.params;
  const [animValue] = useState(new Animated.Value(0));
  const [topics, setTopics] = useState<PyqTopic[]>([]);

  const mockTopics: PyqTopic[] = Array.from({ length: 15 }, (_, i) => ({
    id: `topic${i + 1}`,
    name: ['Mechanics', 'Electrostatics', 'Thermodynamics', 'Optics', 'Modern Physics', 'Electrodynamics', 'Semiconductors', 'Waves', 'Magnetism', 'AC Circuits', 'EM Waves', 'Ray Optics', 'Wave Optics', 'Atomic Physics', 'Nuclear Physics'][i],
    yearRange: `${2010 + Math.floor(Math.random() * 10)}-2023`,
    questionsCount: Math.floor(Math.random() * 50) + 20,
    difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)] as const,
  }));

  const DifficultyColors = {
    easy: { bg: colors.success + '15', text: colors.success },
    medium: { bg: colors.warning + '15', text: colors.warning },
    hard: { bg: colors.error + '15', text: colors.error },
  };

  useEffect(() => {
    setTopics(mockTopics);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handleTopicPress = (topic: PyqTopic) => {
    // Navigate to papers screen
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Surface style={{ padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: color, borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl, ...elevation.level1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm }}>
          <TouchableOpacity onPress={() => {}} hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}>
            <MaterialCommunityIcons name="chevron-left" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Title style={{ color: "#FFFFFF", ...typography.headlineMedium }}>{subjectName}</Title>
            <Paragraph style={{ color: "rgba(255,255,255,0.9)" }}>Previous Year Questions</Paragraph>
          </View>
        </View>
      </Surface>

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxxl }}>
        <Animated.View style={{ opacity: animValue, transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          {topics.map((topic, index) => {
            const diffColors = DifficultyColors[topic.difficulty];
            return (
              <TouchableOpacity key={topic.id} onPress={() => handleTopicPress(topic)} style={{ marginBottom: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
                <View style={{ flexDirection: 'row', padding: spacing.md, gap: spacing.md }}>
                  <Surface style={{ width: 56, height: 56, borderRadius: radius.xl, backgroundColor: color + '15', alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name="book-open-page-variant" size={28} color={color} />
                  </Surface>
                  <View style={{ flex: 1, gap: spacing.xs }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
                      <Chip mode="assist" style={{ backgroundColor: color + '15', height: 24 }} textStyle={{ color: color }}>
                        {subjectName}
                      </Chip>
                      <Chip mode="assist" style={{ backgroundColor: diffColors.bg, height: 24 }} textStyle={{ color: diffColors.text }}>
                        {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)}
                      </Chip>
                    </View>
                    <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{topic.name}</Text>
                    <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <MaterialCommunityIcons name="calendar" size={14} color={colors.textTertiary} />
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{topic.yearRange}</Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <MaterialCommunityIcons name="help-circle" size={14} color={colors.textTertiary} />
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{topic.questionsCount} Questions</Text>
                      </View>
                    </View>
                  </View>
                  <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
                </View>
              </TouchableOpacity>
            );
          })}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default PYQTopicsScreen;