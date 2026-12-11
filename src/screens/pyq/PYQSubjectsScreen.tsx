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
  Chip,
  Surface,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PYQSubjectsScreenNavigationProp {
  navigate: (screen: 'PYQTopics', params: { subjectId: string; subjectName: string; color: string }) => void;
}

interface PyqSubject {
  id: string;
  name: string;
  icon: string;
  topicsCount: number;
  questionsCount: number;
  color: string;
}

const PYQSubjectsScreen: React.FC = () => {
  const navigation = useNavigation<PYQSubjectsScreenNavigationProp>();
  const { colors } = useThemeStore();
  const [subjects, setSubjects] = useState<PyqSubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));

  const mockSubjects: PyqSubject[] = [
    { id: 'phy', name: 'Physics', icon: 'atom', topicsCount: 28, questionsCount: 1247, color: '#4A7C1E' },
    { id: 'chem', name: 'Chemistry', icon: 'flask', topicsCount: 32, questionsCount: 1189, color: '#3E6B7C' },
    { id: 'math', name: 'Mathematics', icon: 'function', topicsCount: 25, questionsCount: 1056, color: '#7C6A1E' },
  ];

  useEffect(() => {
    setSubjects(mockSubjects);
    setLoading(false);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const handleSubjectPress = (subject: PyqSubject) => {
    navigation.navigate('PYQTopics', {
      subjectId: subject.id,
      subjectName: subject.name,
      color: subject.color,
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <Surface
        style={{
          padding: spacing.lg,
          paddingTop: spacing.xl,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.outlineVariant,
          ...elevation.level1,
        }}
      >
        <Title style={{ color: colors.text, ...typography.headlineMedium }}>Previous Year Questions</Title>
        <Subtitle style={{ color: colors.textSecondary }}>JEE Main, Advanced & NEET</Subtitle>
      </Surface>

      {/* Subject Grid */}
      <ScrollView
        contentContainerStyle={{
          padding: spacing.md,
          paddingBottom: spacing.xxxl,
        }}
      >
        <Animated.View
          style={{
            opacity: animValue,
            transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          }}
        >
          {subjects.map((subject, index) => (
            <TouchableOpacity
              key={subject.id}
              onPress={() => handleSubjectPress(subject)}
              style={{
                marginBottom: spacing.md,
                borderRadius: radius.lg,
                backgroundColor: colors.surface,
                ...elevation.level1,
              }}
            >
              <View style={{ flexDirection: 'row', padding: spacing.lg, gap: spacing.lg, alignItems: 'center' }}>
                <Surface
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: radius.xl,
                    backgroundColor: subject.color + '15',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MaterialCommunityIcons name={subject.icon} size={32} color={subject.color} />
                </Surface>
                <View style={{ flex: 1, gap: spacing.xs }}>
                  <Text style={{ ...typography.headlineSmall, color: colors.text, fontWeight: '600' }}>{subject.name}</Text>
                  <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                      <MaterialCommunityIcons name="book-open-page-variant" size={14} color={colors.textTertiary} />
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{subject.topicsCount} Topics</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                      <MaterialCommunityIcons name="help-circle" size={14} color={colors.textTertiary} />
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{subject.questionsCount.toLocaleString()} Questions</Text>
                    </View>
                  </View>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: colors.surfaceContainerHigh }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
};

import { TouchableOpacity } from 'react-native';

export default PYQSubjectsScreen;