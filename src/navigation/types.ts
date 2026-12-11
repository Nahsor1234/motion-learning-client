export type RootStackParamList = {
  Login: undefined;
  OTPVerification: { phone: string };
  PINSetup: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  Tests: undefined;
  Practice: undefined;
  PYQ: undefined;
  Analysis: undefined;
  Profile: undefined;
};

export type TestsStackParamList = {
  TestsList: undefined;
  TestDetail: { testId: string; testType: 'aits' | 'practice' | 'mock' };
  TestTaking: { sessionId: string; testId: string };
  TestResult: { testId: string; score: number };
};

export type PracticeStackParamList = {
  PracticeList: undefined;
  PracticeDetail: { practiceId: string };
  PracticeTaking: { sessionId: string; practiceId: string };
};

export type PYQStackParamList = {
  PYQSubjects: undefined;
  PYQTopics: { subjectId: string; subjectName: string; color: string };
  PYQPapers: { topicId: string; topicName: string };
  PYQTaking: { paperId: string };
};

export type AnalysisStackParamList = {
  AnalysisDashboard: undefined;
  TestAnalysis: { testId: string };
  SubjectAnalysis: { subjectId: string };
  PerformanceInsights: undefined;
};

export type ProfileStackParamList = {
  ProfileHome: undefined;
  MySchedule: undefined;
  MyNotes: undefined;
  Doubts: undefined;
  Referral: undefined;
  Settings: undefined;
  Handbook: undefined;
};