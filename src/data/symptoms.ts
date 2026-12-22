import { OnsetUnit, SymptomCategory, SymptomCheckResult } from '../types/app';

export interface SymptomOption {
  id: string;
  category: SymptomCategory;
  labelEn: string;
  labelSw: string;
  iconKey: string;
  isRedFlag?: boolean;
}

export const SYMPTOM_CATEGORIES: {
  id: SymptomCategory;
  labelEn: string;
  labelSw: string;
}[] = [
  { id: 'bleeding', labelEn: 'Bleeding', labelSw: 'Kutokwa damu' },
  { id: 'pain', labelEn: 'Pain', labelSw: 'Maumivu' },
  { id: 'mood_mental', labelEn: 'Mood and mental health', labelSw: 'Hisia na afya ya akili' },
  { id: 'pregnancy', labelEn: 'Pregnancy', labelSw: 'Ujauzito' },
  { id: 'discharge', labelEn: 'Discharge', labelSw: 'Majimaji ya ukeni' },
  { id: 'other', labelEn: 'Other', labelSw: 'Mengineyo' },
];

export const SYMPTOM_OPTIONS: SymptomOption[] = [
  // Bleeding
  {
    id: 'bleed_irregular',
    category: 'bleeding',
    iconKey: 'calendar',
    labelEn: 'Missed or irregular bleeding',
    labelSw: 'Hedhi iliyochelewa au isiyo na mpangilio',
  },
  {
    id: 'bleed_spotting',
    category: 'bleeding',
    iconKey: 'droplet',
    labelEn: 'Light spotting between periods',
    labelSw: 'Matone ya damu katikati ya hedhi',
  },
  {
    id: 'bleed_light_after_loss',
    category: 'bleeding',
    iconKey: 'feather',
    labelEn: 'Light bleeding after loss or abortion (under 7 days)',
    labelSw: 'Damu kidogo baada ya kupoteza mimba (chini ya siku 7)',
  },
  {
    id: 'bleed_heavy',
    category: 'bleeding',
    iconKey: 'waves',
    labelEn: 'Heavy bleeding (soaking pads)',
    labelSw: 'Kutokwa na damu nyingi (kulowesha pedi)',
  },
  {
    id: 'rf_heavy_bleeding_dizziness',
    category: 'bleeding',
    iconKey: 'alert',
    labelEn: 'Heavy bleeding with dizziness or fainting',
    labelSw: 'Damu nyingi pamoja na kizunguzungu au kuzirai',
    isRedFlag: true,
  },
  {
    id: 'rf_postpartum_heavy_bleeding',
    category: 'bleeding',
    iconKey: 'alert',
    labelEn: 'Heavy bleeding or large clots after birth',
    labelSw: 'Damu nyingi au mabonge baada ya kujifungua',
    isRedFlag: true,
  },

  // Pain
  {
    id: 'pain_cramps',
    category: 'pain',
    iconKey: 'activity',
    labelEn: 'Period cramps interrupting my day',
    labelSw: 'Maumivu ya hedhi yanayonizuia kufanya kazi',
  },
  {
    id: 'pain_pelvic_mild',
    category: 'pain',
    iconKey: 'circle',
    labelEn: 'Lower belly, pelvic, or lower-back ache',
    labelSw: 'Maumivu ya chini ya tumbo, nyonga au mgongo',
  },
  {
    id: 'pain_breast',
    category: 'pain',
    iconKey: 'heart',
    labelEn: 'Breast fullness or tenderness',
    labelSw: 'Maziwa kujaa au maumivu ya matiti',
  },
  {
    id: 'pain_perineal',
    category: 'pain',
    iconKey: 'shield',
    labelEn: 'Perineal or healing scar soreness',
    labelSw: 'Maumivu ya kidonda cha kujifungua',
  },
  {
    id: 'rf_severe_abdominal_pain',
    category: 'pain',
    iconKey: 'alert',
    labelEn: 'Severe or unbearable abdominal / pelvic pain',
    labelSw: 'Maumivu makali sana ya tumbo au nyonga',
    isRedFlag: true,
  },

  // Mood and mental health
  {
    id: 'mood_sadness',
    category: 'mood_mental',
    iconKey: 'cloud',
    labelEn: 'Deep sadness, tearfulness, or grief',
    labelSw: 'Huzuni kubwa, kulia, au majonzi',
  },
  {
    id: 'mood_worry',
    category: 'mood_mental',
    iconKey: 'wind',
    labelEn: 'Ongoing worry, panic, or feeling overwhelmed',
    labelSw: 'Wasiwasi unaoendelea, hofu, au kuzidiwa',
  },
  {
    id: 'mood_exhaustion',
    category: 'mood_mental',
    iconKey: 'moon',
    labelEn: 'Trouble sleeping or emotional exhaustion',
    labelSw: 'Shida ya kulala au uchovu wa akili',
  },
  {
    id: 'rf_suicidal_self_harm',
    category: 'mood_mental',
    iconKey: 'alert',
    labelEn: 'Suicidal thoughts or thoughts of self-harm',
    labelSw: 'Mawazo ya kujiua au kujidhuru',
    isRedFlag: true,
  },
  {
    id: 'rf_harming_baby',
    category: 'mood_mental',
    iconKey: 'alert',
    labelEn: 'Scary thoughts of harming a baby',
    labelSw: 'Mawazo ya kumdhuru mtoto',
    isRedFlag: true,
  },

  // Pregnancy
  {
    id: 'preg_nausea',
    category: 'pregnancy',
    iconKey: 'sparkles',
    labelEn: 'Mild nausea or pregnancy tiredness',
    labelSw: 'Kichefuchefu kidogo au uchovu wa ujauzito',
  },
  {
    id: 'preg_backache',
    category: 'pregnancy',
    iconKey: 'circle',
    labelEn: 'Mild stretching or lower-back ache in pregnancy',
    labelSw: 'Maumivu madogo ya mgongo wakati wa ujauzito',
  },
  {
    id: 'rf_pregnancy_bleeding_shoulder_pain',
    category: 'pregnancy',
    iconKey: 'alert',
    labelEn: 'Bleeding in pregnancy with pain or shoulder-tip pain',
    labelSw: 'Damu wakati wa ujauzito na maumivu makali au ya bega',
    isRedFlag: true,
  },
  {
    id: 'rf_reduced_movements',
    category: 'pregnancy',
    iconKey: 'alert',
    labelEn: 'Reduced baby movements',
    labelSw: 'Kupungua kwa harakati za mtoto tumboni',
    isRedFlag: true,
  },
  {
    id: 'rf_headache_vision_chest_breathless',
    category: 'pregnancy',
    iconKey: 'alert',
    labelEn: 'Severe headache, blurred vision, chest pain or breathlessness',
    labelSw: 'Kichwa kuuma sana, ukungu machoni, kifua kuuma au kukosa pumzi',
    isRedFlag: true,
  },
  {
    id: 'rf_seizures',
    category: 'pregnancy',
    iconKey: 'alert',
    labelEn: 'Seizures or fits',
    labelSw: 'Dege dege au kifafa',
    isRedFlag: true,
  },

  // Discharge
  {
    id: 'dis_clear_white',
    category: 'discharge',
    iconKey: 'droplet',
    labelEn: 'Change in amount or colour of discharge',
    labelSw: 'Mabadiliko ya kiasi au rangi ya majimaji',
  },
  {
    id: 'dis_itch_irritation',
    category: 'discharge',
    iconKey: 'sparkles',
    labelEn: 'Itching, burning, or soreness around vulva',
    labelSw: 'Kuwashwa, kuwaka, au maumivu sehemu za siri',
  },
  {
    id: 'rf_post_loss_fever_discharge',
    category: 'discharge',
    iconKey: 'alert',
    labelEn: 'Foul-smelling discharge or fever after loss, birth or abortion',
    labelSw: 'Uchafu wenye harufu mbaya au homa baada ya kupoteza mimba au kujifungua',
    isRedFlag: true,
  },

  // Other
  {
    id: 'other_hot_flushes',
    category: 'other',
    iconKey: 'sun',
    labelEn: 'Hot flushes or night sweats',
    labelSw: 'Joto la ghafla au jasho la usiku',
  },
  {
    id: 'other_acne_hair',
    category: 'other',
    iconKey: 'sparkles',
    labelEn: 'Acne or unwanted facial/body hair',
    labelSw: 'Chunusi au nywele zisizotarajiwa usoni/mwilini',
  },
  {
    id: 'other_dizziness_fainting',
    category: 'other',
    iconKey: 'wind',
    labelEn: 'Dizziness, weakness, or feeling faint',
    labelSw: 'Kizunguzungu, udhaifu, au kuhisi kuzirai',
  },
  {
    id: 'rf_physical_violence',
    category: 'other',
    iconKey: 'alert',
    labelEn: 'Physical violence, hitting, or feeling unsafe at home',
    labelSw: 'Ukatili wa kimwili, kupigwa, au kutokuwa salama nyumbani',
    isRedFlag: true,
  },
  {
    id: 'rf_sexual_violence',
    category: 'other',
    iconKey: 'alert',
    labelEn: 'Sexual violence or non-consensual sexual act',
    labelSw: 'Ukatili wa kijinsia au kulazimishwa tendo la ndoa',
    isRedFlag: true,
  },
];

