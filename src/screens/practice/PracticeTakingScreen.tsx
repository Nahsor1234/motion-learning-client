import React, { useState, useEffect } from 'react';
import { useRoute } from '@react-navigation/native';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  Button,
  ProgressBar,
  Dialog,
  Snackbar,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface PracticeTakingScreenRoute {
  params: { sessionId: string; practiceId: string };
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const PracticeTakingScreen: React.FC = () => {
  const route = useRoute<PracticeTakingScreenRoute>();
  const { colors } = useThemeStore();
  const { sessionId, practiceId } = route.params;

  const [questions] = useState<Question[]>(Array.from({ length: 20 }, (_, i) => ({
    id: `q${i + 1}`,
    question: `Practice question ${i + 1} for Physics - Mechanics. This is a sample question.`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: Math.floor(Math.random() * 4),
    explanation: 'This is the explanation for the correct answer.',
    subject: 'Physics',
    topic: 'Mechanics',
    difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)] as const,
  })));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.base,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleMarkReview = (questionId: string) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const handleGoToQuestion = (index: number) => {
    setCurrentIndex(index);
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) score += 4;
      else if (answers[q.id] !== undefined) score -= 1;
    });
    const percentage = Math.round((score / (questions.length * 4)) * 100);
    setSnackbarMessage(`Practice complete! Score: ${percentage}%`);
    setSnackbarVisible(true);
    setShowSubmitDialog(false);
  };

  const handleAutoSubmit = () => {
    handleSubmit();
  };

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Surface style={{ paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', ...elevation.level1 }}>
        <TouchableOpacity onPress={() => setShowSubmitDialog(true)} hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}>
          <MaterialCommunityIcons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Chip mode="assist" style={{ backgroundColor: colors.primaryContainer }} textStyle={{ color: colors.primary }}>
              Physics - Mechanics
            </Chip>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>
              Question {currentIndex + 1} of {questions.length}
            </Text>
          </View>
          <ProgressBar progress={progress} color={colors.primary} style={{ width: '100%', marginTop: spacing.xs }} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, backgroundColor: timeLeft < 60 ? colors.errorContainer : colors.primaryContainer, borderRadius: radius.full }}>
          <MaterialCommunityIcons name="timer" size={18} color={timeLeft < 60 ? colors.error : colors.primary} />
          <Text style={{ ...typography.titleMedium, color: timeLeft < 60 ? colors.error : colors.onPrimaryContainer, fontWeight: '700', fontFamily: 'monospace' }}>
            {formatTime(timeLeft)}
          </Text>
        </View>
      </Surface>

      <ScrollView contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxxl + 100 }} keyboardShouldPersistTaps="handled">
        <Animated.View style={{ opacity: animValue, transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          {currentQuestion && (
            <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
              <View style={{ padding: spacing.lg, gap: spacing.md }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
                  <Surface style={{ width: 36, height: 36, borderRadius: radius.full, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ ...typography.labelMedium, color: colors.primary, fontWeight: '700' }}>{currentIndex + 1}</Text>
                  </Surface>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap', marginBottom: spacing.sm }}>
                      <Chip mode="assist" style={{ backgroundColor: colors.primaryContainer, height: 24 }} textStyle={{ color: colors.primary }}>
                        {currentQuestion.subject}
                      </Chip>
                      <Chip mode="assist" style={{ backgroundColor: colors.secondary + '15', height: 24 }} textStyle={{ color: colors.secondary }}>
                        {currentQuestion.topic}
                      </Chip>
                      <Chip mode="assist" style={{ backgroundColor: currentQuestion.difficulty === 'easy' ? colors.success + '15' : currentQuestion.difficulty === 'medium' ? colors.warning + '15' : colors.error + '15', height: 24 }} textStyle={{ color: currentQuestion.difficulty === 'easy' ? colors.success : currentQuestion.difficulty === 'medium' ? colors.warning : colors.error }}>
                        {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
                      </Chip>
                    </View>
                    <Text style={{ ...typography.bodyLarge, color: colors.text, lineHeight: 26 }}>{currentQuestion.question}</Text>
                  </View>
                </View>
                <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
                  {currentQuestion.options.map((option, optIndex) => (
                    <TouchableOpacity key={optIndex} onPress={() => handleAnswer(currentQuestion.id, optIndex)} style={{ flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: answers[currentQuestion.id] === optIndex ? colors.primary : colors.outlineVariant, backgroundColor: answers[currentQuestion.id] === optIndex ? colors.primaryContainer : colors.surface, ...elevation.level0 }}>
                      <Surface style={{ width: 24, height: 24, borderRadius: radius.full, borderWidth: 2, borderColor: answers[currentQuestion.id] === optIndex ? colors.primary : colors.outline, backgroundColor: answers[currentQuestion.id] === optIndex ? colors.primary : 'transparent', alignItems: 'center', justifyContent: 'center', marginRight: spacing.md }}>
                        {answers[currentQuestion.id] === optIndex && <MaterialCommunityIcons name="check" size={14} color={colors.onPrimary} />}
                      </Surface>
                      <Text style={{ ...typography.bodyMedium, color: colors.text, flex: 1 }}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.outlineVariant }}>
                  <Button mode="outlined" onPress={() => handleMarkReview(currentQuestion.id)} style={{ flex: 1 }} buttonStyle={{ backgroundColor: markedForReview.has(currentQuestion.id) ? colors.warning + '15' : 'transparent', borderColor: markedForReview.has(currentQuestion.id) ? colors.warning : colors.outline }}>
                    <Text style={{ color: markedForReview.has(currentQuestion.id) ? colors.warning : colors.text }}>{markedForReview.has(currentQuestion.id) ? '✓ Marked' : 'Mark for Review'}</Text>
                  </Button>
                  <Button mode="contained" onPress={handleNext} disabled={currentIndex >= questions.length - 1} style={{ flex: 1 }} buttonStyle={{ backgroundColor: colors.primary }}>
                    <Text style={{ color: colors.onPrimary }}>{currentIndex >= questions.length - 1 ? 'Finish' : 'Next'}</Text>
                  </Button>
                </View>
              </View>
            </Card>
          )}

          <Card style={{ ...elevation.level1 }}>
            <View style={{ padding: spacing.lg, gap: spacing.md }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}>
                <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Question Palette</Text>
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>{Object.keys(answers).length} answered • {markedForReview.size} marked • {questions.length - Object.keys(answers).length - markedForReview.size} unanswered</Text>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {questions.map((q, i) => {
                  let bgColor = colors.outlineVariant;
                  let textColor = colors.text;
                  if (markedForReview.has(q.id)) { bgColor = colors.warning + '30'; textColor = colors.warning; }
                  else if (answers[q.id] !== undefined) { bgColor = colors.primaryContainer; textColor = colors.primary; }
                  else if (i === currentIndex) { bgColor = colors.primary; textColor = colors.onPrimary; }
                  return (
                    <TouchableOpacity key={q.id} onPress={() => handleGoToQuestion(i)} style={{ width: 36, height: 36, borderRadius: radius.md, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center', borderWidth: i === currentIndex ? 2 : 0, borderColor: colors.primary }}>
                      <Text style={{ ...typography.labelMedium, color: textColor, fontWeight: i === currentIndex ? '700' : '500' }}>{i + 1}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>

      <Dialog visible={showSubmitDialog} onDismiss={() => setShowSubmitDialog(false)}>
        <Dialog.Title>Submit Practice?</Dialog.Title>
        <Dialog.Content><Paragraph>You have answered {Object.keys(answers).length} out of {questions.length} questions. Submit now?</Paragraph></Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={() => setShowSubmitDialog(false)}>Cancel</Button>
          <Button mode="contained" onPress={handleSubmit} buttonStyle={{ backgroundColor: colors.primary }}>Submit</Button>
        </Dialog.Actions>
      </Dialog>

      <Snackbar visible={snackbarVisible} onDismiss={() => setSnackbarVisible(false)} duration={4000} style={{ backgroundColor: colors.surfaceContainerHigh }}>{snackbarMessage}</Snackbar>
    </View>
  );
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export default PracticeTakingScreen;