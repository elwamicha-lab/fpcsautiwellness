import { Language } from '../types/app';

export const TRANSLATIONS: Record<
  Language,
  {
    common: {
      getHelpNow: string;
      quickExit: string;
      languageLabel: string;
      english: string;
      kiswahili: string;
      back: string;
      next: string;
      skip: string;
      save: string;
      cancel: string;
      close: string;
      hide: string;
      restore: string;
      talkToPerson: string;
      notDiagnosis: string;
      call: string;
      whatsapp: string;
      loading: string;
      sent: string;
      readAloud: string;
      stopReading: string;
      voiceInput: string;
      stopVoiceInput: string;
    };
    nav: {
      home: string;
      symptoms: string;
      companion: string;
      circles: string;
      more: string;
      library: string;
      lossPathway: string;
      findCare: string;
      hotline: string;
      tracker: string;
      privacy: string;
      staff: string;
      manual: string;
    };
    helpModal: {
      title: string;
      subtitle: string;
      pathwaysTitle: string;
      emergencyTitle: string;
      nationalEmergency: string;
      ambulance: string;
      crisisLine: string;
      mentalHealthLine: string;
      mentalWellnessCallback: string;
      gbvLine: string;
      sexualViolenceLine: string;
      nearestFacilities: string;
      talkToPersonDesc: string;
      openHotline: string;
    };
    redFlag: {
      badge: string;
      title: string;
      subtitle: string;
      matchedSigns: string;
      emergencyNumbers: string;
      nearestFacilities: string;
      cannotDismissNote: string;
      followUpButton: string;
      followUpTitle: string;
      followUpBody: string;
      gotCareYes: string;
      gotCareNotYet: string;
      gotCareNeedHelp: string;
      followUpRecorded: string;
      returnSafe: string;
    };
    onboarding: {
      welcomeTitle: string;
      stepOf: string;
      chooseLanguage: string;
      chooseLanguageHint: string;
      dobTitle: string;
      dobHint: string;
      dobLabel: string;
      under18Title: string;
      under18Body: string;
      under18Youth: string;
      under18ChildLine: string;
      under18ChangeDob: string;
      termsTitle: string;
      termsSummary: string;
      acceptTermsLabel: string;
      sensitiveConsentTitle: string;
      sensitiveConsentBody: string;
      sensitiveConsentToggle: string;
      profileTitle: string;
      displayNameLabel: string;
      displayNamePlaceholder: string;
      avatarLabel: string;
      locationTitle: string;
      locationHint: string;
      countryLabel: string;
      countyLabel: string;
      townLabel: string;
      supportTitle: string;
      supportHint: string;
      supportOptions: {
        emotional: string;
        health_info: string;
        peer_support: string;
        practical_help: string;
      };
      privacyDefaultsTitle: string;
      privacyHiddenOn: string;
      privacyDiscreetOn: string;
      finishButton: string;
    };
    home: {
      greeting: string;
      subtitle: string;
      customizeCards: string;
      hiddenCardsCount: string;
      showAllCards: string;
      cards: {
        my_journey: string;
        upcoming_appointment: string;
        recommended_reading: string;
        my_circles: string;
        new_messages: string;
        available_support: string;
        next_steps: string;
      };
    };
    symptoms: {
      title: string;
      subtitle: string;
      privacyNote: string;
      stepCategories: string;
      stepDetails: string;
      freeTextLabel: string;
      freeTextPlaceholder: string;
      onsetLabel: string;
      onsetNumberLabel: string;
      onsetUnitLabel: string;
      daysUnit: string;
      monthsUnit: string;
      frequencyLabel: string;
      severityLabel: string;
      checkButton: string;
      resetButton: string;
      resultTitle: string;
      seeProfessional: string;
      urgencyLabel: string;
      urgencyValues: {
        today: string;
        within_days: string;
        routine: string;
      };
      matchedReading: string;
      findProviderCta: string;
      talkCta: string;
    };
    companion: {
      title: string;
      subtitle: string;
      badge: string;
      talkToPerson: string;
      newPrivateChat: string;
      deleteChat: string;
      memoryOffNotice: string;
      inputPlaceholder: string;
      send: string;
      starterTitle: string;
      starters: string[];
      welcomeMessage: string;
      mentionedArticles: string;
    };
  }
