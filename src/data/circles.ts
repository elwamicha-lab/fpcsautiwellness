import { CircleId, CirclePeerDM, CirclePost } from '../types/app';

export interface CircleDefinition {
  id: CircleId;
  nameEn: string;
  nameSw: string;
  facilitatorName: string;
  facilitatorRoleEn: string;
  facilitatorRoleSw: string;
  descriptionEn: string;
  descriptionSw: string;
  guidelinesEn: string[];
  guidelinesSw: string[];
  specialRuleEn?: string;
  specialRuleSw?: string;
  hideableTopics: { id: string; labelEn: string; labelSw: string }[];
}

export const CIRCLES_DATA: CircleDefinition[] = [
  {
    id: 'loss',
    nameEn: 'Miscarriage & loss support',
    nameSw: 'Msaada wa kuharibika na kupoteza mimba',
    facilitatorName: 'Njeri K. (Facilitator)',
    facilitatorRoleEn: 'Trained peer & bereavement facilitator',
    facilitatorRoleSw: 'Mwezeshaji aliyefunzwa wa huzuni',
    descriptionEn:
      'A quiet, protected space for women healing after miscarriage, ectopic pregnancy, stillbirth, neonatal loss, or termination for medical reasons.',
    descriptionSw:
      'Nafasi tulivu na salama kwa wanawake wanaopona baada ya kuharibika kwa mimba, mimba nje ya kizazi, au kupoteza mtoto.',
    guidelinesEn: [
      'Strict confidentiality: never screenshot, forward, or repeat what is shared here.',
      'No pregnancy announcements, ultrasound scans, or baby photos in this circle.',
      'Speak from your own experience; never blame a woman for a loss or give medical instructions.',
      'Add a content warning if discussing hospital procedures or heavy bleeding.',
    ],
    guidelinesSw: [
      'Usiri mkali: usipige picha ya skrini, usisambaze, au kurudia yanayosemwa hapa.',
      'Hakuna matangazo ya ujauzito mpya au picha za watoto katika mduara huu.',
      'Zungumza kutokana na uzoefu wako; usimlaumu mwanamke yeyote au kutoa maagizo ya dawa.',
      'Weka onyo la maudhui unapozungumzia taratibu za hospitali au damu nyingi.',
    ],
    specialRuleEn:
      'Circle safety rule: No pregnancy announcements or baby photos are allowed here. You can also hide specific topics below.',
    specialRuleSw:
      'Kanuni ya usalama wa mduara: Matangazo ya ujauzito na picha za watoto haziruhusiwi hapa. Unaweza pia kuficha mada hapa chini.',
    hideableTopics: [
      { id: 'trying_again', labelEn: 'Trying to conceive again', labelSw: 'Kujaribu kupata mimba tena' },
      { id: 'hospital_procedures', labelEn: 'Hospital procedures & scans', labelSw: 'Taratibu za hospitali' },
      { id: 'family_pressure', labelEn: 'Family & community pressure', labelSw: 'Shinikizo la familia' },
    ],
  },
  {
    id: 'pcos',
    nameEn: 'PCOS & hormonal health',
    nameSw: 'PCOS na afya ya homoni',
    facilitatorName: 'Achieng O. (Facilitator)',
    facilitatorRoleEn: 'Community health advocate',
    facilitatorRoleSw: 'Mtetezi wa afya ya jamii',
    descriptionEn:
      'Practical encouragement and shared stories on irregular cycles, PCOS tests, fatigue, and finding clinicians who listen.',
    descriptionSw:
      'Msaada wa vitendo na hadithi za pamoja kuhusu hedhi isiyo ya kawaida, vipimo vya PCOS, uchovu, na madaktari wanaosikiliza.',
    guidelinesEn: [
      'Respect everyone’s body and treatment choices without body-shaming.',
      'Do not promote unregulated herbs, miracle cures, or prescription doses.',
      'No forwarding or exporting posts outside this circle.',
    ],
    guidelinesSw: [
      'Heshimu mwili wa kila mtu na maamuzi yake ya matibabu bila aibu.',
      'Usipendekeze dawa zisizoidhinishwa au dozi za dawa.',
      'Usisambaze machapisho nje ya mduara huu.',
    ],
    hideableTopics: [
      { id: 'weight_talk', labelEn: 'Weight & diet discussions', labelSw: 'Mazungumzo ya uzito na lishe' },
      { id: 'fertility_worry', labelEn: 'Fertility worries', labelSw: 'Wasiwasi wa uzazi' },
    ],
  },
  {
    id: 'menopause',
    nameEn: 'Perimenopause & menopause',
    nameSw: 'Perimenopause na kukoma kwa hedhi',
    facilitatorName: 'Mama Pendo (Facilitator)',
    facilitatorRoleEn: 'Midlife women’s circle host',
    facilitatorRoleSw: 'Mwenyeji wa mduara wa wanawake',
    descriptionEn:
      'Honest conversation about hot flushes, sleepless nights, shifting cycles, work, and midlife wellbeing across Kenya.',
    descriptionSw:
      'Mazungumzo ya kweli kuhusu joto la ghafla, kukosa usingizi, mabadiliko ya hedhi, kazi, na ustawi.',
    guidelinesEn: [
      'Honour privacy; no screenshots or sharing outside the circle.',
      'Share what helped you talk to a doctor, not medical prescriptions.',
      'Welcome all stages of perimenopause and menopause kindly.',
    ],
    guidelinesSw: [
      'Heshimu faragha; hakuna picha za skrini au kusambaza nje.',
      'Shiriki kilichokusaidia kuzungumza na daktari, si maagizo ya dawa.',
      'Karibisha hatua zote za kukoma kwa hedhi kwa heshima.',
    ],
    hideableTopics: [
      { id: 'sleep_fatigue', labelEn: 'Severe insomnia', labelSw: 'Ukosefu mkali wa usingizi' },
    ],
  },
  {
    id: 'postpartum',
    nameEn: 'Postpartum & mental health',
    nameSw: 'Baada ya kujifungua na afya ya akili',
    facilitatorName: 'Halima M. (Facilitator)',
    facilitatorRoleEn: 'Peer mental health mentor',
    facilitatorRoleSw: 'Mshauri wa rika wa afya ya akili',
    descriptionEn:
      'Non-judgemental support for exhaustion, anxiety, sadness, and adjusting emotionally after birth or pregnancy.',
    descriptionSw:
      'Msaada bila hukumu kwa uchovu, wasiwasi, huzuni, na kuzoea kihisia baada ya kujifungua.',
    guidelinesEn: [
      'Zero judgement on feeding, sleep, or asking for mental health care.',
      'Use content warnings when describing panic attacks or severe distress.',
      'If someone needs urgent help, encourage them to tap Get help now.',
    ],
    guidelinesSw: [
      'Hakuna hukumu kuhusu malezi au kuomba msaada wa afya ya akili.',
      'Tumia onyo la maudhui unapoelezea hofu kali.',
      'Mtu akihitaji msaada wa haraka, mhimize abonyeze Pata msaada sasa.',
    ],
    hideableTopics: [
      { id: 'intrusive_thoughts', labelEn: 'Intrusive thoughts & panic', labelSw: 'Mawazo yanayotisha na hofu' },
    ],
  },
];

