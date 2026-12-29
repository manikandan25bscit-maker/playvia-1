export type NavTab =
  | 'home'
  | 'dashboard'
  | 'learn'
  | 'scenarios'
  | 'quizzes'
  | 'glossary'
  | 'register'
  | 'profile'

export interface LessonStep {
  title: string
  summary: string
  detail: string
  example: string
  tip?: string
}

export interface CivicModule {
  id: string
  title: string
  subtitle: string
  category: 'Government' | 'Elections' | 'Rights & Law' | 'Local Civics'
  difficulty: 'Foundational' | 'Intermediate' | 'Applied'
  duration: string
  xp: number
  accent: string
  icon: string
  didYouKnow: string
  keyTakeaways: string[]
  steps: LessonStep[]
  quickCheck: {
    question: string
    options: string[]
    correctIndex: number
    explanation: string
  }
}

export interface ScenarioChoice {
  label: string
  description: string
  impact: {
    trust: number
    equity: number
    fiscal: number
  }
  feedback: string
  civicPrinciple: string
}

export interface ScenarioRound {
  prompt: string
  stakeholders: string[]
  choices: ScenarioChoice[]
}

export interface CivicScenario {
  id: string
  title: string
  role: string
  tagline: string
  description: string
  difficulty: 'Starter' | 'Moderate' | 'Complex'
  duration: string
  xp: number
  accent: string
  type: 'branching' | 'budget'
  rounds?: ScenarioRound[]
  budgetItems?: BudgetItem[]
  totalBudget?: number
}

export interface BudgetItem {
  id: string
  name: string
  category: string
  description: string
  min: number
  max: number
  step: number
  recommended: number
  trustWeight: number
  equityWeight: number
  fiscalPenalty: number
}

export interface QuizQuestion {
  id: string
  topic: 'Government' | 'Rights & Law' | 'Elections' | 'Local Civics' | 'Media Literacy'
  difficulty: 'Easy' | 'Medium' | 'Hard'
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface GlossaryTerm {
  id: string
  term: string
  category: 'Government' | 'Law & Rights' | 'Elections' | 'Local Action' | 'Media'
  definition: string
  example: string
}

export interface BadgeDef {
  id: string
  title: string
  description: string
  icon: string
  condition: (state: ProgressState) => boolean
}

export interface QuizRecord {
  id: string
  topic: string
  score: number
  total: number
  date: string
}

export interface ProgressState {
  xp: number
  streak: number
  lastActiveDate: string
  completedModules: string[]
  completedScenarios: string[]
  quizHistory: QuizRecord[]
  bookmarkedTerms: string[]
  darkMode: boolean
  dailyChallengeDone: boolean
}
