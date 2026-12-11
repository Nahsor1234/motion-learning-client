import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://learning.motion.ac.in/motioneducation/api/v1';

class ApiService {
  private client: AxiosInstance;
  private authToken: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.setupInterceptors();
    this.loadToken();
  }

  private setupInterceptors() {
    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      async (config) => {
        if (this.authToken) {
          config.headers.Authorization = `Bearer ${this.authToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle errors
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired, clear and redirect to login
          await this.clearAuth();
        }
        return Promise.reject(error);
      }
    );
  }

  private async loadToken() {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      if (token) {
        this.authToken = token;
      }
    } catch (e) {
      console.warn('Failed to load auth token:', e);
    }
  }

  private async saveToken(token: string) {
    try {
      await AsyncStorage.setItem('auth_token', token);
      this.authToken = token;
    } catch (e) {
      console.warn('Failed to save auth token:', e);
    }
  }

  private async clearAuth() {
    try {
      await AsyncStorage.removeItem('auth_token');
      this.authToken = null;
    } catch (e) {
      console.warn('Failed to clear auth:', e);
    }
  }

  setAuthToken(token: string) {
    this.saveToken(token);
  }

  clearAuthToken() {
    this.clearAuth();
  }

  isAuthenticated(): boolean {
    return !!this.authToken;
  }

  // Auth endpoints
  async sendOtp(phone: string): Promise<{ success: boolean; message?: string }> {
    const response = await this.client.post('/auth/send-otp', { phone });
    return response.data;
  }

  async verifyOtp(phone: string, otp: string): Promise<{ token: string; user: User }> {
    const response = await this.client.post('/auth/verify-otp', { phone, otp });
    if (response.data.token) {
      await this.saveToken(response.data.token);
    }
    return response.data;
  }

  async verifyPin(pin: string): Promise<{ token: string; user: User }> {
    const response = await this.client.post('/sdk/auth/verify-pin', { pin });
    if (response.data.token) {
      await this.saveToken(response.data.token);
    }
    return response.data;
  }

  async logout(): Promise<void> {
    await this.clearAuth();
  }

  // Test endpoints
  async getAitsTestList(packageId: string): Promise<AitsTest[]> {
    const response = await this.client.get('/aits_test_list', {
      params: { package_id: packageId },
    });
    return response.data;
  }

  async getAitsSyllabus(): Promise<SyllabusItem[]> {
    const response = await this.client.get('/get/aits/syllabus');
    return response.data;
  }

  async getPracticeList(category?: string): Promise<PracticeTest[]> {
    const response = await this.client.get('/practice_testlist', {
      params: { homepage_ur: category },
    });
    return response.data;
  }

  async getPyqTopicwiseList(): Promise<PyqTopic[]> {
    const response = await this.client.get('/pyq_topicwise_list');
    return response.data;
  }

  async getPyqSubjectwiseTopics(): Promise<PyqSubject[]> {
    const response = await this.client.get('/pyq_subjectwise_topicCards');
    return response.data;
  }

  async getPyqYearwisePapers(): Promise<PyqPaper[]> {
    const response = await this.client.get('/pyq_yearwise_paper');
    return response.data;
  }

  async getTestWiseAnalysis(testId: string): Promise<TestAnalysis> {
    const response = await this.client.get('/testWiseAnalysis', {
      params: { test_id: testId },
    });
    return response.data;
  }

  async getSubjectWiseAnalysis(): Promise<SubjectAnalysis[]> {
    const response = await this.client.get('/subjectWiseAnalysis');
    return response.data;
  }

  async getTopicWiseComparison(testId: string): Promise<TopicComparison[]> {
    const response = await this.client.get('/topicWiseComparison', {
      params: { test_id: testId },
    });
    return response.data;
  }

  async getPerformanceInsights(): Promise<PerformanceInsights> {
    const response = await this.client.get('/getPerformanceInsights');
    return response.data;
  }

  async getAnalyticsReport(): Promise<AnalyticsReport> {
    const response = await this.client.get('/getAnalyticsReport');
    return response.data;
  }

  async getExamSummary(testId: string): Promise<ExamSummary> {
    const response = await this.client.get('/exam_summary', {
      params: { test_id: testId },
    });
    return response.data;
  }

  async startPractice(topicName: string): Promise<PracticeSession> {
    const response = await this.client.get('/get/start_practice', {
      params: { topic_name: topicName },
    });
    return response.data;
  }

  // Practice test list with thumbnails
  async getPracticeThumbnails(): Promise<PracticeThumbnail[]> {
    const response = await this.client.get('/practice/list-thumbnail');
    return response.data;
  }

  // User data
  async getUserProfile(): Promise<UserProfile> {
    const response = await this.client.get('/user/profile');
    return response.data;
  }

  async getMySchedule(): Promise<ScheduleItem[]> {
    const response = await this.client.get('/myschedule');
    return response.data;
  }

  async getMyNotes(videoId?: string): Promise<Note[]> {
    const response = await this.client.get('/mynoteslist', {
      params: { video_id: videoId },
    });
    return response.data;
  }

  // Doubts
  async getDoubtHistory(): Promise<Doubt[]> {
    const response = await this.client.get('/doubt/history');
    return response.data;
  }

  async getDoubtOverview(): Promise<DoubtOverview> {
    const response = await this.client.get('/doubt/overview');
    return response.data;
  }

  // Referral
  async getReferralData(): Promise<ReferralData> {
    const response = await this.client.get('/get/referral/data');
    return response.data;
  }

  async getReferralCashRewards(): Promise<CashReward[]> {
    const response = await this.client.get('/referral/cashreward/list');
    return response.data;
  }

  // Coins
  async getCoinRedeemRewards(): Promise<RewardItem[]> {
    const response = await this.client.get('/coin/redeem/rewardItem');
    return response.data;
  }

  // Streak
  async getDayWiseStreak(): Promise<StreakData> {
    const response = await this.client.get('/getDayWiseStreak');
    return response.data;
  }

  async getStreakIn(): Promise<StreakInfo> {
    const response = await this.client.get('/getStreakIn');
    return response.data;
  }

  // Live classes
  async getLiveVideos(): Promise<LiveVideo[]> {
    const response = await this.client.get('/get/live/video');
    return response.data;
  }

  // Handbook
  async getHandbookList(): Promise<Handbook[]> {
    const response = await this.client.get('/get_handbook_list');
    return response.data;
  }

  async getHandbookDetails(productId: string): Promise<HandbookDetails> {
    const response = await this.client.get('/get_handbook_details', {
      params: { product_id: productId },
    });
    return response.data;
  }
}

// Types
export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  enrolledCourses?: string[];
}

export interface AitsTest {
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

export interface SyllabusItem {
  id: string;
  subject: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  name: string;
  weightage: number;
  questionsCount: number;
}

export interface PracticeTest {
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

export interface PyqTopic {
  id: string;
  name: string;
  subject: string;
  yearRange: string;
  questionsCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PyqSubject {
  id: string;
  name: string;
  icon: string;
  topicsCount: number;
  questionsCount: number;
  color: string;
}

export interface PyqPaper {
  id: string;
  year: number;
  subject: string;
  paperType: 'main' | 'advanced' | 'neet';
  questionsCount: number;
  downloadUrl: string;
}

export interface TestAnalysis {
  testId: string;
  totalScore: number;
  maxScore: number;
  percentile: number;
  rank: number;
  subjectWise: SubjectScore[];
  topicWise: TopicScore[];
  timeAnalysis: TimeAnalysis;
  comparison: PeerComparison;
}

export interface SubjectScore {
  subject: string;
  score: number;
  maxScore: number;
  accuracy: number;
  timeSpent: number;
}

export interface TopicScore {
  topic: string;
  subject: string;
  score: number;
  maxScore: number;
  accuracy: number;
  questionsAttempted: number;
  questionsTotal: number;
}

export interface TimeAnalysis {
  totalTime: number;
  averagePerQuestion: number;
  fastestSubject: string;
  slowestSubject: string;
  timeDistribution: { range: string; count: number }[];
}

export interface PeerComparison {
  yourScore: number;
  averageScore: number;
  top10Average: number;
  topperScore: number;
}

export interface SubjectAnalysis {
  subject: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  accuracy: number;
  strongTopics: string[];
  weakTopics: string[];
  recommendedHours: number;
}

export interface TopicComparison {
  topic: string;
  yourAccuracy: number;
  averageAccuracy: number;
  top10Accuracy: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PerformanceInsights {
  overallScore: number;
  trend: 'improving' | 'stable' | 'declining';
  strongAreas: string[];
  weakAreas: string[];
  studyRecommendations: string[];
  predictedRank: number;
}

export interface AnalyticsReport {
  period: string;
  testsTaken: number;
  totalTime: number;
  averageScore: number;
  bestScore: number;
  subjectBreakdown: SubjectBreakdown[];
  weeklyProgress: WeeklyProgress[];
}

export interface SubjectBreakdown {
  subject: string;
  testsTaken: number;
  averageAccuracy: number;
  timeSpent: number;
  improvement: number;
}

export interface WeeklyProgress {
  week: string;
  testsTaken: number;
  averageScore: number;
  hoursStudied: number;
}

export interface ExamSummary {
  testId: string;
  testName: string;
  date: string;
  duration: number;
  yourScore: number;
  maxScore: number;
  rank: number;
  percentile: number;
  subjectWise: SubjectScore[];
  solutions: Solution[];
}

export interface Solution {
  questionId: string;
  question: string;
  correctAnswer: string;
  yourAnswer: string;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PracticeSession {
  sessionId: string;
  topic: string;
  questions: PracticeQuestion[];
  timeLimit: number;
}

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PracticeThumbnail {
  id: string;
  name: string;
  subject: string;
  thumbnail: string;
  duration: number;
  questionsCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  enrolledPackages: EnrolledPackage[];
  streakDays: number;
  totalTests: number;
  averageScore: number;
}

export interface EnrolledPackage {
  id: string;
  name: string;
  type: 'aits' | 'pyq' | 'practice' | 'mock';
  expiryDate: string;
  status: 'active' | 'expired' | 'upcoming';
}

export interface ScheduleItem {
  id: string;
  title: string;
  type: 'class' | 'test' | 'doubt' | 'live';
  date: string;
  time: string;
  duration: number;
  subject?: string;
  topic?: string;
  status: 'upcoming' | 'live' | 'completed' | 'missed';
}

export interface Note {
  id: string;
  videoId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface Doubt {
  id: string;
  subject: string;
  topic: string;
  question: string;
  answer?: string;
  status: 'pending' | 'answered' | 'closed';
  askedAt: string;
  answeredAt?: string;
}

export interface DoubtOverview {
  total: number;
  pending: number;
  answered: number;
  bySubject: { subject: string; count: number }[];
}

export interface ReferralData {
  code: string;
  totalReferrals: number;
  successfulReferrals: number;
  earnings: number;
  referralLink: string;
}

export interface CashReward {
  id: string;
  amount: number;
  date: string;
  status: 'pending' | 'credited' | 'failed';
  referralCode: string;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  coinsRequired: number;
  icon: string;
  category: string;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  dailyData: { date: string; maintained: boolean }[];
}

export interface StreakInfo {
  streakDays: number;
  nextMilestone: number;
  rewards: { milestone: number; reward: string }[];
}

export interface LiveVideo {
  id: string;
  title: string;
  subject: string;
  topic: string;
  faculty: string;
  scheduledAt: string;
  duration: number;
  status: 'upcoming' | 'live' | 'completed';
  thumbnail: string;
  viewCount: number;
}

export interface Handbook {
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

export interface HandbookDetails extends Handbook {
  chapters: Chapter[];
  samplePages: string[];
}

export interface Chapter {
  id: string;
  name: string;
  pages: number;
  topics: string[];
}

export default new ApiService();