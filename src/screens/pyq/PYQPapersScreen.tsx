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

interface PYQPapersScreenRoute {
  params: { topicId: string; topicName: string };
}

interface PyqPaper {
  id: string;
  year: number;
  exam: 'JEE Main' | 'JEE Advanced' | 'NEET';
  shift?: string;
  questionsCount: number;
  solved: boolean;
}

const PYQPapersScreen: React.FC = () => {
  const route = useRoute<PYQPapersScreenRoute>();
  const { colors } = useThemeStore();
  const { topicId, topicName } = route.params;
  const [animValue] = useState(new Animated.Value(0));
  const [papers, setPapers] = useState<PyqPaper[]>([]);

  const mockPapers: PyqPaper[] = [
    { id: '1', year: 2023, exam: 'JEE Main', shift: 'Shift 1', questionsCount: 8, solved: true },
    { id: '2', year: 2023, exam: 'JEE Main', shift: 'Shift 2', questionsCount: 7, solved: false },
    { id: '3', year: 2022, exam: 'JEE Main', shift: 'Shift 1', questionsCount: 8, solved: true },
    { id: '4', year: 2022, exam: 'JEE Main', shift: 'Shift 2', questionsCount: 8, solved: true },
    { id: '5', year: 2021, exam: 'JEE Main', shift: 'Shift 1', questionsCount: 9, solved: false },
    { id: '6', year: 2021, exam: 'JEE Main', shift: 'Shift 2', questionsCount: 8, solved: true },
    { id: '7', year: 2023, exam: 'JEE Advanced', shift: 'Paper 1', questionsCount: 6, solved: false },
    { id: '8', year: 2023, exam: 'JEE Advanced', shift: 'Paper 2', questionsCount: 6, solved: true },
    { id: '9', year: 2022, exam: 'JEE Advanced', shift: 'Paper 1', questionsCount: 7, solved: false },
    { id: '10', year: 2021, exam: 'NEET', shift: undefined, questionsCount: 10, solved: true },
  ];

  const examColors = {
    'JEE Main': '#4A7C1E',
    'JEE Advanced': '#3E6B7C',
    'NEET': '#7C6A1E',
  };

  useEffect(() => {
    setPapers(mockPapers);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handlePaperPress = (paper: PyqPaper) => {
    // Navigate to taking screen
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Surface style={{ padding: spacing.lg, paddingTop: spacing.xl, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant, ...elevation.level1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <TouchableOpacity onPress={() => {}} hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}>
            <MaterialCommunityIcons name="chevron-left" size={28} color={colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Title style={{ color: colors.text, ...typography.headlineMedium }}>{topicName}</Title>
            <Paragraph style={{ color: colors.textSecondary }}>Previous Year Papers</Paragraph>
          </View>
        </View>
      </Surface>

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxxl }}>
        <Animated.View style={{ opacity: animValue, transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          {papers.map((paper, index) => {
            const examColor = examColors[paper.exam];
            return (
              <TouchableOpacity key={paper.id} onPress={() => handlePaperPress(paper)} style={{ marginBottom: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
                <View style={{ flexDirection: 'row', padding: spacing.md, gap: spacing.md }}>
                  <Surface style={{ width: 48, height: 48, borderRadius: radius.full, backgroundColor: examColor + '15', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ ...typography.labelMedium, color: examColor, fontWeight: '700' }}>{paper.year}</Text>
                  </Surface>
                  <View style={{ flex: 1, gap: spacing.xs }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
                      <Chip mode="assist" style={{ backgroundColor: examColor + '15', height: 24 }} textStyle={{ color: examColor }}>
                        {paper.exam}
                      </Chip>
                      {paper.shift && (
                        <Chip mode="assist" style={{ backgroundColor: colors.surfaceContainer, height: 24 }} textStyle={{ color: colors.textSecondary }}>
                          {paper.shift}
                        </Chip>
                      )}
                    </View>
                    <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>
                      {paper.exam} {paper.year} {paper.shift ? `(${paper.shift})` : ''}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <MaterialCommunityIcons name="help-circle" size={14} color={colors.textTertiary} />
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{paper.questionsCount} Questions</Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                        <MaterialCommunityIcons name={paper.solved ? 'check-circle' : 'clock'} size={14} color={paper.solved ? colors.success : colors.warning} />
                        <Text style={{ ...typography.bodySmall, color: paper.solved ? colors.success : colors.warning }}>
                          {paper.solved ? 'Solved' : 'Pending'}
                        </Text>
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

export default PYQPapersScreen;