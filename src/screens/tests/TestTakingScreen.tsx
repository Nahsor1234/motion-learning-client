import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Button,
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  ProgressBar,
  Dialog,
  Snackbar,
  TextInput,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface TestTakingScreenRoute {
  params: { sessionId: string; testId: string };
}

interface TestTakingScreenNavigationProp {
  navigate: (screen: 'TestResult', params: { testId: string; score: number }) => void;
  goBack: () => void;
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

const TestTakingScreen: React.FC = () => {
  const navigation = useNavigation<TestTakingScreenNavigationProp>();
  const route = useRoute<TestTakingScreenRoute>();
  const { colors } = useThemeStore();
  const { sessionId, testId } = route.params;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(180 * 60); // 3 hours in seconds
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [animValue] = useState(new Animated.Value(0));
  const [sectionAnim, setSectionAnim] = useState(0);

  // Mock questions - would come from API
  const mockQuestions: Question[] = Array.from({ length: 75 }, (_, i) => ({
    id: `q${i + 1}`,
    question: `Sample question ${i + 1} for ${i % 3 === 0 ? 'Physics' : i % 3 === 1 ? 'Chemistry' : 'Mathematics'}. This is a sample question text that would be replaced by actual API data.`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: Math.floor(Math.random() * 4),
    explanation: 'This is the explanation for the correct answer.',
    subject: i % 3 === 0 ? 'Physics' : i % 3 === 1 ? 'Chemistry' : 'Mathematics',
    topic: 'Sample Topic',
    difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)] as const,
  }));

  useEffect(() => {
    setQuestions(mockQuestions);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.base,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    setSectionAnim((i + 1) % 3);
  }, []);

  // Timer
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
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleMarkReview = (questionId: string) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleGoToQuestion = (index: number) => {
    setCurrentIndex(index);
  };

  const handleSubmit = async () => {
    // Calculate score
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score += 4;
      } else if (answers[q.id] !== undefined) {
        score -= 1;
      }
    });

    setShowSubmitDialog(false);
    navigation.navigate('TestResult', { testId, score });
  };

  const handleAutoSubmit = () => {
    handleSubmit();
  };

  const handleExit = () => {
    setShowExitDialog(true);
  };

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  // Section calculation
  const questionsPerSection = 25;
  const currentSection = Math.floor(currentIndex / questionsPerSection);
  const sectionNames = ['Physics', 'Chemistry', 'Mathematics'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <Surface
        style={{
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.outlineVariant,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          ...elevation.level1,
        }}
      >
        <TouchableOpacity onPress={handleExit} hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}>
          <MaterialCommunityIcons name="close" size={28} color={colors.text} />
        </TouchableOpacity>

        <View style={{ flex: 1, alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Chip
              mode="assist"
              style={{ backgroundColor: colors.primaryContainer }}
              textStyle={{ color: colors.primary }}
            >
              {sectionNames[currentSection]}
            </Chip>
            <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>
              Question {currentIndex + 1} of {questions.length}
            </Text>
          </View>
          <ProgressBar progress={progress} color={colors.primary} style={{ width: '100%', marginTop: spacing.xs }} />
        </View>

        {/* Timer */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, backgroundColor: timeLeft < 300 ? colors.errorContainer : colors.primaryContainer, borderRadius: radius.full }}>
          <MaterialCommunityIcons name="timer" size={18} color={timeLeft < 300 ? colors.error : colors.primary} />
          <Text style={{ ...typography.titleMedium, color: timeLeft < 300 ? colors.error : colors.onPrimaryContainer, fontWeight: '700', fontFamily: 'monospace' }}>
            {formatTime(timeLeft)}
          </Text>
        </View>
      </Surface>

      {/* Question Area */}
      <ScrollView
        contentContainerStyle={{
          padding: spacing.md,
          paddingBottom: spacing.xxxl + 100,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{
            opacity: animValue,
            transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          }}
        >
          {currentQuestion && (
            <Card style={{ marginBottom: spacing.lg, ...elevation.level1 }}>
              <View style={{ padding: spacing.lg, gap: spacing.md }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
                  <Surface
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: radius.full,
                      backgroundColor: colors.primaryContainer,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...typography.labelMedium, color: colors.primary, fontWeight: '700' }}>
                      {currentIndex + 1}
                    </Text>
                  </Surface>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap', marginBottom: spacing.sm }}>
                      <Chip
                        mode="assist"
                        style={{ backgroundColor: colors.primaryContainer, height: 24 }}
                        textStyle={{ color: colors.primary }}
                      >
                        {currentQuestion.subject}
                      </Chip>
                      <Chip
                        mode="assist"
                        style={{ backgroundColor: colors.secondary + '15', height: 24 }}
                        textStyle={{ color: colors.secondary }}
                      >
                        {currentQuestion.topic}
                      </Chip>
                      <Chip
                        mode="assist"
                        style={{
                          backgroundColor:
                            currentQuestion.difficulty === 'easy'
                              ? colors.success + '15'
                              : currentQuestion.difficulty === 'medium'
                              ? colors.warning + '15'
                              : colors.error + '15',
                          height: 24,
                        }}
                        textStyle={{
                          color:
                            currentQuestion.difficulty === 'easy'
                              ? colors.success
                              : currentQuestion.difficulty === 'medium'
                              ? colors.warning
                              : colors.error,
                        }}
                      >
                        {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
                      </Chip>
                    </View>
                    <Text style={{ ...typography.bodyLarge, color: colors.text, lineHeight: 26 }}>
                      {currentQuestion.question}
                    </Text>
                  </View>
                </View>

                {/* Options */}
                <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
                  {currentQuestion.options.map((option, optIndex) => (
                    <TouchableOpacity
                      key={optIndex}
                      onPress={() => handleAnswer(currentQuestion.id, optIndex)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: spacing.md,
                        borderRadius: radius.md,
                        borderWidth: 1,
                        borderColor:
                          answers[currentQuestion.id] === optIndex
                            ? colors.primary
                            : colors.outlineVariant,
                        backgroundColor:
                          answers[currentQuestion.id] === optIndex
                            ? colors.primaryContainer
                            : colors.surface,
                        ...elevation.level0,
                      }}
                    >
                      <Surface
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: radius.full,
                          borderWidth: 2,
                          borderColor:
                            answers[currentQuestion.id] === optIndex
                              ? colors.primary
                              : colors.outline,
                          backgroundColor:
                            answers[currentQuestion.id] === optIndex
                              ? colors.primary
                              : 'transparent',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: spacing.md,
                        }}
                      >
                        {answers[currentQuestion.id] === optIndex && (
                          <MaterialCommunityIcons name="check" size={14} color={colors.onPrimary} />
                        )}
                      </Surface>
                      <Text style={{ ...typography.bodyMedium, color: colors.text, flex: 1 }}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Action Buttons */}
                <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.outlineVariant }}>
                  <Button
                    mode="outlined"
                    onPress={() => handleMarkReview(currentQuestion.id)}
                    style={{ flex: 1 }}
                    buttonStyle={{
                      backgroundColor: markedForReview.has(currentQuestion.id)
                        ? colors.warning + '15'
                        : 'transparent',
                      borderColor: markedForReview.has(currentQuestion.id) ? colors.warning : colors.outline,
                    }}
                  >
                    <Text style={{ color: markedForReview.has(currentQuestion.id) ? colors.warning : colors.text }}>
                      {markedForReview.has(currentQuestion.id) ? '✓ Marked' : 'Mark for Review'}
                    </Text>
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleNext}
                    disabled={currentIndex >= questions.length - 1}
                    style={{ flex: 1 }}
                    buttonStyle={{ backgroundColor: colors.primary }}
                  >
                    <Text style={{ color: colors.onPrimary }}>
                      {currentIndex >= questions.length - 1 ? 'Finish' : 'Next'}
                    </Text>
                  </Button>
                </View>
              </View>
            </Card>
          )}

          {/* Question Palette */}
          <Card style={{ ...elevation.level1 }}>
            <View style={{ padding: spacing.lg, gap: spacing.md }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm }}>
                <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>Question Palette</Text>
                <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                  {Object.keys(answers).length} answered • {markedForReview.size} marked • {questions.length - Object.keys(answers).length - markedForReview.size} unanswered
                </Text>
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {questions.map((q, i) => {
                  let bgColor = colors.outlineVariant;
                  let textColor = colors.text;
                  if (markedForReview.has(q.id)) {
                    bgColor = colors.warning + '30';
                    textColor = colors.warning;
                  } else if (answers[q.id] !== undefined) {
                    bgColor = colors.primaryContainer;
                    textColor = colors.primary;
                  } else if (i === currentIndex) {
                    bgColor = colors.primary;
                    textColor = colors.onPrimary;
                  }
                  return (
                    <TouchableOpacity
                      key={q.id}
                      onPress={() => handleGoToQuestion(i)}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: radius.md,
                        backgroundColor: bgColor,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: i === currentIndex ? 2 : 0,
                        borderColor: colors.primary,
                      }}
                    >
                      <Text style={{ ...typography.labelMedium, color: textColor, fontWeight: i === currentIndex ? '700' : '500' }}>
                        {i + 1}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>

      {/* Submit Dialog */}
      <Dialog visible={showSubmitDialog} onDismiss={() => setShowSubmitDialog(false)}>
        <Dialog.Title>Submit Test?</Dialog.Title>
        <Dialog.Content>
          <Paragraph>
            You have answered {Object.keys(answers).length} out of {questions.length} questions.
            {markedForReview.size > 0 && ` ${markedForReview.size} marked for review.`}
            Are you sure you want to submit?
          </Paragraph>
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={() => setShowSubmitDialog(false)}>
            Cancel
          </Button>
          <Button mode="contained" onPress={handleSubmit} buttonStyle={{ backgroundColor: colors.primary }}>
            Submit Test
          </Button>
        </Dialog.Actions>
      </Dialog>

      {/* Exit Dialog */}
      <Dialog visible={showExitDialog} onDismiss={() => setShowExitDialog(false)}>
        <Dialog.Title>Exit Test?</Dialog.Title>
        <Dialog.Content>
          <Paragraph>
            Your progress will be saved. You can resume this test later from the test list.
          </Paragraph>
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={() => setShowExitDialog(false)}>
            Cancel
          </Button>
          <Button mode="contained" onPress={() => navigation.goBack()} buttonStyle={{ backgroundColor: colors.error }}>
            Exit Test
          </Button>
        </Dialog.Actions>
      </Dialog>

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

export default TestTakingScreen;