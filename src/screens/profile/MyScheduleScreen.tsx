import React, { useState, useEffect } from 'react';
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
  List,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

const MyScheduleScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'completed'>('all');

  const mockSchedule = [
    { id: '1', title: 'JEE Main Physics - Mechanics', type: 'class' as const, date: '2026-12-12T10:00:00Z', time: '10:00 AM', duration: 120, subject: 'Physics', status: 'upcoming' as const },
    { id: '2', title: 'AITS Test - Full Syllabus', type: 'test' as const, date: '2026-12-15T10:00:00Z', time: '10:00 AM', duration: 180, subject: 'All', status: 'upcoming' as const },
    { id: '3', title: 'NEET Chemistry - Organic', type: 'class' as const, date: '2026-12-13T02:00:00Z', time: '2:00 PM', duration: 90, subject: 'Chemistry', status: 'upcoming' as const },
    { id: '4', title: 'Doubt Solving Session', type: 'doubt' as const, date: '2026-12-11T07:00:00Z', time: '7:00 PM', duration: 60, subject: 'Math', status: 'completed' as const },
  ];

  const filteredSchedule = mockSchedule.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.status === selectedFilter;
  });

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const typeConfig = {
    class: { icon: 'school', color: '#3E6B7C', label: 'Class' },
    test: { icon: 'test-tube', color: '#4A7C1E', label: 'Test' },
    doubt: { icon: 'help-circle', color: '#7C6A1E', label: 'Doubt' },
    live: { icon: 'video', color: '#BA1A1A', label: 'Live' },
  };

  const statusConfig = {
    upcoming: { bg: '#D4F5A0', text: '#4A7C1E', label: 'Upcoming' },
    live: { bg: '#D0E8F0', text: '#3E6B7C', label: 'Live Now' },
    completed: { bg: '#C8E6C9', text: '#2E7D32', label: 'Completed' },
    missed: { bg: '#FFCDD2', text: '#BA1A1A', label: 'Missed' },
  };

  const renderScheduleItem = (item: typeof mockSchedule[0], index: number) => {
    const config = typeConfig[item.type];
    const status = statusConfig[item.status];
    const date = new Date(item.date);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-IN', { month: 'short' });

    return (
      <Card key={item.id} style={{ marginBottom: spacing.md, ...elevation.level1 }}>
        <View style={{ flexDirection: 'row', padding: spacing.md, gap: spacing.md }}>
          <View style={{ alignItems: 'center', justifyContent: 'center', minWidth: 56, paddingHorizontal: spacing.sm }}>
            <Text style={{ ...typography.headlineMedium, color: colors.text, fontWeight: '700' }}>{day}</Text>
            <Text style={{ ...typography.labelSmall, color: colors.textSecondary, textTransform: 'uppercase' }}>{month}</Text>
          </View>
          <View style={{ flex: 1, gap: spacing.xs, paddingVertical: spacing.xs }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
              <Chip
                mode="assist"
                style={{ backgroundColor: config.color + '15', height: 24 }}
                textStyle={{ color: config.color }}
              >
                <MaterialCommunityIcons name={config.icon} size={14} color={config.color} style={{ marginRight: 4 }} />
                {config.label}
              </Chip>
              <Chip
                mode="assist"
                style={{ backgroundColor: status.bg, height: 24 }}
                textStyle={{ color: status.text }}
              >
                {status.label}
              </Chip>
            </View>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{item.title}</Text>
            <View style={{ flexDirection: 'row', gap: spacing.md }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <MaterialCommunityIcons name="clock" size={14} color={colors.textTertiary} />
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{item.time}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <MaterialCommunityIcons name="timer" size={14} color={colors.textTertiary} />
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{item.duration} min</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                <MaterialCommunityIcons name="book" size={14} color={colors.textTertiary} />
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{item.subject}</Text>
              </View>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
        </View>
      </Card>
    );
  };

  const renderEmptyState = () => (
    <View style={{ padding: spacing.xxxl, alignItems: 'center', gap: spacing.md }}>
      <MaterialCommunityIcons name="calendar-blank-outline" size={48} color={colors.textTertiary} />
      <Text style={{ ...typography.headlineSmall, color: colors.text }}>No scheduled items</Text>
      <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, textAlign: 'center' }}>
        {selectedFilter === 'all' ? 'No classes or tests scheduled' : `No ${selectedFilter} items`}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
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
        <Title style={{ color: colors.text, ...typography.headlineMedium }}>My Schedule</Title>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, flexWrap: 'wrap' }}>
          {['all', 'upcoming', 'completed'].map((filter) => (
            <Chip
              key={filter}
              mode="filter"
              selected={selectedFilter === filter}
              onPress={() => setSelectedFilter(filter as any)}
              style={{ marginRight: spacing.xs }}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Chip>
          ))}
        </View>
      </Surface>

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
          {filteredSchedule.length === 0 ? (
            renderEmptyState()
          ) : (
            filteredSchedule.map((item, index) => renderScheduleItem(item, index))
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default MyScheduleScreen;