> = {
  en: {
    common: {
      getHelpNow: 'Get help now',
      quickExit: 'Quick exit',
      languageLabel: 'Language',
      english: 'English',
      kiswahili: 'Kiswahili',
      back: 'Back',
      next: 'Continue',
      skip: 'Skip for now',
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      hide: 'Hide card',
      restore: 'Show hidden',
      talkToPerson: 'Talk to a person',
      notDiagnosis: 'This is guidance only, not a medical diagnosis.',
      call: 'Call',
      whatsapp: 'WhatsApp',
      loading: 'Thinking gently...',
      sent: 'Sent',
      readAloud: 'Read aloud',
      stopReading: 'Stop reading',
      voiceInput: 'Speak using microphone',
      stopVoiceInput: 'Stop microphone',
    },
    nav: {
      home: 'Home',
      symptoms: 'Symptoms',
      companion: 'Companion',
      circles: 'Circles',
      more: 'More',
      library: 'Knowledge library',
      lossPathway: 'Pregnancy loss support',
      findCare: 'Find care',
      hotline: 'Talk to a person',
      tracker: 'My tracker & journal',
      privacy: 'Privacy & safety',
      staff: 'Staff view (Demo)',
      manual: 'User manual',
    },
    helpModal: {
      title: 'Get help now',
      subtitle: 'Confidential, non-judgemental support is available. Choose the support pathway that fits what is happening right now.',
      pathwaysTitle: 'Open a dedicated emergency screen',
      emergencyTitle: 'Emergency & crisis lines (Kenya)',
      nationalEmergency: 'National emergency line',
      ambulance: 'Emergency ambulance / hospital',
      crisisLine: '24/7 Women’s health & crisis line',
      mentalHealthLine: '24/7 Mental health & suicide support',
      mentalWellnessCallback: 'Mental-wellness callback line',
      gbvLine: 'GBV helpline (24/7)',
      sexualViolenceLine: 'Sexual violence helpline (24/7)',
      nearestFacilities: 'Nearest urgent & GBV centres',
      talkToPersonDesc: 'Speak, WhatsApp, or request a callback at a safe time with a trained Kenyan counsellor.',
      openHotline: 'Open Talk to a person',
    },
    redFlag: {
      badge: 'Urgent safety alert',
      title: 'Get care now',
      subtitle: 'What you described needs urgent, in-person medical or crisis attention right away. Please do not wait.',
      matchedSigns: 'Warning signs identified',
      emergencyNumbers: 'Urgent phone numbers',
      nearestFacilities: 'Nearest emergency & support centres',
      cannotDismissNote: 'For your safety, this urgent alert stays open until you reach care or update us below.',
      followUpButton: 'I have seen these options — update care status',
      followUpTitle: 'Did you get care?',
      followUpBody: 'Checking in gently. Letting us know helps us support your next step.',
      gotCareYes: 'Yes, I got medical or crisis care',
      gotCareNotYet: 'Not yet, I am still arranging transport or support',
      gotCareNeedHelp: 'I still need help right now',
      followUpRecorded: 'Thank you for letting us know. We are always here if anything changes.',
      returnSafe: 'Return to app',
    },
    onboarding: {
      welcomeTitle: 'A calm, private space that walks with you.',
      stepOf: 'Step',
      chooseLanguage: 'Choose your language',
      chooseLanguageHint: 'You can switch between English and Kiswahili on any screen.',
      dobTitle: 'Confirm your date of birth',
      dobHint: 'This space is designed for adult women aged 18 and over in Kenya. We do not show your birth date to anyone.',
      dobLabel: 'Date of birth',
      under18Title: 'Thank you for visiting — this app is for adults 18+',
      under18Body:
        'This app is designed for adults aged 18 and over, and a parent or trusted guardian needs to be involved when seeking care under 18. Because you entered an age under 18, access to the rest of this app is blocked.',
      under18Youth: 'Youth-friendly health support (involve a parent or guardian)',
      under18ChildLine: 'National Child Helpline (Free & confidential)',
      under18ChangeDob: 'Entered the wrong birth date? Re-check date of birth',
      termsTitle: 'Terms, privacy & sensitive data consent',
      termsSummary: 'Your notes stay private on this device in this prototype. You control what you share and can delete all your data anytime.',
      acceptTermsLabel: 'I have read and accept the Terms of Use and Privacy Summary.',
      sensitiveConsentTitle: 'Separate opt-in: Sensitive health data',
      sensitiveConsentBody: 'Symptom checks, tracker logs, journal notes, and loss notes are sensitive health data. Opting in allows the app to store them locally in your browser for your own reflection.',
      sensitiveConsentToggle: 'Yes, I consent to storing my sensitive health data locally for my personal use (optional).',
      profileTitle: 'Choose a display name & avatar',
      displayNameLabel: 'Display name or pseudonym',
      displayNamePlaceholder: 'e.g. Acacia, Mama Amani, or a nickname',
      avatarLabel: 'Pick an avatar (no photo needed)',
      locationTitle: 'Country, county & town only',
      locationHint: 'We never ask for your street address or GPS location. County and town only help match nearby care.',
      countryLabel: 'Country',
      countyLabel: 'County (all 47 counties in Kenya)',
      townLabel: 'Town / area (optional)',
      supportTitle: 'What support do you want?',
      supportHint: 'Select any combination. You can change this anytime.',
      supportOptions: {
        emotional: 'Emotional support & warm listening',
        health_info: 'Clear health information',
        peer_support: 'Peer support circles',
        practical_help: 'Practical help & finding care',
      },
      privacyDefaultsTitle: 'Your privacy defaults are ON',
      privacyHiddenOn: 'Profile hidden from public directories',
      privacyDiscreetOn: 'Discreet notifications enabled',
      finishButton: 'Enter my private space',
    },
    home: {
      greeting: 'Hello',
      subtitle: 'Take one gentle step at a time. Everything here moves at your pace.',
      customizeCards: 'Customize cards',
      hiddenCardsCount: 'hidden',
      showAllCards: 'Show all cards',
      cards: {
        my_journey: 'My journey',
        upcoming_appointment: 'Upcoming appointment',
        recommended_reading: 'Recommended reading',
        my_circles: 'My circles',
        new_messages: 'New messages',
        available_support: 'Available support',
        next_steps: 'Next steps',
      },
    },
    symptoms: {
      title: 'Symptom check',
      subtitle: 'Tap a category tab and select what you are noticing. Urgent warning signs are checked immediately.',
      privacyNote: 'Your symptom check stays in your browser and is never sent to an external platform.',
      stepCategories: 'Choose a category tab and tap what applies',
      stepDetails: 'When it started, how often & intensity',
      freeTextLabel: 'Describe in your own words (optional)',
      freeTextPlaceholder: 'For example: heavy cramps since yesterday, dizziness, or anything else...',
      onsetLabel: 'When did this start?',
      onsetNumberLabel: 'Number',
      onsetUnitLabel: 'Days or months',
      daysUnit: 'Days (0–31)',
      monthsUnit: 'Months (1–12)',
      frequencyLabel: 'How often does it come?',
      severityLabel: 'Severity (0 = none, 10 = worst imaginable)',
      checkButton: 'Review guidance',
      resetButton: 'Start another check',
      resultTitle: 'Suggested next step',
      seeProfessional: 'Type of professional to see',
      urgencyLabel: 'How soon to seek care',
      urgencyValues: {
        today: 'Today',
        within_days: 'Within a few days',
        routine: 'Routine visit',
      },
      matchedReading: 'Reading matched to what you shared',
      findProviderCta: 'Find care in your county',
      talkCta: 'Talk to a person',
    },
    companion: {
      title: 'AI companion – not a doctor',
      subtitle: 'Warm, judgement-free support grounded in our library.',
      badge: 'AI companion – not a doctor',
      talkToPerson: 'Talk to a person',
      newPrivateChat: 'New private chat',
      deleteChat: 'Delete chat',
      memoryOffNotice: 'AI memory is OFF in Privacy & Safety. This chat stays temporary and clears on New private chat.',
      inputPlaceholder: 'Write or speak a message in English or Kiswahili...',
      send: 'Send',
      starterTitle: 'You can start with anything on your mind:',
      starters: [
        'I had a pregnancy loss and feel overwhelmed when family asks questions.',
        'My periods are very painful and irregular. What should I ask a doctor?',
        'Can you explain my workplace rights around medical leave in Kenya?',
      ],
      welcomeMessage:
        'Hello. I am your companion here—never a doctor, and never here to judge. You can write or speak in English or Kiswahili about how you are feeling, questions for a clinic visit, or what support you need today.',
      mentionedArticles: 'Helpful library reading',
    },
  },
  sw: {
    common: {
      getHelpNow: 'Pata msaada sasa',
      quickExit: 'Toka haraka',
      languageLabel: 'Lugha',
      english: 'English',
      kiswahili: 'Kiswahili',
      back: 'Rudi',
      next: 'Endelea',
      skip: 'Ruka kwa sasa',
      save: 'Hifadhi',
      cancel: 'Ghairi',
      close: 'Funga',
      hide: 'Ficha kadi',
      restore: 'Onyesha zilizofichwa',
      talkToPerson: 'Zungumza na mtu',
      notDiagnosis: 'Huu ni mwongozo tu, si utambuzi wa kimatibabu.',
      call: 'Piga simu',
      whatsapp: 'WhatsApp',
      loading: 'Inatafakari kwa upole...',
      sent: 'Imetumwa',
      readAloud: 'Soma kwa sauti',
      stopReading: 'Simamisha sauti',
      voiceInput: 'Zungumza kwa kipaza sauti',
      stopVoiceInput: 'Zima kipaza sauti',
    },
    nav: {
      home: 'Nyumbani',
      symptoms: 'Dalili',
      companion: 'Msaidizi',
      circles: 'Miduara',
      more: 'Zaidi',
      library: 'Maktaba ya maarifa',
      lossPathway: 'Msaada wa kupoteza mimba',
      findCare: 'Tafuta huduma',
      hotline: 'Zungumza na mtu',
      tracker: 'Kifuatiliaji na shajara',
      privacy: 'Faragha na usalama',
      staff: 'Mwonekano wa wafanyakazi (Mfano)',
      manual: 'Mwongozo wa mtumiaji',
    },
    helpModal: {
      title: 'Pata msaada sasa',
      subtitle: 'Msaada wa siri na usio na hukumu unapatikana. Chagua njia ya msaada inayolingana na hali yako sasa hivi.',
      pathwaysTitle: 'Fungua skrini maalumu ya dharura',
      emergencyTitle: 'Namba za dharura na shida (Kenya)',
      nationalEmergency: 'Namba ya dharura ya taifa',
      ambulance: 'Ambulansi / hospitali ya dharura',
      crisisLine: 'Laini ya saa 24 ya afya ya wanawake',
      mentalHealthLine: 'Laini ya saa 24 ya afya ya akili',
      mentalWellnessCallback: 'Laini ya kupigiwa simu ya afya ya akili',
      gbvLine: 'Laini ya msaada wa GBV (Saa 24)',
      sexualViolenceLine: 'Laini ya msaada wa ukatili wa kijinsia (Saa 24)',
      nearestFacilities: 'Vituo vya dharura na GBV vilivyo karibu',
      talkToPersonDesc: 'Piga simu, WhatsApp, au omba kupigiwa simu wakati salama na mshauri aliyefunzwa Kenya.',
      openHotline: 'Fungua Zungumza na mtu',
    },
    redFlag: {
      badge: 'Tahadhari ya dharura ya usalama',
      title: 'Pata huduma sasa',
      subtitle: 'Ulichoeleza kinahitaji huduma ya haraka ya daktari au msaada wa dharura mara moja. Tafadhali usisubiri.',
      matchedSigns: 'Dalili za tahadhari zilizotambuliwa',
      emergencyNumbers: 'Namba za simu za dharura',
      nearestFacilities: 'Vituo vya dharura na msaada vilivyo karibu',
      cannotDismissNote: 'Kwa usalama wako, tahadhari hii inabaki wazi hadi upate huduma au utujulishe hapa chini.',
      followUpButton: 'Nimeona chaguzi hizi — sasisha hali ya huduma',
      followUpTitle: 'Je, ulipata huduma?',
      followUpBody: 'Tunakagua kwa upole. Kutujulisha kunatusaidia kukuelekeza hatua inayofuata.',
      gotCareYes: 'Ndiyo, nilipata huduma ya matibabu au dharura',
      gotCareNotYet: 'Bado, ninaandaa usafiri au msaada',
      gotCareNeedHelp: 'Bado ninahitaji msaada sasa hivi',
      followUpRecorded: 'Asante kwa kutujulisha. Tuko hapa kila wakati hali ikibadilika.',
      returnSafe: 'Rudi kwenye programu',
    },
    onboarding: {
      welcomeTitle: 'Nafasi tulivu na ya siri inayotembea nawe.',
      stepOf: 'Hatua',
      chooseLanguage: 'Chagua lugha yako',
      chooseLanguageHint: 'Unaweza kubadilisha kati ya Kiingereza na Kiswahili kwenye skrini yoyote.',
      dobTitle: 'Thibitisha tarehe yako ya kuzaliwa',
      dobHint: 'Nafasi hii imeundwa kwa wanawake wazima wenye umri wa miaka 18 na zaidi nchini Kenya. Hatuonyeshi tarehe yako kwa yeyote.',
      dobLabel: 'Tarehe ya kuzaliwa',
      under18Title: 'Asante kwa kutembelea — programu hii ni ya watu wazima 18+',
      under18Body:
        'Programu hii imeundwa kwa watu wazima wenye umri wa miaka 18 na zaidi, na mzazi au mlezi anapaswa kushirikishwa unapotafuta huduma chini ya miaka 18. Kwa kuwa uliingiza umri chini ya miaka 18, ufikiaji wa sehemu zingine za programu umezuiwa.',
      under18Youth: 'Huduma rafiki kwa vijana (shirikisha mzazi au mlezi)',
      under18ChildLine: 'Laini ya Taifa ya Msaada kwa Watoto (Bure na siri)',
      under18ChangeDob: 'Uliingiza tarehe isiyo sahihi? Kagua tena tarehe ya kuzaliwa',
      termsTitle: 'Masharti, faragha na idhini ya taarifa nyeti',
      termsSummary: 'Kumbukumbu zako zinabaki kwa siri kwenye kifaa hiki katika mfano huu. Unadhibiti unachoshiriki na unaweza kufuta taarifa zako zote wakati wowote.',
      acceptTermsLabel: 'Nimesoma na ninakubali Masharti ya Matumizi na Muhtasari wa Faragha.',
      sensitiveConsentTitle: 'Chaguo tofauti: Taarifa nyeti za afya',
      sensitiveConsentBody: 'Ukaguzi wa dalili, kifuatiliaji, shajara, na kumbukumbu za kupoteza mimba ni taarifa nyeti. Kukubali kunaruhusu programu kuzihifadhi kwenye kivinjari chako kwa matumizi yako.',
      sensitiveConsentToggle: 'Ndiyo, nakubali kuhifadhi taarifa zangu nyeti za afya kwenye kifaa hiki kwa matumizi yangu binafsi (hiari).',
      profileTitle: 'Chagua jina la kutumia na picha ya ishara',
      displayNameLabel: 'Jina la kutumia au jina bandia',
      displayNamePlaceholder: 'mf. Acacia, Mama Amani, au jina la siri',
      avatarLabel: 'Chagua ishara (hakuna picha ya uso inayohitajika)',
      locationTitle: 'Nchi, kaunti na mji pekee',
      locationHint: 'Hatuulizi anwani ya nyumbani au GPS kamwe. Kaunti na mji husaidia tu kupata huduma zilizo karibu.',
      countryLabel: 'Nchi',
      countyLabel: 'Kaunti (Kaunti 47 za Kenya)',
      townLabel: 'Mji / eneo (hiari)',
      supportTitle: 'Unataka msaada wa aina gani?',
      supportHint: 'Chagua mchanganyiko wowote. Unaweza kubadilisha wakati wowote.',
      supportOptions: {
        emotional: 'Msaada wa kihisia na kusikilizwa kwa upole',
        health_info: 'Taarifa wazi za afya',
        peer_support: 'Miduara ya msaada wa rika',
        practical_help: 'Msaada wa vitendo na kutafuta kliniki',
      },
      privacyDefaultsTitle: 'Mipangilio yako ya faragha IMEWASHWA',
      privacyHiddenOn: 'Wasifu umefichwa kutoka orodha za umma',
      privacyDiscreetOn: 'Arifa za siri zimewashwa',
      finishButton: 'Ingia kwenye nafasi yangu ya siri',
    },
    home: {
      greeting: 'Habari',
      subtitle: 'Chukua hatua moja ya upole kwa wakati mmoja. Kila kitu hapa kinaenda kwa mwendo wako.',
      customizeCards: 'Panga kadi',
      hiddenCardsCount: 'zimefichwa',
      showAllCards: 'Onyesha kadi zote',
      cards: {
        my_journey: 'Safari yangu',
        upcoming_appointment: 'Miadi inayokuja',
        recommended_reading: 'Usomaji unaopendekezwa',
        my_circles: 'Miduara yangu',
        new_messages: 'Ujumbe mpya',
        available_support: 'Msaada unaopatikana',
        next_steps: 'Hatua zinazofuata',
      },
    },
    symptoms: {
      title: 'Ukaguzi wa dalili',
      subtitle: 'Bonyeza kichupo cha kategoria na uchague unachohisi. Dalili za hatari hukaguliwa mara moja.',
      privacyNote: 'Ukaguzi wako wa dalili unabaki kwenye kivinjari chako na hautumwi kwa jukwaa lolote la nje.',
      stepCategories: 'Chagua kichupo cha kategoria na ubonyeze dalili',
      stepDetails: 'Ilipoanza, marudio na ukali',
      freeTextLabel: 'Eleza kwa maneno yako mwenyewe (hiari)',
      freeTextPlaceholder: 'Kwa mfano: maumivu makali ya hedhi tangu jana, kizunguzungu, au mengineyo...',
      onsetLabel: 'Ilianza lini?',
      onsetNumberLabel: 'Namba',
      onsetUnitLabel: 'Siku au miezi',
      daysUnit: 'Siku (0–31)',
      monthsUnit: 'Miezi (1–12)',
      frequencyLabel: 'Inatokea mara ngapi?',
      severityLabel: 'Ukali (0 = hakuna, 10 = kali zaidi)',
      checkButton: 'Tazama mwongozo',
      resetButton: 'Anza ukaguzi mwingine',
      resultTitle: 'Hatua inayopendekezwa',
      seeProfessional: 'Aina ya mtaalamu wa kumuona',
      urgencyLabel: 'Wakati wa kutafuta huduma',
      urgencyValues: {
        today: 'Leo',
        within_days: 'Ndani ya siku chache',
        routine: 'Ziara ya kawaida',
      },
      matchedReading: 'Makala yanayolingana na ulichoshiriki',
      findProviderCta: 'Tafuta huduma katika kaunti yako',
      talkCta: 'Zungumza na mtu',
    },
    companion: {
      title: 'Msaidizi wa AI – si daktari',
      subtitle: 'Msaada wa upole bila hukumu unaozingatia maktaba yetu.',
      badge: 'Msaidizi wa AI – si daktari',
      talkToPerson: 'Zungumza na mtu',
      newPrivateChat: 'Mazungumzo mapya ya siri',
      deleteChat: 'Futa mazungumzo',
      memoryOffNotice: 'Kumbukumbu ya AI IMEZIMWA katika Faragha na Usalama. Mazungumzo haya ni ya muda tu.',
      inputPlaceholder: 'Andika au zungumza kwa Kiswahili au Kiingereza...',
      send: 'Tuma',
      starterTitle: 'Unaweza kuanza na chochote kilicho moyoni mwako:',
      starters: [
        'Nilipoteza mimba na ninahisi kuzidiwa familia inapouliza maswali.',
        'Hedhi yangu inauma sana na haina mpangilio. Nimwulize daktari nini?',
        'Unaweza kueleza haki zangu za likizo ya matibabu kazini Kenya?',
      ],
      welcomeMessage:
        'Hujambo. Mimi ni msaidizi wako hapa—si daktari, na sipo hapa kukuhukumu. Unaweza kuandika au kuzungumza kwa Kiswahili au Kiingereza kuhusu unavyojisikia au maswali ya kliniki.',
      mentionedArticles: 'Makala muhimu kutoka maktaba',
    },
  },
};
