export type JobRole =
  | 'Python Developer'
  | 'Java Developer'
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'Full Stack Developer'
  | 'Data Analyst'
  | 'Data Scientist'
  | 'Machine Learning Engineer'
  | 'AI Engineer';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type InterviewCategory =
  | 'Technical'
  | 'Programming'
  | 'Data Structures and Algorithms'
  | 'SQL and Database'
  | 'Machine Learning'
  | 'HR Interview';

export type QuestionTopic =
  | 'Python'
  | 'Java'
  | 'Frontend'
  | 'Backend'
  | 'SQL'
  | 'DSA'
  | 'Machine Learning'
  | 'Data Science'
  | 'AI Engineering'
  | 'HR';

export interface Question {
  id: string;
  title: string;
  prompt: string;
  roles: JobRole[];
  category: InterviewCategory;
  topic: QuestionTopic;
  difficulty: Difficulty;
  keywords: string[];
  expectedConcepts: string[];
  sampleAnswer: string;
  learningTip: string;
}

export interface InterviewConfig {
  jobRole: JobRole;
  difficulty: Difficulty;
  category: InterviewCategory;
  numQuestions: 5 | 10 | 15;
}

export interface EvaluationBreakdown {
  keywordRelevance: number;
  conceptCoverage: number;
  completeness: number;
  clarityStructure: number;
}

export interface AnswerEvaluation {
  questionId: string;
  answerText: string;
  overallScore: number;
  breakdown: EvaluationBreakdown;
  wordCount: number;
  matchedConcepts: string[];
  missingConcepts: string[];
  strengths: string[];
  areasForImprovement: string[];
  suggestedAnswer: string;
  topicRecommendation: string;
  evaluatedAt: string;
}

export interface InterviewSession {
  id: string;
  title: string;
  config: InterviewConfig;
  questionIds: string[];
  evaluations: Record<string, AnswerEvaluation>;
  overallScore: number;
  attemptedCount: number;
  totalQuestions: number;
  durationSeconds: number;
  startedAt: string;
  completedAt: string;
}

export interface ActiveInterviewDraft {
  id: string;
  config: InterviewConfig;
  questionIds: string[];
  currentIndex: number;
  answers: Record<string, string>;
  evaluations: Record<string, AnswerEvaluation>;
  elapsedSeconds: number;
  startedAt: string;
}

export interface UserProfile {
  displayName: string;
  headline: string;
  targetRole: JobRole;
  bio: string;
}

export interface UserPreferences {
  showTimer: boolean;
  showSuggestedAnswer: boolean;
  compactDensity: boolean;
  accentTheme: 'indigo' | 'blue' | 'violet';
}

export interface AppStorageState {
  version: number;
  profile: UserProfile;
  preferences: UserPreferences;
  sessions: InterviewSession[];
  bookmarkedQuestionIds: string[];
  activeDraft: ActiveInterviewDraft | null;
}
