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
  Button,
  FAB,
  List,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface Handbook {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  thumbnail: string;
  subject: string;
  pages: number;
  isPurchased: boolean;
}

const HandbookScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [handbooks, setHandbooks] = useState<Handbook[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'purchased' | 'available'>('all');

  const mockHandbooks: Handbook[] = [
    { id: '1', name: 'JEE Main Physics Handbook', description: 'Complete physics formulae & concepts for JEE Main', price: 299, originalPrice: 499, thumbnail: '', subject: 'Physics', pages: 320, isPurchased: true },
    { id: '2', name: 'NEET Chemistry Handbook', description: 'Essential chemistry for NEET preparation', price: 349, originalPrice: 599, thumbnail: '', subject: 'Chemistry', pages: 280, isPurchased: true },
    { id: '3', name: 'JEE Advanced Mathematics', description: 'Advanced math problems & solutions', price: 399, originalPrice: 699, thumbnail: '', subject: 'Mathematics', pages: 350, isPurchased: false },
    { id: '4', name: 'Physics Formula Booklet', description: 'Quick revision formulae for all chapters', price: 199, originalPrice: 299, thumbnail: '', subject: 'Physics', pages: 120, isPurchased: false },
    { id: '5', name: 'Chemistry Reaction Mechanisms', description: 'Organic chemistry mechanisms explained', price: 249, originalPrice: 399, thumbnail: '', subject: 'Chemistry', pages: 180, isPurchased: false },
    { id: '6', name: 'Mathematics Shortcuts & Tricks', description: 'Speed math techniques for competitive exams', price: 149, originalPrice: 249, thumbnail: '', subject: 'Mathematics', pages: 150, isPurchased: false },
  ];

  useEffect(() => {
    setHandbooks(mockHandbooks);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const filteredHandbooks = handbooks.filter((h) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'purchased') return h.isPurchased;
    return !h.isPurchased;
  });

  const subjectColors = {
    Physics: '#4A7C1E',
    Chemistry: '#3E6B7C',
    Mathematics: '#7C6A1E',
  };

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
        <Title style={{ color: colors.text, ...typography.headlineMedium }}>Handbooks</Title>
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, flexWrap: 'wrap' }}>
          {['all', 'purchased', 'available'].map((filter) => (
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

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxxl }}>
        <Animated.View style={{ opacity: animValue, transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          {filteredHandbooks.length === 0 ? (
            <View style={{ padding: spacing.xxxl, alignItems: 'center', gap: spacing.md }}>
              <MaterialCommunityIcons name="book-open-outline" size={48} color={colors.textTertiary} />
              <Text style={{ ...typography.headlineSmall, color: colors.text }}>No handbooks found</Text>
            </View>
          ) : (
            filteredHandbooks.map((book) => {
              const subColor = subjectColors[book.subject as keyof typeof subjectColors] || colors.primary;
              return (
                <Card key={book.id} style={{ marginBottom: spacing.md, ...elevation.level1 }}>
                  <View style={{ flexDirection: 'row', padding: spacing.md, gap: spacing.md }}>
                    <Surface
                      style={{
                        width: 64,
                        height: 88,
                        borderRadius: radius.md,
                        backgroundColor: subColor + '15',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <MaterialCommunityIcons name="book-open" size={32} color={subColor} />
                    </Surface>
                    <View style={{ flex: 1, gap: spacing.xs, justifyContent: 'center' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                        <Chip
                          mode="assist"
                          style={{ backgroundColor: subColor + '15', height: 24 }}
                          textStyle={{ color: subColor }}
                        >
                          {book.subject}
                        </Chip>
                        {book.isPurchased && (
                          <Chip
                            mode="assist"
                            style={{ backgroundColor: colors.success + '15', height: 24 }}
                            textStyle={{ color: colors.success }}
                          >
                            <MaterialCommunityIcons name="check" size={14} color={colors.success} style={{ marginRight: 4 }} />
                            Owned
                          </Chip>
                        )}
                      </View>
                      <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{book.name}</Text>
                      <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{book.description}</Text>
                      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{book.pages} pages</Text>
                      </View>
                    </View>
                    <View style={{ alignItems: 'flex-end', justifyContent: 'center', gap: spacing.sm, minWidth: 80 }}>
                      {book.isPurchased ? (
                        <Button mode="contained" onPress={() => {}} buttonStyle={{ backgroundColor: colors.primary, borderRadius: radius.full }}>
                          <Text style={{ ...typography.labelMedium, color: colors.onPrimary }}>Read</Text>
                        </Button>
                      ) : (
                        <>
                          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs }}>
                            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '700' }}>₹{book.price}</Text>
                            <Text style={{ ...typography.bodySmall, color: colors.textTertiary, textDecorationLine: 'line-through' }}>₹{book.originalPrice}</Text>
                          </View>
                          <Button mode="outlined" onPress={() => {}} buttonStyle={{ borderColor: colors.primary, borderRadius: radius.full }}>
                            <Text style={{ ...typography.labelMedium, color: colors.primary }}>Buy</Text>
                          </Button>
                        </>
                      )}
                    </View>
                  </View>
                </Card>
              );
            })
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default HandbookScreen;