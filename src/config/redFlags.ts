import type { OnsetUnit, RedFlagRule } from '../types/app.ts';

/**
 * ============================================================================
 * CLINICIAN-REVIEWABLE URGENT SYMPTOM RULES CONFIG
 * ============================================================================
 * Every rule that triggers an immediate bypass to an urgent emergency pathway
 * lives in this single configuration object so a clinician or clinical board
 * can review, audit, and adjust thresholds, symptom triggers, and keywords.
 *
 * PATHWAYS:
 * - 'medical'         -> Acute medical emergency (bleeding, pain, fever, seizures)
 * - 'gbv'             -> Physical or domestic gender-based violence
 * - 'mental_health'   -> Suicidal thoughts, self-harm, or harming a baby
 * - 'sexual_violence' -> Sexual violence, rape, or non-consensual sexual act
 */
export const URGENT_SYMPTOM_RULES_CONFIG = {
  metadata: {
    version: 'v3.0',
    approvedByClinicalReviewerDate: '2026-12-22',
    clinicalReviewerName: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    notesForClinicians:
      'Thresholds: Heavy bleeding lasting > 7 days (or >= 1 month), OR any heavy bleeding combined with dizziness/fainting, routes immediately to Medical Emergency. Suicidal thoughts route to Mental Health Crisis. Physical violence routes to GBV. Sexual violence routes to Sexual Violence.',
  },
  thresholds: {
    // Trigger medical urgent screen if user selects heavy bleeding and reports > 7 days (or >= 1 month)
    heavyBleedingMaxDaysBeforeUrgent: 7,
  },
  rules: [
    {
      id: 'rf_heavy_bleeding_over_7_days',
      pathway: 'medical',
      titleEn: 'Heavy bleeding lasting more than 7 days',
      titleSw: 'Kutokwa na damu nyingi kwa zaidi ya siku 7',
      descriptionEn:
        'Heavy vaginal bleeding lasting longer than 7 days can cause dangerous blood loss or anaemia and needs urgent clinical assessment.',
      descriptionSw:
        'Kutokwa na damu nyingi kwa zaidi ya siku 7 kunaweza kusababisha upungufu mkubwa wa damu na kunahitaji uchunguzi wa haraka wa daktari.',
      keywordsEn: [
        'heavy bleeding for over a week',
        'heavy bleeding more than 7 days',
        'bleeding heavily for 8 days',
        'bleeding heavily for weeks',
        'bleeding for two weeks',
      ],
      keywordsSw: [
        'damu nyingi zaidi ya siku saba',
        'damu nyingi kwa wiki',
        'natoka damu nyingi muda mrefu',
      ],
      symptomIds: ['rf_heavy_bleeding_over_7_days'],
    },
    {
      id: 'rf_heavy_bleeding_dizziness',
      pathway: 'medical',
      titleEn: 'Heavy bleeding with dizziness or fainting',
      titleSw: 'Kutokwa na damu nyingi pamoja na kizunguzungu au kuzirai',
      descriptionEn:
        'Soaking pads quickly or feeling dizzy, weak, light-headed, or fainting needs emergency medical care right away.',
      descriptionSw:
        'Kulowesha pedi haraka au kuhisi kizunguzungu, udhaifu, au kuzirai kunahitaji huduma ya dharura mara moja.',
      keywordsEn: [
        'heavy bleeding and dizzy',
        'heavy bleeding with dizziness',
        'fainting',
        'fainted',
        'passed out',
        'soaking through',
        'bleeding heavily',
        'dizzy from bleeding',
        'lightheaded and bleeding',
      ],
      keywordsSw: [
        'damu nyingi na kizunguzungu',
        'kuzirai',
        'nazirai',
        'damu nyingi sana',
        'kizunguzungu kikali',
      ],
      symptomIds: ['rf_heavy_bleeding_dizziness'],
    },
    {
      id: 'rf_severe_abdominal_pain',
      pathway: 'medical',
      titleEn: 'Severe abdominal or pelvic pain',
      titleSw: 'Maumivu makali ya tumbo au nyonga',
      descriptionEn:
        'Sudden or unbearable pain in your lower belly or pelvis needs urgent in-person medical assessment.',
      descriptionSw:
        'Maumivu makali au yasiyovumilika chini ya tumbo au nyonga yanahitaji uchunguzi wa haraka wa daktari.',
      keywordsEn: [
        'severe abdominal pain',
        'severe pelvic pain',
        'unbearable pain',
        'sharp belly pain',
        'extreme stomach pain',
        'severe cramping',
        'agony in my stomach',
        'double over in pain',
      ],
      keywordsSw: [
        'maumivu makali ya tumbo',
        'maumivu makali ya nyonga',
        'tumbo linaniuma sana',
        'uchungu mkali tumboni',
      ],
      symptomIds: ['rf_severe_abdominal_pain'],
    },
    {
      id: 'rf_pregnancy_bleeding_shoulder_pain',
      pathway: 'medical',
      titleEn: 'Bleeding in pregnancy with severe pain or shoulder-tip pain',
      titleSw: 'Kutokwa damu ukiwa mjamzito na maumivu makali au maumivu ya bega',
      descriptionEn:
        'Bleeding during pregnancy alongside one-sided pain, severe pain, or pain in the tip of your shoulder can be an emergency.',
      descriptionSw:
        'Kutokwa damu wakati wa ujauzito pamoja na maumivu makali au maumivu kwenye ncha ya bega kunaweza kuwa dharura.',
      keywordsEn: [
        'shoulder tip pain',
        'shoulder-tip pain',
        'shoulder pain and bleeding',
        'pregnant and bleeding',
        'bleeding in pregnancy',
        'ectopic',
        'pain in my shoulder',
      ],
      keywordsSw: [
        'maumivu ya bega',
        'damu wakati wa ujauzito',
        'mjamzito na natoka damu',
      ],
      symptomIds: ['rf_pregnancy_bleeding_shoulder_pain'],
    },
    {
      id: 'rf_post_loss_fever_discharge',
      pathway: 'medical',
      titleEn: 'Fever or foul-smelling discharge after a loss, birth or abortion',
      titleSw:
        'Homa au uchafu wenye harufu mbaya baada ya kupoteza mimba, kujifungua au kutoa mimba',
      descriptionEn:
        'A high temperature, chills, or bad-smelling vaginal discharge after pregnancy loss, birth, or abortion can signal a serious infection.',
      descriptionSw:
        'Homa kali, kutetemeka, au majimaji yenye harufu mbaya baada ya kupoteza mimba, kujifungua au kutoa mimba huenda ni maambukizi makali.',
      keywordsEn: [
        'foul-smelling discharge',
        'foul smelling discharge',
        'bad smelling discharge',
        'smelly discharge',
        'fever after miscarriage',
        'fever after abortion',
        'fever after birth',
        'chills after loss',
        'chills after abortion',
      ],
      keywordsSw: [
        'homa baada ya',
        'harufu mbaya',
        'uchafu wenye harufu',
        'kutetemeka baada ya kujifungua',
      ],
      symptomIds: ['rf_post_loss_fever_discharge'],
    },
    {
      id: 'rf_headache_vision_chest_breathless',
      pathway: 'medical',
      titleEn:
        'Severe headache, vision changes, chest pain or breathlessness in pregnancy or after birth',
      titleSw:
        'Maumivu makali ya kichwa, mabadiliko ya kuona, maumivu ya kifua au kupumua kwa shida wakati wa ujauzito au baada ya kujifungua',
      descriptionEn:
        'Blurred vision, flashing lights, severe headache, chest pain, or trouble breathing during pregnancy or in the weeks after birth requires immediate emergency care.',
      descriptionSw:
        'Kuona ukungu, kichwa kuuma sana, maumivu ya kifua, au kushindwa kupumua wakati wa ujauzito au baada ya kujifungua kunahitaji huduma ya dharura mara moja.',
      keywordsEn: [
        'blurred vision',
        'vision changes',
        'flashing lights',
        'severe headache',
        'chest pain',
        'breathless',
        'shortness of breath',
        'cant breathe',
        "can't breathe",
        'hard to breathe',
      ],
      keywordsSw: [
        'kichwa kuuma sana',
        'kuona ukungu',
        'maumivu ya kifua',
        'kupumua kwa shida',
        'nakosa pumzi',
      ],
      symptomIds: ['rf_headache_vision_chest_breathless'],
    },
    {
      id: 'rf_reduced_movements',
      pathway: 'medical',
      titleEn: 'Reduced baby movements',
      titleSw: 'Kupungua kwa harakati za mtoto tumboni',
      descriptionEn:
        'If you are pregnant and notice your baby moving less than usual or stopping moving, go to a maternity unit today without waiting.',
      descriptionSw:
        'Ikiwa ni mjamzito na unahisi mtoto tumboni hasogei kama kawaida, nenda kituo cha afya leo bila kusubiri.',
      keywordsEn: [
        'reduced movement',
        'reduced baby movements',
        'baby not moving',
        'less movement',
        'stopped kicking',
        'not kicking',
        'fewer movements',
      ],
      keywordsSw: [
        'mtoto hachezi',
        'hasogei tumboni',
        'harakati zimepungua',
      ],
      symptomIds: ['rf_reduced_movements'],
    },
    {
      id: 'rf_postpartum_heavy_bleeding',
      pathway: 'medical',
      titleEn: 'Heavy bleeding after birth',
      titleSw: 'Kutokwa na damu nyingi baada ya kujifungua',
      descriptionEn:
        'Heavy bleeding or passing large clots after giving birth requires emergency medical care immediately.',
      descriptionSw:
        'Kutokwa na damu nyingi au mabonge makubwa ya damu baada ya kujifungua kunahitaji huduma ya dharura mara moja.',
      keywordsEn: [
        'heavy bleeding after birth',
        'postpartum hemorrhage',
        'bleeding heavily after delivery',
        'clots after birth',
        'flooding after birth',
      ],
      keywordsSw: [
        'damu nyingi baada ya kujifungua',
        'mabonge ya damu baada ya kuzaa',
      ],
      symptomIds: ['rf_postpartum_heavy_bleeding'],
    },
    {
      id: 'rf_seizures',
      pathway: 'medical',
      titleEn: 'Seizures or fits',
      titleSw: 'Dege dege au kifafa',
      descriptionEn:
        'Any seizure, convulsion, or loss of consciousness is a medical emergency. Seek urgent help immediately.',
      descriptionSw:
        'Kifafa, dege dege, au kupoteza fahamu ni dharura ya kiafya. Tafuta msaada wa haraka mara moja.',
      keywordsEn: ['seizure', 'seizures', 'convulsion', 'convulsions', 'fitting', 'fits'],
      keywordsSw: ['dege dege', 'kifafa', 'kupoteza fahamu'],
      symptomIds: ['rf_seizures'],
    },
    {
      id: 'rf_suicidal_self_harm',
      pathway: 'mental_health',
      titleEn: 'Suicidal thoughts or thoughts of self-harm',
      titleSw: 'Mawazo ya kujiua au kujidhuru',
      descriptionEn:
        'You deserve immediate, compassionate support. Please reach out right now — you do not have to carry this alone.',
      descriptionSw:
        'Unastahili msaada wa haraka na wa huruma. Tafadhali wasiliana nasi sasa hivi — huhitaji kubeba hili peke yako.',
      keywordsEn: [
        'suicide',
        'suicidal',
        'kill myself',
        'end my life',
        'self harm',
        'self-harm',
        'hurt myself',
        'want to die',
        'better off dead',
        'not worth living',
        'cut myself',
      ],
      keywordsSw: [
        'kujiua',
        'kujidhuru',
        'nataka kufa',
        'kujitoa uhai',
        'kujiumiza',
      ],
      symptomIds: ['rf_suicidal_self_harm'],
    },
    {
      id: 'rf_harming_baby',
      pathway: 'mental_health',
      titleEn: 'Thoughts of harming a baby',
      titleSw: 'Mawazo ya kumdhuru mtoto',
      descriptionEn:
        'Scary or unwanted thoughts about harming a baby are treatable, and asking for urgent support keeps you and everyone safe without judgement.',
      descriptionSw:
        'Mawazo ya kutisha ya kumdhuru mtoto yanaweza kutibiwa, na kuomba msaada wa haraka bila hukumu kunakulinda wewe na mtoto.',
      keywordsEn: [
        'harm my baby',
        'hurt my baby',
        'harming a baby',
        'hurt the baby',
        'kill my baby',
        'thoughts of harming my child',
        'shake my baby',
      ],
      keywordsSw: ['kumdhuru mtoto', 'kumuumiza mtoto', 'kumuua mtoto'],
      symptomIds: ['rf_harming_baby'],
    },
    {
      id: 'rf_physical_violence',
      pathway: 'gbv',
      titleEn: 'Physical violence or domestic abuse',
      titleSw: 'Ukatili wa kimwili au unyanyasaji wa nyumbani',
      descriptionEn:
        'Being hit, beaten, choked, threatened, or hurt by a partner or anyone around you is never your fault. Safe, confidential support is ready right now.',
      descriptionSw:
        'Kupigwa, kutishiwa, au kuumizwa na mwenzi au mtu yeyote si kosa lako kamwe. Msaada wa siri na salama upo sasa hivi.',
      keywordsEn: [
        'physical violence',
        'domestic violence',
        'domestic abuse',
        'partner hit me',
        'husband hit me',
        'beaten',
        'choked',
        'hitting me',
        'abused at home',
        'physically hurt me',
        'threatened to kill me',
      ],
      keywordsSw: [
        'ukatili wa kimwili',
        'ananipiga',
        'kupigwa',
        'unyanyasaji wa nyumbani',
        'amenipiga',
        'kukatwa',
        'tishio la maisha',
      ],
      symptomIds: ['rf_physical_violence'],
    },
    {
      id: 'rf_sexual_violence',
      pathway: 'sexual_violence',
      titleEn: 'Sexual violence or forced sex',
      titleSw: 'Ukatili wa kijinsia au kulazimishwa tendo la ndoa',
      descriptionEn:
        'If you experienced sexual violence, rape, or any unwanted sexual act, urgent medical care (including PEP within 72 hours) and compassionate support are available.',
      descriptionSw:
        'Ikiwa umekumbwa na ubakaji au ukatili wowote wa kijinsia, huduma ya haraka ya matibabu (ikiwemo PEP ndani ya saa 72) na msaada wa huruma vinapatikana.',
      keywordsEn: [
        'sexual violence',
        'sexual assault',
        'rape',
        'raped',
        'forced sex',
        'non-consensual',
        'molested',
        'touched without consent',
        'forced me to have sex',
      ],
      keywordsSw: [
        'ukatili wa kijinsia',
        'ubakaji',
        'kubakwa',
        'nililazimishwa',
        'kulazimishwa tendo',
        'udhulumiwa kijinsia',
      ],
      symptomIds: ['rf_sexual_violence'],
    },
  ] satisfies RedFlagRule[],
};

