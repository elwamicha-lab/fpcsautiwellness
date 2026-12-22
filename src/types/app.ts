export type Language = 'en' | 'sw';

export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'symptoms'
  | 'companion'
  | 'library'
  | 'loss'
  | 'care'
  | 'circles'
  | 'hotline'
  | 'tracker'
  | 'privacy'
  | 'staff'
  | 'manual';

export type SupportPreference =
  | 'emotional'
  | 'health_info'
  | 'peer_support'
  | 'practical_help';

export type AvatarId =
  | 'acacia'
  | 'sunbird'
  | 'lotus'
  | 'river'
  | 'hills'
  | 'moon';

export type HomeCardId =
  | 'my_journey'
  | 'upcoming_appointment'
  | 'recommended_reading'
  | 'my_circles'
  | 'new_messages'
  | 'available_support'
  | 'next_steps';

export type ThemeChoice = 'warm' | 'calm' | 'neutral';

export interface UserProfile {
  completedOnboarding: boolean;
  under18Blocked: boolean;
  dob: string;
  acceptedTerms: boolean;
  consents: {
    sensitiveHealthData: boolean;
    aiMemory: boolean;
    shareWithProviders: boolean;
    shareWithTrustedPeople: boolean;
    research: boolean;
  };
  displayName: string;
  avatarId: AvatarId;
  country: string;
  county: string;
  town?: string;
  supportPreferences: SupportPreference[];
  privacyDefaults: {
    profileHidden: boolean;
    discreetNotifications: boolean;
  };
  discreetMode: boolean;
  appLockPin: string | null;
  theme: ThemeChoice;
}

export type LossType =
  | 'early_miscarriage'
  | 'late_miscarriage'
  | 'recurrent_miscarriage'
  | 'chemical'
  | 'ectopic'
  | 'molar'
  | 'stillbirth'
  | 'medical_termination'
  | 'neonatal_loss'
  | 'not_sure'
  | 'prefer_not_to_say';

export type LossStage =
  | 'recovering'
  | 'grieving'
  | 'seeking_counselling'
  | 'trying_again'
  | 'pregnant_again';

export type DueDateChoice = 'keep_private' | 'gentle_reminder' | 'delete' | null;

export interface RemembranceNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  visibility: 'private' | 'shared';
  sharedWithName?: string;
}

export interface LossPathwayState {
  recorded: boolean;
  lossType?: LossType;
  stage?: LossStage;
  dueDateChoice: DueDateChoice;
  dueDateValue?: string;
  remembranceNotes: RemembranceNote[];
}

export type SymptomCategory =
  | 'bleeding'
  | 'pain'
  | 'mood_mental'
  | 'pregnancy'
  | 'discharge'
  | 'other';

export type OnsetUnit = 'days' | 'months';
export type FrequencyOption = 'one_off' | 'recurring' | 'constant';

export interface SymptomCheckResult {
  professionalType: { en: string; sw: string };
  urgency: 'today' | 'within_days' | 'routine';
  explanation: { en: string; sw: string };
  matchedArticleIds: string[];
}

export interface SymptomCheckRecord {
  id: string;
  date: string;
  categories: SymptomCategory[];
  symptoms: string[];
  onsetValue: number;
  onsetUnit: OnsetUnit;
  frequency: FrequencyOption;
  severity: number;
}

export type EmergencyPathwayType =
  | 'medical'
  | 'gbv'
  | 'mental_health'
  | 'sexual_violence';

export interface RedFlagRule {
  id: string;
  pathway: EmergencyPathwayType;
  titleEn: string;
  titleSw: string;
  descriptionEn: string;
  descriptionSw: string;
  keywordsEn: string[];
  keywordsSw: string[];
  symptomIds: string[];
}

export interface CompanionMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  referencedArticleIds?: string[];
  isFallback?: boolean;
}

