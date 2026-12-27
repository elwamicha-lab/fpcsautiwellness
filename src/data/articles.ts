import type { LibraryArticle } from '../types/app.ts';

export const LIBRARY_ARTICLES: LibraryArticle[] = [
  {
    id: 'art-miscarriage',
    topic: 'loss',
    lifeStage: 'after_loss',
    titleEn: 'Understanding miscarriage: what happens and why it is not your fault',
    titleSw: 'Kuelewa kuharibika kwa mimba: kinachotokea na kwa nini si kosa lako',
    summaryEn:
      'Plain-language facts on early and late miscarriage, emotional care, and when to seek follow-up.',
    summarySw:
      'Maelezo rahisi kuhusu kuharibika kwa mimba mapema au baadaye, utunzaji wa kihisia, na wakati wa kutafuta huduma.',
    bodyEn: [
      'A miscarriage is the spontaneous loss of a pregnancy before 24 weeks. It is far more common than most people talk about, and in almost every case it happens because of natural chromosomal or developmental factors that no one could have prevented.',
      'Nothing you ate, lifted, felt, or worried about caused this loss. Grief, relief, numbness, or anger are all valid responses.',
      'Seek urgent care immediately if you soak more than two maxi pads per hour for two hours, feel dizzy or faint, develop a fever, or notice foul-smelling discharge.',
    ],
    bodySw: [
      'Kuharibika kwa mimba ni kupotea kwa ujauzito bila kukusudia kabla ya wiki 24. Hutokea mara nyingi kuliko watu wengi wanavyozungumzia, na karibu kila mara husababishwa na sababu za kimaumbile ambazo hakuna mtu angeweza kuzuia.',
      'Hakuna ulichokula, ulichobeba, au ulichohisi kilichosababisha kupoteza huku. Huzuni, ganzi, au hasira vyote ni hisia halali.',
      'Tafuta huduma ya haraka mara moja ikiwa unalowesha pedi zaidi ya mbili kwa saa kwa saa mbili, unahisi kizunguzungu au kuzirai, una homa, au unatoa uchafu wenye harufu mbaya.',
    ],
    author: 'Amina Hassan, RM',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['Kenya Ministry of Health Reproductive Health Guidelines', 'WHO Safe Care Standards'],
    lastReviewed: '2026-09-18',
    readMinutes: 4,
  },
  {
    id: 'art-ectopic',
    topic: 'loss',
    lifeStage: 'after_loss',
    titleEn: 'Ectopic pregnancy: recognising warning signs early',
    titleSw: 'Mimba nje ya kizazi (ectopic): kutambua dalili za tahadhari mapema',
    summaryEn:
      'What an ectopic pregnancy is, why shoulder-tip pain and one-sided pain matter, and treatment recovery.',
    summarySw:
      'Mimba nje ya kizazi ni nini, kwa nini maumivu ya bega na upande mmoja ni muhimu, na kupona baada ya matibabu.',
    bodyEn: [
      'An ectopic pregnancy occurs when a fertilised egg implants outside the womb, most often in a fallopian tube. It cannot grow into a baby and needs timely medical care to keep you safe.',
      'Warning signs include pain on one side of your lower abdomen, vaginal bleeding or dark watery discharge, dizziness, or pain at the tip of your shoulder. If these appear, go to an emergency unit immediately.',
      'Recovery includes both physical healing after medicine or surgery and emotional space to grieve a real pregnancy loss.',
    ],
    bodySw: [
      'Mimba nje ya kizazi hutokea wakati yai lililorutubishwa linapojishikiza nje ya mfuko wa uzazi, mara nyingi kwenye mrija wa uzazi. Haiwezi kukua na inahitaji matibabu ya haraka ili kukulinda.',
      'Dalili za hatari ni pamoja na maumivu upande mmoja chini ya tumbo, kutokwa damu, kizunguzungu, au maumivu kwenye ncha ya bega. Dalili hizi zikionekana, nenda kituo cha dharura mara moja.',
      'Kupona kunahusisha uponyaji wa mwili baada ya dawa au upasuaji na nafasi ya kihisia ya kuomboleza.',
    ],
    author: 'Dr. Mercy Ochieng',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['KOGS Clinical Practice Notes', 'RCOG Ectopic Pregnancy Patient Guide'],
    lastReviewed: '2026-10-02',
    readMinutes: 4,
  },
  {
    id: 'art-recovery-loss',
    topic: 'loss',
    lifeStage: 'after_loss',
    titleEn: 'Physical and emotional recovery after pregnancy loss or abortion',
    titleSw: 'Kupona kimwili na kihisia baada ya kupoteza mimba au kutoa mimba',
    summaryEn:
      'What normal bleeding looks like, resting safely, infection warning signs, and finding supportive care in Kenya.',
    summarySw:
      'Kutokwa damu kwa kawaida kunakuwaje, kupumzika salama, dalili za maambukizi, na kupata huduma yenye huruma Kenya.',
    bodyEn: [
      'After a miscarriage, stillbirth, or safe post-abortion care, light to moderate bleeding and mild cramping can last one to two weeks. Use clean pads rather than tampons or menstrual cups while bleeding continues.',
      'You are entitled to respectful, confidential post-abortion and post-loss medical care at accredited clinics and public hospitals in Kenya.',
      'Watch closely for fever, chills, severe lower belly pain, or foul-smelling discharge. Any of these requires same-day medical review.',
    ],
    bodySw: [
      'Baada ya kuharibika kwa mimba au huduma salama baada ya kutoa mimba, damu nyepesi hadi wastani na maumivu kidogo yanaweza kudumu wiki moja hadi mbili. Tumia pedi safi badala ya tampons wakati damu inaendelea.',
      'Una haki ya kupata huduma ya heshima na ya siri baada ya kupoteza mimba au kutoa mimba katika kliniki na hospitali zilizoidhinishwa nchini Kenya.',
      'Angalia kwa karibu homa, kutetemeka, maumivu makali chini ya tumbo, au uchafu wenye harufu mbaya. Hizi zinahitaji uchunguzi wa daktari siku hiyo hiyo.',
    ],
    author: 'Beatrice Mutua, RN/RM',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['Kenya MOH Post-Abortion Care Standards', 'WHO Clinical Practice Handbook'],
    lastReviewed: '2026-10-10',
    readMinutes: 5,
  },
  {
    id: 'art-family-planning-loss',
    topic: 'family_planning_loss',
    lifeStage: 'after_loss',
    titleEn: 'Family planning and contraception after pregnancy loss',
    titleSw: 'Uzazi wa mpango na kuzuia mimba baada ya kupoteza mimba',
    summaryEn:
      'Content to come from Kenya MoH and WHO guidance.',
    summarySw:
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
    bodyEn: [
      'Content to come from Kenya MoH and WHO guidance.',
      'This section will cover safe timing for starting contraception after miscarriage, ectopic pregnancy, stillbirth, or post-abortion care, and how to discuss voluntary method choices with a Kenyan clinician.',
    ],
    bodySw: [
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
      'Sehemu hii itajumuisha muda salama wa kuanza uzazi wa mpango baada ya kuharibika kwa mimba au kupoteza mimba, na chaguzi za hiari pamoja na mshauri wa afya nchini Kenya.',
    ],
    author: 'Clinical Content Team (Placeholder)',
    clinicalReviewer: 'Pending Kenya MoH & WHO Alignment Review',
    sources: ['Content to come from Kenya MoH and WHO guidance'],
    lastReviewed: '2026-12-22',
    readMinutes: 3,
  },
  {
    id: 'art-hiv-info',
    topic: 'hiv',
    lifeStage: 'all',
    titleEn: 'HIV information, prevention, and confidential care',
    titleSw: 'Taarifa kuhusu VVU (HIV), kinga, na huduma ya siri',
    summaryEn:
      'Content to come from Kenya MoH and WHO guidance.',
    summarySw:
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
    bodyEn: [
      'Content to come from Kenya MoH and WHO guidance.',
      'This section will outline confidential HIV testing, PrEP and 72-hour PEP access after exposure or sexual assault, antiretroviral care during reproductive years, and protecting privacy in clinics across Kenya.',
    ],
    bodySw: [
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
      'Sehemu hii itaeleza upimaji wa siri wa VVU, dawa za PrEP na PEP ndani ya saa 72, matibabu salama, na kulinda usiri wa mgonjwa nchini Kenya.',
    ],
    author: 'Clinical Content Team (Placeholder)',
    clinicalReviewer: 'Pending Kenya MoH & WHO Alignment Review',
    sources: ['Content to come from Kenya MoH and WHO guidance'],
    lastReviewed: '2026-12-22',
    readMinutes: 3,
  },
  {
    id: 'art-gbv-info',
    topic: 'gbv',
    lifeStage: 'all',
    titleEn: 'Gender-based violence: safety, medical care, and your rights',
    titleSw: 'Ukatili wa kijinsia (GBV): usalama, huduma ya afya, na haki zako',
    summaryEn:
      'Content to come from Kenya MoH and WHO guidance.',
    summarySw:
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
    bodyEn: [
      'Content to come from Kenya MoH and WHO guidance.',
      'This section will provide Kenya-specific survivor guidance on seeking confidential medical care, Gender Violence Recovery Centres, P3 documentation, safe reporting, and legal protection.',
    ],
    bodySw: [
      'Maudhui yatatoka kwa mwongozo wa Wizara ya Afya Kenya (MoH) na WHO.',
      'Sehemu hii itatoa mwongozo wa Kenya kuhusu huduma za siri kwa waathiriwa wa GBV, vituo vya GVRC, fomu ya P3, kuripoti kwa usalama, na ulinzi wa kisheria.',
    ],
    author: 'Clinical & Protection Team (Placeholder)',
    clinicalReviewer: 'Pending Kenya MoH & WHO Alignment Review',
    sources: ['Content to come from Kenya MoH and WHO guidance'],
    lastReviewed: '2026-12-22',
    readMinutes: 3,
  },
  {
    id: 'art-pcos',
    topic: 'menstrual_hormonal',
    lifeStage: 'reproductive',
    titleEn: 'Living with PCOS: irregular cycles, hormones, and practical next steps',
    titleSw: 'Kuishi na PCOS: hedhi isiyo ya kawaida, homoni, na hatua za vitendo',
    summaryEn:
      'Practical facts on polycystic ovary syndrome, diagnosis checks, and everyday management without shame.',
    summarySw:
      'Maelezo ya vitendo kuhusu PCOS, vipimo vya utambuzi, na njia za kudhibiti kila siku bila aibu.',
    bodyEn: [
      'Polycystic ovary syndrome (PCOS) is a common hormonal condition affecting ovulation, cycle regularity, skin, hair growth, and energy. It is not caused by anything you did wrong.',
      'Because many symptoms overlap with stress or thyroid changes, a clinician typically reviews your cycle history, blood tests, and sometimes an ultrasound before confirming PCOS.',
      'Supportive care focuses on your personal goals—whether regulating painful or absent periods, supporting insulin balance, or planning future fertility.',
    ],
    bodySw: [
      'PCOS ni hali ya kawaida ya kihomoni inayoathiri upevushaji wa mayai, mpangilio wa hedhi, ngozi, ukuaji wa nywele, na nguvu. Haisababishwi na kosa lolote ulilofanya.',
      'Kwa sababu dalili nyingi zinafanana na msongo wa mawazo au mabadiliko ya tezi, daktari hukagua historia yako ya hedhi, vipimo vya damu, na wakati mwingine ultrasound.',
      'Huduma bora hulenga malengo yako binafsi—iwe ni kupanga hedhi, kusaidia sukari mwilini, au kupanga uzazi baadaye.',
    ],
    author: 'Dr. Faith Kiprop',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['International PCOS Evidence-Based Guideline', 'KOGS Patient Education Series'],
    lastReviewed: '2026-08-29',
    readMinutes: 5,
  },
  {
    id: 'art-endometriosis',
    topic: 'menstrual_hormonal',
    lifeStage: 'reproductive',
    titleEn: 'Endometriosis: when period pain is more than "just normal cramps"',
    titleSw: 'Endometriosis: wakati maumivu ya hedhi ni zaidi ya "maumivu ya kawaida"',
    summaryEn:
      'Why persistent pelvic pain deserves real medical attention, and how to prepare for a clinic visit.',
    summarySw:
      'Kwa nini maumivu ya mara kwa mara ya nyonga yanastahili uchunguzi wa kweli, na jinsi ya kujiandaa kwa ziara ya kliniki.',
    bodyEn: [
      'Period pain that stops you from working, studying, or sleeping is not something you simply have to endure. Endometriosis happens when tissue similar to the womb lining grows outside the womb, causing inflammation and deep pelvic pain.',
      'Symptoms can include pain before or during periods, pain during sex, bowel or bladder pain during menstruation, and heavy fatigue.',
      'Keeping a 30-day symptom and pain log helps gynaecologists take your pain seriously and reach answers faster.',
    ],
    bodySw: [
      'Maumivu ya hedhi yanayokuzuia kufanya kazi, kusoma, au kulala si jambo unalopaswa kuvumilia tu. Endometriosis hutokea tishu zinazofanana na ukuta wa kizazi zinapokua nje ya kizazi na kusababisha uvimbe na maumivu makali.',
      'Dalili zinaweza kujumuisha maumivu kabla au wakati wa hedhi, maumivu wakati wa tendo la ndoa, maumivu ya haja, na uchovu mwingi.',
      'Kuweka kumbukumbu ya siku 30 ya maumivu husaidia madaktari wa magonjwa ya wanawake kuchukulia maumivu yako kwa uzito.',
    ],
    author: 'Dr. Faith Kiprop',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['ESHRE Endometriosis Guideline', 'Endometriosis Foundation Kenya Resource Notes'],
    lastReviewed: '2026-09-05',
    readMinutes: 4,
  },
  {
    id: 'art-fibroids',
    topic: 'menstrual_hormonal',
    lifeStage: 'reproductive',
    titleEn: 'Uterine fibroids: heavy bleeding, anaemia, and treatment choices',
    titleSw: 'Uvimbe wa kizazi (fibroids): damu nyingi, upungufu wa damu, na chaguzi za matibabu',
    summaryEn:
      'Common signs of fibroids in Kenyan women, checking iron levels, and discussing options with a gynaecologist.',
    summarySw:
      'Dalili za kawaida za fibroids, kupima kiwango cha damu, na kuzungumza chaguzi na daktari.',
    bodyEn: [
      'Fibroids are non-cancerous growths in or around the womb. Many women have small fibroids with no symptoms, while others experience heavy periods, pelvic pressure, or frequent urination.',
      'Ongoing heavy bleeding can quietly drain your iron stores and leave you exhausted or dizzy. Ask a clinician about a full blood count if your periods feel overwhelming.',
      'Options range from medicines that lighten bleeding to womb-sparing procedures. A gynaecologist can walk through what fits your body and fertility wishes.',
    ],
    bodySw: [
      'Fibroids ni uvimbe usio wa saratani ndani au karibu na mfuko wa uzazi. Wanawake wengi wana uvimbe mdogo bila dalili, ilhali wengine hupata damu nyingi za hedhi au uzito chini ya tumbo.',
      'Kutokwa na damu nyingi mara kwa mara kunaweza kupunguza madini ya chuma mwilini na kukufanya uhisi uchovu au kizunguzungu. Uliza kipimo cha damu.',
      'Chaguzi ni kuanzia dawa za kupunguza damu hadi matibabu yanayohifadhi kizazi. Daktari atakushauri kulingana na mahitaji yako.',
    ],
    author: 'Dr. Mercy Ochieng',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['KOGS Fibroid Care Summary', 'WHO Essential Gynaecology Reference'],
    lastReviewed: '2026-08-14',
    readMinutes: 4,
  },
  {
    id: 'art-perimenopause',
    topic: 'menopause',
    lifeStage: 'perimenopause',
    titleEn: 'Perimenopause and menopause: hot flushes, sleep, and mood shifts',
    titleSw: 'Perimenopause na kukoma kwa hedhi: joto ghafla, usingizi, na mabadiliko ya hisia',
    summaryEn:
      'Understanding hormonal transitions in your 40s and 50s and knowing when irregular bleeding needs a check.',
    summarySw:
      'Kuelewa mabadiliko ya homoni katika miaka ya 40 na 50 na kujua wakati damu isiyo ya kawaida inahitaji uchunguzi.',
    bodyEn: [
      'Perimenopause can begin several years before your final period, bringing unpredictable cycles, sudden waves of heat (hot flushes), night sweats, poor sleep, joint aches, and mood changes.',
      'These shifts are real physiological changes—not weakness. Tracking hot flushes and sleep helps you and your clinician decide on supportive options.',
      'Always see a clinician if you have bleeding after 12 full months with no periods, or very heavy flooding.',
    ],
    bodySw: [
      'Perimenopause inaweza kuanza miaka kadhaa kabla ya hedhi kukoma kabisa, ikileta mzunguko usiotabirika, joto la ghafla, jasho la usiku, kukosa usingizi, na mabadiliko ya hisia.',
      'Mabadiliko haya ni ya kweli kimwili—si udhaifu. Kufuatilia dalili husaidia wewe na daktari kuchagua msaada unaofaa.',
      'Muone daktari ikiwa utatokwa na damu baada ya miezi 12 kamili bila hedhi, au damu nyingi sana.',
    ],
    author: 'Grace Wambui, Clinical Officer',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['International Menopause Society Guides', 'Kenya MOH Midlife Health Notes'],
    lastReviewed: '2026-09-22',
    readMinutes: 4,
  },
  {
    id: 'art-postpartum-mood',
    topic: 'postpartum_mental',
    lifeStage: 'postpartum',
    titleEn: 'Postpartum mood, anxiety, and scary thoughts: you are not alone',
    titleSw: 'Hisia baada ya kujifungua, wasiwasi, na mawazo ya kutisha: hauko peke yako',
    summaryEn:
      'Distinguishing short-lived baby blues from postpartum depression or anxiety, and reaching safe support.',
    summarySw:
      'Kutofautisha huzuni ya siku chache baada ya kujifungua na sonona au wasiwasi wa baada ya kujifungua.',
    bodyEn: [
      'After birth or pregnancy loss, hormone drops, exhaustion, and social pressure can trigger deep sadness, panic, irritability, or intrusive thoughts.',
      'If heavy feelings last beyond two weeks, stop you from sleeping even when you can, or leave you feeling hopeless, speaking with a counsellor or doctor can make a life-changing difference.',
      'If you ever have thoughts of harming yourself or a baby, use the Get help now button immediately—compassionate crisis teams are ready to help without judgement.',
    ],
    bodySw: [
      'Baada ya kujifungua au kupoteza mimba, kushuka kwa homoni, uchovu, na shinikizo la kijamii vinaweza kuleta huzuni kubwa, hofu, hasira, au mawazo yanayotisha.',
      'Ikiwa hisia nzito zinadumu zaidi ya wiki mbili au zinakuzuia kulala, kuzungumza na mshauri au daktari kunaweza kusaidia sana.',
      'Ukiwahi kuwa na mawazo ya kujidhuru au kumdhuru mtoto, tumia kitufe cha Pata msaada sasa mara moja—timu za dharura zipo kusaidia bila hukumu.',
    ],
    author: 'Njeri Kamau, Counselling Psychologist',
    clinicalReviewer: 'Dr. Pauline Akinyi, Consultant Psychiatrist',
    sources: ['WHO Perinatal Mental Health Guide', 'Kenya Mental Health Action Plan'],
    lastReviewed: '2026-10-08',
    readMinutes: 4,
  },
  {
    id: 'art-grief',
    topic: 'loss',
    lifeStage: 'after_loss',
    titleEn: 'Grief after loss: navigating anniversaries, family questions, and silence',
    titleSw: 'Huzuni baada ya kupoteza: kukabiliana na kumbukumbu, maswali ya familia, na ukimya',
    summaryEn:
      'Quiet ways to protect your peace, handle well-meaning but painful comments, and honour your loss privately.',
    summarySw:
      'Njia tulivu za kulinda amani yako, kukabiliana na maswali yanayoumiza, na kuheshimu kumbukumbu yako kwa faragha.',
    bodyEn: [
      'Grief does not follow a neat calendar. Some days feel lighter, and then a due date, family gathering, or casual question brings the ache right back.',
      'It is okay to set boundaries: you do not owe anyone an explanation of your body or your timeline. A simple "We are focusing on healing right now" is enough.',
      'Writing a private letter or connecting with peers who have walked a similar road can ease the isolation of silent grief.',
    ],
    bodySw: [
      'Huzuni haifuati kalenda iliyonyooka. Siku zingine zinaonekana nyepesi, kisha tarehe ya kujifungua iliyotarajiwa au swali la ghafla linarudisha maumivu.',
      'Ni sawa kuweka mipaka: huna deni la kumweleza yeyote kuhusu mwili wako. Jibu rahisi kama "Tunazingatia kupona kwa sasa" linatosha.',
      'Kuandika barua ya faragha au kuungana na wenzako waliopitia njia kama yako kunaweza kupunguza upweke.',
    ],
    author: 'Njeri Kamau, Counselling Psychologist',
    clinicalReviewer: 'Dr. Pauline Akinyi, Consultant Psychiatrist',
    sources: ['Trauma-Informed Bereavement Practice Notes', 'Miscarriage & Loss Support Framework'],
    lastReviewed: '2026-10-12',
    readMinutes: 3,
  },
  {
    id: 'art-menstrual-pain',
    topic: 'menstrual_hormonal',
    lifeStage: 'reproductive',
    titleEn: 'Menstrual pain and cycle changes: what is expected and when to get checked',
    titleSw: 'Maumivu ya hedhi na mabadiliko ya mzunguko: kipi ni cha kawaida na lini kuona daktari',
    summaryEn:
      'Practical ways to understand cramping, spotting, and cycle length without guessing.',
    summarySw:
      'Njia za kuelewa maumivu ya tumbo, matone ya damu, na urefu wa mzunguko.',
    bodyEn: [
      'A typical adult menstrual cycle lasts between 21 and 35 days, with bleeding for 2 to 7 days. Mild cramping on the first day or two is common.',
      'Book a routine or prompt check if cycles suddenly change, bleeding lasts more than 8 days, you bleed between periods or after sex, or pain regularly interrupts daily life.',
      'Warm compresses, rest, hydration, and clinician-guided pain relief can help, while tracking patterns brings clarity to your clinic visit.',
    ],
    bodySw: [
      'Mzunguko wa kawaida wa hedhi kwa mtu mzima hudumu kati ya siku 21 na 35, huku damu ikitoka kwa siku 2 hadi 7. Maumivu madogo siku moja au mbili za mwanzo ni kawaida.',
      'Panga kuona daktari ikiwa mzunguko utabadilika ghafla, damu itadumu zaidi ya siku 8, unatoka damu katikati ya mwezi, au maumivu yanakuzuia kuendelea na siku.',
      'Kufuatilia dalili zako kunakusaidia kupata majibu sahihi kliniki.',
    ],
    author: 'Beatrice Mutua, RN/RM',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['FIGO Menstrual Disorders Classification', 'Kenya MOH Adolescent & Adult Health Manual'],
    lastReviewed: '2026-09-01',
    readMinutes: 3,
  },
  {
    id: 'art-fertility-after-loss',
    topic: 'fertility',
    lifeStage: 'after_loss',
    titleEn: 'Fertility after a pregnancy loss: taking your time with zero pressure',
    titleSw: 'Uzazi baada ya kupoteza mimba: kuchukua muda wako bila shinikizo',
    summaryEn:
      'Physical healing timelines, emotional readiness, and questions to ask before trying again.',
    summarySw:
      'Muda wa mwili kupona, utayari wa kihisia, na maswali ya kuuliza kabla ya kujaribu tena.',
    bodyEn: [
      'Ovulation can return within weeks after an early loss, even before your first period arrives. Whether you want to try again soon, wait, or pause altogether, that decision belongs only to you.',
      'Many clinicians suggest waiting until bleeding stops and you have had at least one normal period, or longer after ectopic treatment, molar pregnancy, or late loss, so your body and heart can recover.',
      'A preconception visit can check blood levels, folic acid, blood pressure, and any questions you carry.',
    ],
    bodySw: [
      'Upevushaji wa mayai unaweza kurudi ndani ya wiki chache baada ya kupoteza mimba mapema. Ikiwa unataka kujaribu tena mapema, kusubiri, au kupumzika, uamuzi huo ni wako pekee.',
      'Madaktari wengi hupendekeza kusubiri damu isimame na upate angalau hedhi moja ya kawaida—au muda mrefu zaidi baada ya mimba nje ya kizazi au kupoteza mimba baadaye—ili mwili na moyo vipone.',
      'Ziara ya ushauri inaweza kuangalia kiwango cha damu, folic acid, na maswali yoyote uliyo nayo.',
    ],
    author: 'Amina Hassan, RM',
    clinicalReviewer: 'Dr. Wanjiku Njoroge, MMed (Obs/Gyn)',
    sources: ['WHO Preconception Care Brief', 'KOGS Post-Loss Counselling Guidance'],
    lastReviewed: '2026-09-29',
    readMinutes: 4,
  },
  {
    id: 'art-workplace-rights',
    topic: 'rights',
    lifeStage: 'all',
    titleEn: 'Workplace rights in Kenya: medical leave, maternity protection, and confidentiality',
    titleSw: 'Haki za kazini Kenya: likizo ya matibabu, ulinzi wa uzazi, na usiri',
    summaryEn:
      'Knowing your rights around sick leave, privacy over diagnosis details, and where to find legal aid.',
    summarySw:
      'Kujua haki zako kuhusu likizo ya ugonjwa, usiri wa taarifa za matibabu, na mahali pa kupata msaada wa kisheria.',
    bodyEn: [
      'Under Kenya’s Employment Act, employees are entitled to paid sick leave with a medical certificate from a qualified practitioner, and female employees are protected from dismissal on grounds of pregnancy or maternity-related absence.',
      'Your employer does not have the right to demand sensitive reproductive details; a clinician’s note stating you are medically unfit for work for a set number of days protects your privacy.',
      'If you face discrimination or unfair dismissal after a loss, birth, or health absence, women’s legal aid organisations in Kenya can advise you confidentially.',
    ],
    bodySw: [
      'Chini ya Sheria ya Ajira ya Kenya, wafanyakazi wana haki ya likizo ya ugonjwa yenye malipo kwa cheti cha daktari, na wanawake wanalindwa dhidi ya kufutwa kazi kwa sababu ya ujauzito au hali zinazohusiana na uzazi.',
      'Mwajiri wako hana haki ya kudai maelezo ya ndani ya afya yako ya uzazi; barua ya daktari inayosema unahitaji mapumziko inalinda faragha yako.',
      'Ukikumbana na ubaguzi kazini baada ya kupoteza mimba au kujifungua, mashirika ya msaada wa kisheria ya wanawake yanaweza kukushauri kwa siri.',
    ],
    author: 'Wambui Maina, Advocate (LLB)',
    clinicalReviewer: 'FIDA Kenya Legal Review Panel (Mock Reference)',
    sources: ['Kenya Employment Act (Cap 226)', 'Constitution of Kenya Article 43 & 41'],
    lastReviewed: '2026-10-01',
    readMinutes: 4,
  },
];
