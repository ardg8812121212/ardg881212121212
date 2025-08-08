// User and Authentication Types
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: 'student' | 'instructor' | 'admin';
  grade?: string;
  field?: string;
  phone?: string;
  birthDate?: Date;
  registrationDate: Date;
  lastLoginDate?: Date;
  isVerified: boolean;
  subscription?: Subscription;
}

export interface Subscription {
  id: string;
  type: 'monthly' | 'quarterly' | 'yearly';
  status: 'active' | 'expired' | 'cancelled';
  startDate: Date;
  endDate: Date;
  features: string[];
}

// Course and Educational Content Types
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: CourseCategory;
  grade: string;
  field: string;
  instructor: Instructor;
  price: number;
  originalPrice?: number;
  discount?: number;
  duration: number; // in minutes
  totalLessons: number;
  totalStudents: number;
  rating: number;
  totalReviews: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  status: 'published' | 'draft' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  lessons: Lesson[];
  requirements: string[];
  whatYouWillLearn: string[];
  isFeatured: boolean;
  hasFreeTrial: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number;
  order: number;
  type: 'video' | 'text' | 'quiz' | 'exercise' | 'live';
  isFree: boolean;
  materials?: Material[];
  quiz?: Quiz;
  isCompleted?: boolean;
}

export interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'doc' | 'slide' | 'handout' | 'formula' | 'flashcard';
  url: string;
  downloadable: boolean;
  size?: string;
}

export interface Instructor {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  expertise: string[];
  experience: number;
  rating: number;
  totalStudents: number;
  totalCourses: number;
  education: string[];
  socialLinks?: {
    website?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  parentId?: string;
  subcategories?: CourseCategory[];
}

// Quiz and Assessment Types
export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit?: number;
  passingScore: number;
  attempts: number;
  type: 'practice' | 'final' | 'chapter';
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'essay';
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizResult {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  submittedAt: Date;
  answers: UserAnswer[];
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
  isCorrect: boolean;
  points: number;
}

// Live Classes and Events
export interface LiveClass {
  id: string;
  title: string;
  description: string;
  instructor: Instructor;
  scheduledAt: Date;
  duration: number;
  type: 'live-class' | 'workshop' | 'consultation' | 'q-and-a';
  maxParticipants?: number;
  currentParticipants: number;
  meetingUrl?: string;
  isRecorded: boolean;
  recordingUrl?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  price?: number;
  tags: string[];
}

// Sales and Package Types
export interface Package {
  id: string;
  name: string;
  description: string;
  type: 'course-bundle' | 'subscription' | 'skill-package' | 'exam-prep';
  price: number;
  originalPrice?: number;
  discount?: number;
  features: string[];
  courses: Course[];
  duration: number; // in days
  isPopular: boolean;
  thumbnail: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  discountAmount?: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  orderDate: Date;
  completedAt?: Date;
}

export interface OrderItem {
  id: string;
  type: 'course' | 'package' | 'subscription' | 'live-class';
  itemId: string;
  title: string;
  price: number;
  quantity: number;
}

// Social and Community Types
export interface Post {
  id: string;
  authorId: string;
  author: User;
  content: string;
  type: 'question' | 'discussion' | 'achievement' | 'resource';
  tags: string[];
  likes: number;
  comments: Comment[];
  createdAt: Date;
  isResolved?: boolean;
  attachments?: string[];
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: User;
  content: string;
  likes: number;
  replies: Comment[];
  createdAt: Date;
}

// Dashboard and Analytics Types
export interface StudentProgress {
  courseId: string;
  courseName: string;
  progressPercentage: number;
  completedLessons: number;
  totalLessons: number;
  timeSpent: number;
  lastAccessed: Date;
  quiz Scores: QuizResult[];
  certificateEarned?: boolean;
}

export interface StudyAnalytics {
  totalStudyTime: number;
  averageSessionTime: number;
  coursesCompleted: number;
  coursesInProgress: number;
  averageQuizScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'course-update' | 'quiz-result' | 'live-class' | 'achievement' | 'system';
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
}

// Search and Filter Types
export interface SearchFilters {
  query?: string;
  category?: string;
  grade?: string;
  field?: string;
  priceRange?: [number, number];
  duration?: [number, number];
  level?: string;
  rating?: number;
  hasFreeTrial?: boolean;
  sortBy?: 'newest' | 'popular' | 'rating' | 'price-low' | 'price-high';
}

export interface SearchResult {
  courses: Course[];
  instructors: Instructor[];
  packages: Package[];
  totalResults: number;
  page: number;
  totalPages: number;
}