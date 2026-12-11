import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Card,
  Title,
  Chip,
  Button,
  Surface,
  Snackbar,
  FAB,
  TextInput,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PracticeListScreenNavigationProp {
  navigate: (screen: 'PracticeDetail', params: { practiceId: string }) => void;
}

interface PracticeTest {
  id: string;
  name: string;
  type: 'practice' | 'mock' | 'topic';
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  questionsCount: number;
  attempted?: boolean;
  score?: number;
  thumbnail?: string;
}

const PracticeListScreen: React.FC = () => {
  const navigation = useNavigation<PracticeListScreenNavigationProp>();
  const { colors } = useThemeStore();
  const [practices, setPractices] = useState<PracticeTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'Physics' | 'Chemistry' | 'Mathematics'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));

  const mockPractices: PracticeTest[] = Array.from({ length: 20 }, (_, i) => ({
    id: `prac${i + 1}`,
    name: `${['Physics', 'Chemistry', 'Mathematics'][i % 3]} - ${['Mechanics', 'Organic', 'Calculus', 'Electrostatics', 'Thermodynamics', 'Algebra'][i % 6]} Practice`,
    type: i % 3 === 0 ? 'practice' : i % 3 === 1 ? 'topic' : 'mock',
    subject: ['Physics', 'Chemistry', 'Mathematics'][i % 3],
    topic: ['Mechanics', 'Organic', 'Calculus', 'Electrostatics', 'Thermodynamics', 'Algebra'][i % 6],
    difficulty: ['easy', 'medium', 'hard'][i % 3] as const,
    duration: [30, 45, 60, 90][i % 4],
    questionsCount: [15, 20, 25, 30][i % 4],
    attempted: i % 4 === 0,
    score: i % 4 === 0 ? Math.floor(Math.random() * 50) + 50 : undefined,
  }));

  const fetchPractices = () => {
    setPractices(mockPractices);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchPractices();
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const filteredPractices = practices.filter((p) => {
    const subjectMatch = selectedSubject === 'all' || p.subject === selectedSubject;
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return subjectMatch && searchMatch;
  });

  const formatDuration = (minutes: number) => `${minutes} min`;

  const handlePracticePress = (practice: PracticeTest) => {
    navigation.navigate('PracticeDetail', { practiceId: practice.id });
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
        <Title style={{ color: colors.text, ...typography.headlineMedium, marginBottom: spacing.md }}>Practice Tests</Title>
        
        {/* Search */}
        <TextInput
          mode="outlined"
          placeholder="Search practice tests..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{ marginBottom: spacing.md }}
          textInputProps={{ autoCapitalize: 'none' }}
        />

        {/* Subject Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
          {['all', 'Physics', 'Chemistry', 'Mathematics'].map((sub) => (
            <Chip
              key={sub}
              mode="filter"
              selected={selectedSubject === sub}
              onPress={() => setSelectedSubject(sub as any)}
              style={{ marginRight: spacing.xs }}
            >
              {sub === 'all' ? 'All' : sub}
            </Chip>
          ))}
        </ScrollView>
      </Surface>

      {/* List */}
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchPractices} colors={[colors.primary]} />
        }
        contentContainerStyle={{
          padding: spacing.md,
          paddingBottom: spacing.xxxl + 100,
        }}
      >
        <Animated.View
          style={{
            opacity: animValue,
            transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          }}
        >
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <PracticeCardSkeleton key={i} colors={colors} />
            ))
          ) : filteredPractices.length === 0 ? (
            <EmptyState
              icon="book-search-outline"
              title="No practice tests found"
              description="Try changing filters or search terms"
              colors={colors}
            />
          ) : (
            filteredPractices.map((practice, index) => (
              <PracticeCard
                key={practice.id}
                practice={practice}
                index={index}
                onPress={() => handlePracticePress(practice)}
                colors={colors}
                DifficultyColors={DifficultyColors}
                TypeConfig={TypeConfig}
              />
            ))
          )}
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

interface PracticeCardProps {
  practice: PracticeTest;
  index: number;
  onPress: () => void;
  colors: any;
  DifficultyColors: any;
  TypeConfig: any;
}

const PracticeCard: React.FC<PracticeCardProps> = ({
  practice,
  index,
  onPress,
  colors,
  DifficultyColors,
  TypeConfig,
}) => {
  const typeConfig = TypeConfig[practice.type];
  const diffColors = DifficultyColors[practice.difficulty];

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        marginBottom: spacing.md,
        borderRadius: radius.lg,
        backgroundColor: colors.surface,
        ...elevation.level1,
      }}
    >
      <View style={{ padding: spacing.md, gap: spacing.md }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
              <Chip
                mode="assist"
                style={{ backgroundColor: typeConfig.color + '15', height: 24 }}
                textStyle={{ color: typeConfig.color }}
              >
                <MaterialCommunityIcons name={typeConfig.icon} size={14} color={typeConfig.color} style={{ marginRight: 4 }} />
                {typeConfig.label}
              </Chip>
              <Chip
                mode="assist"
                style={{ backgroundColor: diffColors.bg, height: 24 }}
                textStyle={{ color: diffColors.text }}
              >
                {practice.difficulty.charAt(0).toUpperCase() + practice.difficulty.slice(1)}
              </Chip>
            </View>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{practice.name}</Text>
            <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
              {practice.subject} • {practice.topic}
            </Text>
          </View>
          {practice.attempted && practice.score !== undefined && (
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ ...typography.titleMedium, color: colors.success, fontWeight: '700' }}>
                {practice.score}%
              </Text>
              <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>Scored</Text>
            </View>
          )}
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.xs }}>
          <InfoBadge icon="timer" text={formatDuration(practice.duration)} colors={colors} />
          <InfoBadge icon="help-circle" text={`${practice.questionsCount} Q`} colors={colors} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const InfoBadge: React.FC<{ icon: string; text: string; colors: any }> = ({ icon, text, colors }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
    <MaterialCommunityIcons name={icon} size={14} color={colors.textTertiary} />
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{text}</Text>
  </View>
);

const formatDuration = (minutes: number) => `${minutes} min`;

const PracticeCardSkeleton: React.FC<{ colors: any }> = ({ colors }) => (
  <Surface style={{ marginBottom: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
    <View style={{ padding: spacing.md }}>
      <View style={{ height: 20, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, marginBottom: spacing.xs, width: '60%' }} />
      <View style={{ height: 14, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, width: '40%' }} />
    </View>
  </Surface>
);

const EmptyState: React.FC<{ icon: string; title: string; description: string; colors: any }> = ({
  icon,
  title,
  description,
  colors,
}) => (
  <View style={{ padding: spacing.xxxl, alignItems: 'center', gap: spacing.md }}>
    <Surface
      style={{
        width: 80,
        height: 80,
        borderRadius: radius.xl,
        backgroundColor: colors.surfaceContainer,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <MaterialCommunityIcons name={icon} size={40} color={colors.textTertiary} />
    </Surface>
    <Text style={{ ...typography.headlineSmall, color: colors.text, textAlign: 'center' }}>{title}</Text>
    <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, textAlign: 'center' }}>{description}</Text>
  </View>
);

import { TouchableOpacity } from 'react-native';

export default PracticeListScreen;