export interface LibraryArticle {
  id: string;
  topic:
    | 'loss'
    | 'menstrual_hormonal'
    | 'postpartum_mental'
    | 'fertility'
    | 'menopause'
    | 'rights'
    | 'family_planning_loss'
    | 'hiv'
    | 'gbv';
  lifeStage: 'reproductive' | 'after_loss' | 'postpartum' | 'perimenopause' | 'all';
  titleEn: string;
  titleSw: string;
  summaryEn: string;
  summarySw: string;
  bodyEn: string[];
  bodySw: string[];
  author: string;
  clinicalReviewer: string;
  sources: string[];
  lastReviewed: string;
  readMinutes: number;
}

export type CareSpeciality =
  | 'gynaecologist'
  | 'midwife'
  | 'counsellor'
  | 'post_abortion_care'
  | 'fertility_clinic'
  | 'legal_aid'
  | 'womens_org'
  | 'gbv_support';

export type CareCostTier = 'free' | 'subsidised' | 'paid';

export type CareRequestStatus =
  | 'sent'
  | 'accepted'
  | 'declined_alternatives'
  | 'attended';

export interface CareProvider {
  id: string;
  name: string;
  speciality: CareSpeciality;
  county: string;
  town: string;
  cost: CareCostTier;
  acceptsSHA: boolean;
  acceptedInsurances: string[];
  telehealth: boolean;
  languages: ('English' | 'Kiswahili')[];
  registrationStatus: string;
  servicesEn: string[];
  servicesSw: string[];
  feesTextEn: string;
  feesTextSw: string;
  phone: string;
  lastVerified: string;
}

export interface StructuredReferralDetails {
  mainSymptom: string;
  onsetValue: number;
  onsetUnit: OnsetUnit;
  frequency: FrequencyOption;
  intensity: number;
  otherSymptoms: string;
  consentAgreed: boolean;
}

export interface CareRequest {
  id: string;
  providerId: string;
  providerName: string;
  providerCounty?: string;
  providerTown?: string;
  requestType: 'appointment' | 'referral';
  preferredTime: string;
  note: string;
  referralDetails?: StructuredReferralDetails;
  status: CareRequestStatus;
  alternativeProviderIds?: string[];
  createdAt: string;
}

export type CircleId = 'loss' | 'pcos' | 'menopause' | 'postpartum';

export interface CirclePost {
  id: string;
  circleId: CircleId;
  authorAlias: string;
  authorRole?: 'facilitator' | 'member';
  createdAt: string;
  topicTag: string;
  contentWarning?: { en: string; sw: string };
  contentEn: string;
  contentSw: string;
  supportCount: number;
  replies: {
    id: string;
    authorAlias: string;
    authorRole?: 'facilitator' | 'member';
    textEn: string;
    textSw: string;
    createdAt: string;
  }[];
}

export interface CirclePeerDM {
  id: string;
  circleId: CircleId;
  peerAlias: string;
  peerOptedIn: boolean;
  userOptedIn: boolean;
  messages: {
    id: string;
    sender: 'me' | 'peer';
    text: string;
    time: string;
  }[];
}

export interface CallbackRequest {
  id: string;
  safeTime: string;
  discreetCallerNote: string;
  channel: 'call' | 'whatsapp' | 'text';
  kind?: 'general' | 'mental_wellness';
  createdAt: string;
  status: 'queued' | 'in_progress' | 'completed';
}

export interface TrackerEntry {
  date: string; // YYYY-MM-DD
  mood: number; // 1-5
  pain: number; // 0-10
  bleeding: 'none' | 'spotting' | 'light' | 'moderate' | 'heavy';
  energy: number; // 1-5
  sleepHours: number;
  hotFlushes: boolean;
  cycleDay?: number;
}

export type JournalFolder = 'bleeding' | 'moods' | 'pain' | 'wellbeing' | 'other';

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  folder?: JournalFolder;
  text: string;
  createdAt: string;
}

export interface AccessLogEntry {
  id: string;
  viewer: string;
  role: string;
  reasonEn: string;
  reasonSw: string;
  timestamp: string;
}

export interface FlaggedPostItem {
  id: string;
  postId: string;
  circleId: CircleId;
  excerpt: string;
  reason: string;
  reportedAt: string;
  status: 'pending' | 'approved' | 'removed' | 'escalated';
}
