import React, { useEffect, useState, useCallback } from 'react';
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
  Subtitle,
  Paragraph,
  Chip,
  Button,
  Surface,
  List,
  Avatar,
  Snackbar,
  FAB,
  ProgressBar,
} from 'react-native-paper';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../../services/api';
import { TestsStackParamList } from '../../navigation/types';

interface TestsListScreenNavigationProp {
  navigate: (screen: 'TestDetail', params: { testId: string; testType: 'aits' | 'practice' | 'mock' }) => void;
}

interface AitsTest {
  id: string;
  name: string;
  description: string;
  date: string;
  duration: number;
  totalQuestions: number;
  totalMarks: number;
  subject: string;
  status: 'upcoming' | 'live' | 'completed' | 'missed';
  packageId: string;
}

const TestTypeConfig = {
  aits: { color: '#4A7C1E', label: 'AITS', icon: 'test-tube' },
  practice: { color: '#5A7C3E', label: 'Practice', icon: 'book-open-variant' },
  mock: { color: '#7C6A1E', label: 'Mock Test', icon: 'trophy' },
};

const StatusConfig = {
  upcoming: { color: '#4A7C1E', label: 'Upcoming', bgColor: '#D4F5A0' },
  live: { color: '#3E6B7C', label: 'Live Now', bgColor: '#D0E8F0' },
  completed: { color: '#2E7D32', label: 'Completed', bgColor: '#C8E6C9' },
  missed: { color: '#BA1A1A', label: 'Missed', bgColor: '#FFCDD2' },
};

const TestsListScreen: React.FC = () => {
  const navigation = useNavigation<TestsListScreenNavigationProp>();
  const { colors } = useThemeStore();
  const [tests, setTests] = useState<AitsTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'live' | 'completed'>('all');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));

  const fetchTests = useCallback(async () => {
    try {
      const data = await api.getAitsTestList('default');
      setTests(data);
    } catch (e) {
      setSnackbarMessage('Failed to load tests');
      setSnackbarVisible(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchTests();
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [fetchTests]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchTests();
  };

  const filteredTests = tests.filter((test) => {
    if (selectedFilter === 'all') return true;
    return test.status === selectedFilter;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const handleTestPress = (test: AitsTest) => {
    navigation.navigate('TestDetail', { testId: test.id, testType: 'aits' });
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Title style={{ color: colors.text, ...typography.headlineMedium }}>My Tests</Title>
            <Subtitle style={{ color: colors.textSecondary }}>AITS & Scheduled Tests</Subtitle>
          </View>
          <Chip
            mode="filter"
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={{ marginRight: spacing.xs }}
          >
            All
          </Chip>
          <Chip
            mode="filter"
            selected={selectedFilter === 'upcoming'}
            onPress={() => setSelectedFilter('upcoming')}
            style={{ marginRight: spacing.xs }}
          >
            Upcoming
          </Chip>
          <Chip
            mode="filter"
            selected={selectedFilter === 'completed'}
            onPress={() => setSelectedFilter('completed')}
          >
            Completed
          </Chip>
        </View>
      </Surface>

      {/* Test List */}
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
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
              <TestCardSkeleton key={i} colors={colors} />
            ))
          ) : filteredTests.length === 0 ? (
            <EmptyState
              icon="test-tube-off"
              title="No tests found"
              description={selectedFilter === 'all' ? 'No AITS tests scheduled yet' : `No ${selectedFilter} tests`}
              colors={colors}
            />
          ) : (
            filteredTests.map((test, index) => (
              <TestCard
                key={test.id}
                test={test}
                index={index}
                onPress={() => handleTestPress(test)}
                colors={colors}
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

const TestCard: React.FC<{
  test: AitsTest;
  index: number;
  onPress: () => void;
  colors: typeof import('../../theme/colors').lightColors;
}> = ({ test, index, onPress, colors }) => {
  const config = TestTypeConfig.aits;
  const statusConfig = StatusConfig[test.status];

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
      <View style={{ flexDirection: 'row', padding: spacing.md, gap: spacing.md }}>
        {/* Type Indicator */}
        <View
          style={{
            width: 4,
            borderTopLeftRadius: radius.lg,
            borderBottomLeftRadius: radius.lg,
            backgroundColor: config.color,
          }}
        />

        {/* Content */}
        <View style={{ flex: 1, gap: spacing.xs }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
                <Chip
                  mode="assist"
                  style={{
                    backgroundColor: config.color + '15',
                    height: 24,
                  }}
                  textStyle={{ color: config.color }}
                >
                  <MaterialCommunityIcons name={config.icon} size={14} color={config.color} style={{ marginRight: 4 }} />
                  {config.label}
                </Chip>
                <Chip
                  mode="assist"
                  style={{
                    backgroundColor: statusConfig.bgColor,
                    height: 24,
                  }}
                  textStyle={{ color: statusConfig.color }}
                >
                  {statusConfig.label}
                </Chip>
              </View>
              <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{test.name}</Text>
              <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{test.description}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.xs }}>
            <InfoBadge icon="calendar" text={formatDate(test.date)} colors={colors} />
            <InfoBadge icon="timer" text={formatDuration(test.duration)} colors={colors} />
            <InfoBadge icon="help-circle" text={`${test.totalQuestions} Q`} colors={colors} />
            <InfoBadge icon="star" text={`${test.totalMarks} Marks`} colors={colors} />
            <InfoBadge icon="book" text={test.subject} colors={colors} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const InfoBadge: React.FC<{ icon: string; text: string; colors: any }> = ({ icon, text, colors }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
    <MaterialCommunityIcons name={icon} size={14} color={colors.textTertiary} />
    <Text style={{ ...typography.labelSmall, color: colors.textSecondary }}>{text}</Text>
  </View>
);

const TestCardSkeleton: React.FC<{ colors: any }> = ({ colors }) => (
  <Surface style={{ marginBottom: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface, ...elevation.level1 }}>
    <View style={{ padding: spacing.md }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={{ width: '70%' }}>
          <View style={{ height: 20, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, marginBottom: spacing.xs, width: '60%' }} />
          <View style={{ height: 14, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, marginBottom: spacing.md, width: '40%' }} />
          <View style={{ height: 12, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, marginBottom: spacing.xs, width: '30%' }} />
          <View style={{ height: 12, borderRadius: radius.sm, backgroundColor: colors.outlineVariant, width: '50%' }} />
        </View>
        <View style={{ width: 24, height: 24, borderRadius: radius.sm, backgroundColor: colors.outlineVariant }} />
      </View>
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

export default TestsListScreen;