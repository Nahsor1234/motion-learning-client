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
  Paragraph,
  Chip,
  Surface,
  Button,
  TextInput,
  FAB,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface Doubt {
  id: string;
  subject: string;
  topic: string;
  question: string;
  answer?: string;
  status: 'pending' | 'answered' | 'closed';
  askedAt: string;
  answeredAt?: string;
}

const DoubtsScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [doubts, setDoubts] = useState<Doubt[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'answered'>('all');
  const [showAskDoubt, setShowAskDoubt] = useState(false);
  const [newDoubtSubject, setNewDoubtSubject] = useState('Physics');
  const [newDoubtTopic, setNewDoubtTopic] = useState('');
  const [newDoubtQuestion, setNewDoubtQuestion] = useState('');

  const mockDoubts: Doubt[] = [
    { id: '1', subject: 'Physics', topic: 'Electrostatics', question: 'How to calculate electric field due to a dipole?', answer: 'The electric field at a point on the axial line of a dipole is E = (1/4πε₀) * (2p/r³)...', status: 'answered', askedAt: '2026-12-05', answeredAt: '2026-12-06' },
    { id: '2', subject: 'Chemistry', topic: 'Organic', question: 'What is the mechanism of Aldol condensation?', status: 'pending', askedAt: '2026-12-08' },
    { id: '3', subject: 'Mathematics', topic: 'Calculus', question: 'How to solve ∫ x²eˣ dx using integration by parts?', answer: 'Use integration by parts twice: ∫ x²eˣ dx = x²eˣ - 2∫ xeˣ dx = x²eˣ - 2(xeˣ - eˣ) + C = eˣ(x² - 2x + 2) + C', status: 'answered', askedAt: '2026-12-01', answeredAt: '2026-12-02' },
  ];

  useEffect(() => {
    setDoubts(mockDoubts);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const filteredDoubts = doubts.filter((d) => {
    if (selectedFilter === 'all') return true;
    return d.status === selectedFilter;
  });

  const statusConfig = {
    pending: { bg: '#FFF3E0', text: '#F57F17', label: 'Pending', icon: 'clock' },
    answered: { bg: '#E8F5E9', text: '#2E7D32', label: 'Answered', icon: 'check-circle' },
    closed: { bg: '#E0E0E0', text: '#757575', label: 'Closed', icon: 'close-circle' },
  };

  const subjectColors = {
    Physics: '#4A7C1E',
    Chemistry: '#3E6B7C',
    Mathematics: '#7C6A1E',
  };

  const handleAskDoubt = () => {
    if (!newDoubtQuestion.trim()) return;
    const newDoubt: Doubt = {
      id: Date.now().toString(),
      subject: newDoubtSubject,
      topic: newDoubtTopic,
      question: newDoubtQuestion,
      status: 'pending',
      askedAt: new Date().toISOString().split('T')[0],
    };
    setDoubts([newDoubt, ...doubts]);
    setShowAskDoubt(false);
    setNewDoubtQuestion('');
    setNewDoubtTopic('');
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
          <Title style={{ color: colors.text, ...typography.headlineMedium }}>Doubts</Title>
          <FAB
            small
            icon="plus"
            onPress={() => setShowAskDoubt(true)}
            style={{ backgroundColor: colors.primary }}
          />
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' }}>
          {['all', 'pending', 'answered'].map((filter) => (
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

      {showAskDoubt && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: spacing.lg, zIndex: 100 }}>
          <Card style={{ marginHorizontal: spacing.md, maxHeight: '80%', borderRadius: radius.xl }}>
            <View style={{ padding: spacing.lg, gap: spacing.md }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title style={{ color: colors.text }}>Ask a Doubt</Title>
                <TouchableOpacity onPress={() => setShowAskDoubt(false)}>
                  <MaterialCommunityIcons name="close" size={28} color={colors.text} />
                </TouchableOpacity>
              </View>
              <TextInput mode="outlined" label="Subject" value={newDoubtSubject} onChangeText={setNewDoubtSubject} style={{ marginBottom: spacing.md }} />
              <TextInput mode="outlined" label="Topic" value={newDoubtTopic} onChangeText={setNewDoubtTopic} style={{ marginBottom: spacing.md }} />
              <TextInput mode="outlined" label="Your Question" value={newDoubtQuestion} onChangeText={setNewDoubtQuestion} multiline style={{ minHeight: 120, marginBottom: spacing.md }} />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm }}>
                <Button mode="text" onPress={() => setShowAskDoubt(false)}>Cancel</Button>
                <Button mode="contained" onPress={handleAskDoubt} buttonStyle={{ backgroundColor: colors.primary }}>Post</Button>
              </View>
            </View>
          </Card>
        </View>
      )}

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxxl }}>
        <Animated.View style={{ opacity: animValue, transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          {filteredDoubts.length === 0 ? (
            <View style={{ padding: spacing.xxxl, alignItems: 'center', gap: spacing.md }}>
              <MaterialCommunityIcons name="help-circle-outline" size={48} color={colors.textTertiary} />
              <Text style={{ ...typography.headlineSmall, color: colors.text }}>No doubts found</Text>
              <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, textAlign: 'center' }}>
                {selectedFilter === 'all' ? 'Ask your first doubt!' : `No ${selectedFilter} doubts`}
              </Text>
            </View>
          ) : (
            filteredDoubts.map((doubt) => {
              const status = statusConfig[doubt.status];
              const subColor = subjectColors[doubt.subject as keyof typeof subjectColors] || colors.primary;
              return (
                <Card key={doubt.id} style={{ marginBottom: spacing.md, ...elevation.level1 }}>
                  <View style={{ padding: spacing.md, gap: spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <View style={{ flex: 1, gap: spacing.xs }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                          <Chip mode="assist" style={{ backgroundColor: subColor + '15', height: 24 }} textStyle={{ color: subColor }}>{doubt.subject}</Chip>
                          <Chip mode="assist" style={{ backgroundColor: status.bg, height: 24 }} textStyle={{ color: status.text }}>
                            <MaterialCommunityIcons name={status.icon} size={14} color={status.text} style={{ marginRight: 4 }} />
                            {status.label}
                          </Chip>
                        </View>
                        <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{doubt.question}</Text>
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>Topic: {doubt.topic} • Asked {doubt.askedAt}</Text>
                      </View>
                    </View>
                    {doubt.answer && (
                      <View style={{ marginTop: spacing.md, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surfaceContainer }}>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }}>
                          <MaterialCommunityIcons name="account-circle" size={20} color={colors.primary} />
                          <Text style={{ ...typography.bodyMedium, color: colors.text, lineHeight: 22, flex: 1 }}>{doubt.answer}</Text>
                        </View>
                        {doubt.answeredAt && (
                          <Text style={{ ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.xs, textAlign: 'right' }}>Answered {doubt.answeredAt}</Text>
                        )}
                      </View>
                    )}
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

const subjectColors = {
  Physics: '#4A7C1E',
  Chemistry: '#3E6B7C',
  Mathematics: '#7C6A1E',
};

export default DoubtsScreen;