export const INITIAL_CIRCLE_POSTS: CirclePost[] = [
  {
    id: 'post-1',
    circleId: 'loss',
    authorAlias: 'Njeri K. (Facilitator)',
    authorRole: 'facilitator',
    createdAt: '2 hours ago',
    topicTag: 'community_check_in',
    contentEn:
      'Welcome to this week’s quiet check-in. Whether your loss was two weeks ago or two years ago, you do not have to pretend you are fine today. Share one small thing that brought you comfort—or simply read in silence.',
    contentSw:
      'Karibu kwenye ukaguzi wa wiki hii. Iwe ulipoteza mimba wiki mbili zilizopita au miaka miwili iliyopita, huhitaji kujifanya uko sawa leo. Shiriki jambo dogo lililokupa faraja—au soma tu kimya kimya.',
    supportCount: 18,
    replies: [
      {
        id: 'rep-1',
        authorAlias: 'Acacia_Rose',
        textEn: 'Taking a slow walk before 7am when the estate is still quiet helped me breathe today.',
        textSw: 'Kutembea taratibu asubuhi kulisaidia sana leo.',
        createdAt: '1 hour ago',
      },
    ],
  },
  {
    id: 'post-2',
    circleId: 'loss',
    authorAlias: 'QuietRiver_24',
    createdAt: 'Yesterday',
    topicTag: 'family_pressure',
    contentWarning: {
      en: 'Contains discussion of painful comments from relatives after miscarriage',
      sw: 'Ina mazungumzo kuhusu maneno yanayoumiza kutoka kwa jamaa baada ya kuharibika kwa mimba',
    },
    contentEn:
      'An aunt asked me at a family lunch in Kiambu when we are "finally starting" and it broke me inside. I excused myself to the washroom just to cry. How do you protect your peace at family gatherings?',
    contentSw:
      'Shangazi aliniuliza kwenye chakula cha familia Kiambu lini "tutapata mtoto" na iliniumiza sana. Nilienda chooni kulia tu. Mnajilinda vipi kwenye mikusanyiko ya familia?',
    supportCount: 27,
    replies: [
      {
        id: 'rep-2',
        authorAlias: 'Njeri K. (Facilitator)',
        authorRole: 'facilitator',
        textEn: 'Thank you for trusting us with this. You owe nobody details of your grief. Even stepping outside for air or saying "We are focusing on health right now" is valid.',
        textSw: 'Asante kwa kutuamini. Huna deni la kumweleza yeyote maelezo ya huzuni yako.',
        createdAt: '20 hours ago',
      },
    ],
  },
  {
    id: 'post-3',
    circleId: 'loss',
    authorAlias: 'Sunbird_Nbi',
    createdAt: '2 days ago',
    topicTag: 'hospital_procedures',
    contentWarning: {
      en: 'Mentions hospital scan & ectopic surgery recovery',
      sw: 'Inataja kipimo cha hospitali na kupona baada ya upasuaji wa ectopic',
    },
    contentEn:
      'Three weeks post-ectopic surgery. Physically the stitches are healing, though I still tire fast when climbing stairs. Reading the recovery article here helped me know which warning signs to watch.',
    contentSw:
      'Wiki tatu baada ya upasuaji wa mimba nje ya kizazi. Kimwili mishono inapona, ingawa bado nachoka haraka.',
    supportCount: 15,
    replies: [],
  },
  {
    id: 'post-4',
    circleId: 'pcos',
    authorAlias: 'Achieng O. (Facilitator)',
    authorRole: 'facilitator',
    createdAt: '5 hours ago',
    topicTag: 'general',
    contentEn:
      'Reminder: if a clinic tells you to "just lose weight and come back when you want children" without checking your pain or blood work, you are allowed to seek a second opinion.',
    contentSw:
      'Kumbusho: kliniki ikikuambia "punguza uzito tu" bila kuchunguza maumivu au damu yako, una haki ya kutafuta maoni ya daktari mwingine.',
    supportCount: 34,
    replies: [],
  },
  {
    id: 'post-5',
    circleId: 'pcos',
    authorAlias: 'MombasaLotus',
    createdAt: '1 day ago',
    topicTag: 'fertility_worry',
    contentEn:
      'After tracking my cycles for 3 months in the app, my doctor finally saw the 48-day gaps clearly and ordered hormone tests. Having written dates made all the difference.',
    contentSw:
      'Baada ya kufuatilia hedhi yangu kwa miezi 3, daktari aliona wazi pengo la siku 48 na akaagiza vipimo vya homoni.',
    supportCount: 19,
    replies: [],
  },
  {
    id: 'post-6',
    circleId: 'menopause',
    authorAlias: 'Mama Pendo (Facilitator)',
    authorRole: 'facilitator',
    createdAt: '3 hours ago',
    topicTag: 'sleep_fatigue',
    contentEn:
      'At 49, waking up at 3am drenched in sweat felt alarming until I learned it was perimenopause. Wearing cotton layers and noting hot flushes helped my doctor and me make a real plan.',
    contentSw:
      'Nikiwa na miaka 49, kuamka saa tisa usiku na jasho jingi kulinitisha hadi nilipojua ni perimenopause. Kuandika dalili kulinisaidia mimi na daktari wangu.',
    supportCount: 22,
    replies: [],
  },
  {
    id: 'post-7',
    circleId: 'postpartum',
    authorAlias: 'Halima M. (Facilitator)',
    authorRole: 'facilitator',
    createdAt: '6 hours ago',
    topicTag: 'intrusive_thoughts',
    contentWarning: {
      en: 'Discusses postpartum anxiety and overwhelm',
      sw: 'Inazungumzia wasiwasi na kuzidiwa baada ya kujifungua',
    },
    contentEn:
      'When anxiety feels loud at night, talking to a real person on the hotline or a counsellor does not mean you are failing. Reaching out is care.',
    contentSw:
      'Wasiwasi unapokuwa mwingi usiku, kuzungumza na mtu halisi kwenye simu ya msaada hakumaanishi umeshindwa. Kuomba msaada ni kujijali.',
    supportCount: 29,
    replies: [],
  },
];

export const INITIAL_PEER_DMS: CirclePeerDM[] = [
  {
    id: 'dm-1',
    circleId: 'loss',
    peerAlias: 'Acacia_Rose',
    peerOptedIn: true,
    userOptedIn: false,
    messages: [
      {
        id: 'm-1',
        sender: 'peer',
        text: 'Hi sister, thank you for your kind reply in the circle. No rush at all—I am here if you ever want to chat one-on-one.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'dm-2',
    circleId: 'pcos',
    peerAlias: 'MombasaLotus',
    peerOptedIn: false,
    userOptedIn: false,
    messages: [],
  },
];