export const RED_FLAG_METADATA = URGENT_SYMPTOM_RULES_CONFIG.metadata;
export const RED_FLAG_RULES: RedFlagRule[] = URGENT_SYMPTOM_RULES_CONFIG.rules;

/**
 * Evaluates selected symptom IDs, free-text narrative, and optional onset duration.
 */
export function evaluateRedFlags(
  selectedIds: string[],
  freeText: string,
  onsetValue?: number,
  onsetUnit?: OnsetUnit
): RedFlagRule[] {
  const matchedMap = new Map<string, RedFlagRule>();

  // 1. Direct symptom button matches
  for (const rule of RED_FLAG_RULES) {
    if (rule.symptomIds.some((id) => selectedIds.includes(id))) {
      matchedMap.set(rule.id, rule);
    }
  }

  // 2. Duration-based rule: heavy bleeding lasting more than 7 days (or >= 1 month)
  const hasHeavyBleedingSelected =
    selectedIds.includes('bleed_heavy') ||
    selectedIds.includes('rf_heavy_bleeding_dizziness') ||
    selectedIds.includes('rf_postpartum_heavy_bleeding');

  const durationExceeds7Days =
    typeof onsetValue === 'number' &&
    ((onsetUnit === 'days' &&
      onsetValue > URGENT_SYMPTOM_RULES_CONFIG.thresholds.heavyBleedingMaxDaysBeforeUrgent) ||
      (onsetUnit === 'months' && onsetValue >= 1));

  if (hasHeavyBleedingSelected && durationExceeds7Days) {
    const rule = RED_FLAG_RULES.find((r) => r.id === 'rf_heavy_bleeding_over_7_days');
    if (rule) matchedMap.set(rule.id, rule);
  }

  // 3. Combined symptom selection: heavy bleeding + dizziness/fainting
  if (
    selectedIds.includes('bleed_heavy') &&
    selectedIds.includes('other_dizziness_fainting')
  ) {
    const rule = RED_FLAG_RULES.find((r) => r.id === 'rf_heavy_bleeding_dizziness');
    if (rule) matchedMap.set(rule.id, rule);
  }

  // 4. Free-text keyword and compound natural-language checks
  const normalized = freeText.toLowerCase().trim();
  if (normalized.length > 0) {
    for (const rule of RED_FLAG_RULES) {
      const allKeywords = [...rule.keywordsEn, ...rule.keywordsSw];
      if (allKeywords.some((kw) => normalized.includes(kw.toLowerCase()))) {
        matchedMap.set(rule.id, rule);
      }
    }

    const hasHeavyBleedingText =
      /\b(heavy|soaking|flooding|lot of)\s+(blood|bleeding)\b/i.test(normalized) ||
      /damu nyingi/i.test(normalized);

    const hasDizzyText =
      /\b(dizzy|dizziness|faint|fainted|lightheaded|passing out)\b/i.test(normalized) ||
      /kizunguzungu|kuzirai/i.test(normalized);

    if (hasHeavyBleedingText && hasDizzyText) {
      const rule = RED_FLAG_RULES.find((r) => r.id === 'rf_heavy_bleeding_dizziness');
      if (rule) matchedMap.set(rule.id, rule);
    }

    if (hasHeavyBleedingText && durationExceeds7Days) {
      const rule = RED_FLAG_RULES.find((r) => r.id === 'rf_heavy_bleeding_over_7_days');
      if (rule) matchedMap.set(rule.id, rule);
    }

    const hasFeverOrSmell =
      /\b(fever|high temp|chills|foul|bad smell|smelly)\b/i.test(normalized) ||
      /homa|harufu mbaya/i.test(normalized);
    const hasPostContext =
      /\b(miscarriage|loss|abortion|birth|delivery|postpartum)\b/i.test(normalized) ||
      /mimba|kujifungua/i.test(normalized);
    if (hasFeverOrSmell && hasPostContext) {
      const rule = RED_FLAG_RULES.find((r) => r.id === 'rf_post_loss_fever_discharge');
      if (rule) matchedMap.set(rule.id, rule);
    }
  }

  return Array.from(matchedMap.values());
}