export function computeNonRedFlagGuidance(
  selectedCategories: SymptomCategory[],
  selectedSymptomIds: string[],
  severity: number,
  onsetValue: number,
  onsetUnit: OnsetUnit
): SymptomCheckResult {
  const isRecentAcute = onsetUnit === 'days' && onsetValue <= 1;
  let urgency: 'today' | 'within_days' | 'routine' = 'routine';
  if (severity >= 7 || (isRecentAcute && severity >= 5)) {
    urgency = 'today';
  } else if (
    severity >= 4 ||
    selectedCategories.includes('pregnancy') ||
    selectedCategories.includes('bleeding') ||
    selectedCategories.includes('discharge')
  ) {
    urgency = 'within_days';
  }

  let professionalType = {
    en: 'General Practitioner, Clinical Officer, or Nurse-Midwife',
    sw: 'Daktari wa Jumla, Afisa wa Kliniki, au Muuguzi-Mkunga',
  };

  const matchedArticleIds: string[] = [];

  if (selectedCategories.includes('mood_mental')) {
    professionalType = {
      en: 'Accredited Counsellor, Psychologist, or Mental Health Clinician',
      sw: 'Mshauri Aliyeidhinishwa, Mwanasaikolojia, au Daktari wa Afya ya Akili',
    };
    matchedArticleIds.push('art-postpartum-mood', 'art-grief');
  } else if (selectedCategories.includes('pregnancy')) {
    professionalType = {
      en: 'Midwife or Obstetrician / Antenatal Clinic',
      sw: 'Mkunga au Daktari wa Uzazi',
    };
    matchedArticleIds.push('art-ectopic', 'art-miscarriage');
  } else if (selectedCategories.includes('bleeding')) {
    professionalType = {
      en: 'Gynaecologist, Midwife, or Clinical Officer',
      sw: 'Daktari wa Wanawake, Mkunga, au Afisa wa Kliniki',
    };
    if (selectedSymptomIds.includes('bleed_light_after_loss')) {
      matchedArticleIds.push('art-recovery-loss', 'art-miscarriage', 'art-family-planning-loss');
    } else {
      matchedArticleIds.push('art-menstrual-pain', 'art-fibroids', 'art-pcos');
    }
  } else if (selectedCategories.includes('pain')) {
    professionalType = {
      en: 'Gynaecologist or Clinical Officer',
      sw: 'Daktari wa Wanawake au Afisa wa Kliniki',
    };
    matchedArticleIds.push('art-endometriosis', 'art-menstrual-pain');
  } else if (selectedCategories.includes('discharge')) {
    professionalType = {
      en: 'Nurse-Midwife, Clinical Officer, or Reproductive Health Clinic',
      sw: 'Muuguzi-Mkunga, Afisa wa Kliniki, au Kliniki ya Afya ya Uzazi',
    };
    matchedArticleIds.push('art-recovery-loss', 'art-hiv-info');
  } else if (selectedCategories.includes('other')) {
    professionalType = {
      en: 'Gynaecologist or General Practitioner',
      sw: 'Daktari wa Wanawake au Daktari wa Jumla',
    };
    if (selectedSymptomIds.includes('other_hot_flushes')) {
      matchedArticleIds.push('art-perimenopause');
    } else {
      matchedArticleIds.push('art-pcos', 'art-perimenopause');
    }
  } else {
    matchedArticleIds.push('art-menstrual-pain', 'art-pcos');
  }

  const explanation =
    urgency === 'today'
      ? {
          en: 'Because you rated these symptoms as more intense or very recent, speaking with a health professional today is the safest step. Remember, this guide is not a diagnosis.',
          sw: 'Kwa kuwa umetaja dalili hizi kuwa kali au mpya sana, kuzungumza na mtaalamu wa afya leo ni hatua salama zaidi. Kumbuka, mwongozo huu si utambuzi wa ugonjwa.',
        }
      : urgency === 'within_days'
      ? {
          en: 'Your symptoms are worth reviewing with a clinician within the next few days so you feel supported and clear on next steps. This guide is not a diagnosis.',
          sw: 'Dalili zako zinastahili kukaguliwa na daktari ndani ya siku chache zijazo ili upate uhakika. Mwongozo huu si utambuzi wa ugonjwa.',
        }
      : {
          en: 'Booking a routine clinic visit and tracking how symptoms shift over the coming weeks will help a clinician support you. This guide is not a diagnosis.',
          sw: 'Kupanga ziara ya kawaida ya kliniki na kufuatilia dalili zako kutamsaidia daktari kukusaidia. Mwongozo huu si utambuzi wa ugonjwa.',
        };

  return {
    professionalType,
    urgency,
    explanation,
    matchedArticleIds: Array.from(new Set(matchedArticleIds)).slice(0, 3),
  };
}
