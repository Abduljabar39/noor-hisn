import type { Dua } from '../types/dua';

/**
 * Batch 2: 10 Authentic Duas
 * Categories:
 *   3. waking-sleeping (3 Duas)
 *   4. masjid-namaz (4 Duas)
 *   5. protection-peace (3 Duas)
 */
export const DUAS_PART_2: Dua[] = [
  // =========================================================================
  // CATEGORY 3: WAKING UP & SLEEPING
  // =========================================================================
  {
    id: 'ws-1',
    categoryId: 'waking-sleeping',
    titleEn: 'Upon Waking Up from Sleep',
    titleUr: 'نیند سے بیدار ہونے کی دعا',
    titleGu: 'નીંદ સે જાગને કી દુઆ',
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    urdu: 'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت (نیند) دینے کے بعد زندہ کیا، اور اسی کی طرف لوٹ کر جانا ہے۔',
    gujaratiScript:
      'તમામ તારીફેં અલ્લાહ કે લિયે હૈં જિસને હમકો મૌત (નીંદ) દેને કે બાદ ઝિંદા કિયા, ઔર ઉસી કી તરફ લૌટ કર જાના હૈ.',
    reference: 'Sahih al-Bukhari 6312, 6324 · Hisnul Muslim #1',
    repeatCount: 1,
  },
  {
    id: 'ws-2',
    categoryId: 'waking-sleeping',
    titleEn: 'Before Going to Sleep',
    titleUr: 'سونے سے پہلے کی دعا',
    titleGu: 'સોને સે પહલે કી દુઆ',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    urdu: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا ہوں (سوتا ہوں) اور زندہ ہوتا ہوں۔',
    gujaratiScript:
      'અય અલ્લાહ! તેરે હી નામ કે સાથ મૈં મરતા હૂં (સોતા હૂં) ઔર ઝિંદા હોતા હૂં.',
    reference: 'Sahih al-Bukhari 6324 · Hisnul Muslim #108',
    repeatCount: 1,
  },
  {
    id: 'ws-3',
    categoryId: 'waking-sleeping',
    titleEn: 'Tasbih Fatimah Before Sleeping',
    titleUr: 'سوتے وقت تسبیحِ فاطمی',
    titleGu: 'સોતે વક્ત તસ્બીહે ફાતિમી',
    arabic: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ',
    urdu: 'اللہ پاک ہے (33 مرتبہ)، تمام تعریفیں اللہ کے لیے ہیں (33 مرتبہ)، اور اللہ سب سے بڑا ہے (34 مرتبہ)۔',
    gujaratiScript:
      'અલ્લાહ પાક હૈ (૩૩ મર્તબા), તમામ તારીફેં અલ્લાહ કે લિયે હૈં (૩૩ મર્તબા), ઔર અલ્લાહ સબસે બડા હૈ (૩૪ મર્તબા).',
    reference: 'Sahih al-Bukhari 6318 · Sahih Muslim 2727 · Hisnul Muslim #109',
    virtue:
      'Recite SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times upon lying down to sleep; the Prophet ﷺ taught Fatimah and Ali (R.A.) that this is better than a servant.',
    repeatCount: 33,
  },

  // =========================================================================
  // CATEGORY 4: MASJID & NAMAZ
  // =========================================================================
  {
    id: 'mn-1',
    categoryId: 'masjid-namaz',
    titleEn: 'Upon Entering the Masjid',
    titleUr: 'مسجد میں داخل ہونے کی دعا',
    titleGu: 'મસ્જિદ મેં દાખિલ હોને કી દુઆ',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    urdu: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    gujaratiScript:
      'અય અલ્લાહ! મેરે લિયે અપની રહમત કે દરવાઝે ખોલ દે.',
    reference: 'Sahih Muslim 713 · Hisnul Muslim #20',
    virtue:
      'Step into the Masjid with the right foot, recite Bismillah and send blessings upon the Prophet ﷺ, then recite this supplication.',
    repeatCount: 1,
  },
  {
    id: 'mn-2',
    categoryId: 'masjid-namaz',
    titleEn: 'Upon Leaving the Masjid',
    titleUr: 'مسجد سے باہر نکلنے کی دعا',
    titleGu: 'મસ્જિદ સે બાહર નિકલને કી દુઆ',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    urdu: 'اے اللہ! بے شک میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔',
    gujaratiScript:
      'અય અલ્લાહ! બેશક મૈં તુઝસે તેરે ફઝલ કા સવાલ કરતા હૂં.',
    reference: 'Sahih Muslim 713 · Hisnul Muslim #21',
    virtue:
      'Step out of the Masjid with the left foot and recite this supplication.',
    repeatCount: 1,
  },
  {
    id: 'mn-3',
    categoryId: 'masjid-namaz',
    titleEn: 'Between the Two Prostrations (Sajdah)',
    titleUr: 'دو سجدوں کے درمیان کی دعا',
    titleGu: 'દો સજદોં કે દરમિયાન કી દુઆ',
    arabic: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
    urdu: 'اے میرے رب! مجھے بخش دے، اے میرے رب! مجھے بخش دے۔',
    gujaratiScript:
      'અય મેરે રબ! મુઝે માફ ફરમા દે, અય મેરે રબ! મુઝે માફ ફરમા દે.',
    reference: 'Sunan Abi Dawud 850 · Sunan Ibn Majah 897 (Sahih) · Hisnul Muslim #44',
    repeatCount: 1,
  },
  {
    id: 'mn-4',
    categoryId: 'masjid-namaz',
    titleEn: 'Aid in Remembrance, Gratitude & Good Worship',
    titleUr: 'ذکر، شکر اور حسنِ عبادت میں مدد کی دعا',
    titleGu: 'ઝિક્ર, શુક્ર ઔર અચ્છી ઇબાદત મેં મદદ કી દુઆ',
    arabic:
      'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    urdu: 'اے اللہ! اپنے ذکر، اپنے شکر اور اپنی بہترین عبادت پر میری مدد فرما۔',
    gujaratiScript:
      'અય અલ્લાહ! અપને ઝિક્ર, અપને શુક્ર ઔર અપની બહતરીન ઇબાદત પર મેરી મદદ ફરમા.',
    reference: 'Sunan Abi Dawud 1522 · Sunan an-Nasa’i 1303 (Sahih) · Hisnul Muslim #73',
    virtue:
      'The Prophet ﷺ advised Mu’adh ibn Jabal (R.A.) never to leave this supplication after every obligatory prayer.',
    repeatCount: 1,
  },

  // =========================================================================
  // CATEGORY 5: PROTECTION, ANXIETY & PEACE
  // =========================================================================
  {
    id: 'pp-1',
    categoryId: 'protection-peace',
    titleEn: 'Seeking Refuge from Anxiety, Grief & Debt',
    titleUr: 'فکر، غم، سستی اور قرض کے بوجھ سے پناہ کی دعا',
    titleGu: 'ફિક્ર, ગમ, સુસ્તી ઔર કર્ઝ સે પનાહ કી દુઆ',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    urdu: 'اے اللہ! میں تیری پناہ مانگتا ہوں فکر اور غم سے، عاجزی اور سستی سے، بخل اور بزدلی سے، قرض کے بوجھ اور لوگوں کے غلبے سے۔',
    gujaratiScript:
      'અય અલ્લાહ! મૈં તેરી પનાહ માંગતા હૂં ફિક્ર ઔર ગમ સે, આજિઝી ઔર સુસ્તી સે, બુખ્લ (કંજૂસી) ઔર બુઝદિલી સે, કર્ઝ કે બોઝ ઔર લોગોં કે ગલબે સે.',
    reference: 'Sahih al-Bukhari 6369 · Hisnul Muslim #121',
    repeatCount: 1,
  },
  {
    id: 'pp-2',
    categoryId: 'protection-peace',
    titleEn: 'Pleading for Allah’s Mercy & Ease in All Affairs',
    titleUr: 'تمام معاملات کی درستی اور رحمت کی فریاد',
    titleGu: 'તમામ કામોં કી દુરુસ્તી ઔર રહમત કી ફરિયાદ',
    arabic:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ',
    urdu: 'اے ہمیشہ زندہ اور سب کو تھامنے والے! میں تیری رحمت کے وسیلے سے فریاد کرتا ہوں، میرے تمام معاملات درست فرما دے اور مجھے پلک جھپکنے کے برابر بھی میرے نفس کے حوالے نہ فرما۔',
    gujaratiScript:
      'અય હમેશા ઝિંદા ઔર સબકો થામને વાલે! મૈં તેરી રહમત કે વસીલે સે ફરિયાદ કરતા હૂં, મેરે તમામ કામ દુરુસ્ત ફરમા દે ઔર મુઝે પલક ઝપકને કે બરાબર ભી મેરે નફ્સ કે હવાલે ન ફરમા.',
    reference: 'Sunan al-Kubra an-Nasa’i 10405 · Al-Hakim 1/545 (Hasan) · Hisnul Muslim #91',
    repeatCount: 1,
  },
  {
    id: 'pp-3',
    categoryId: 'protection-peace',
    titleEn: 'Refuge in Allah’s Perfect Words from All Harm',
    titleUr: 'ہر مخلوق کے شر سے حفاظت کی دعا',
    titleGu: 'હર મખ્લૂક કે શર સે હિફાઝત કી દુઆ',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    urdu: 'میں اللہ کے کامل کلمات کی پناہ مانگتا ہوں ہر اس چیز کے شر سے جو اس نے پیدا کی ہے۔',
    gujaratiScript:
      'મૈં અલ્લાહ કે કામિલ કલિમાત કી પનાહ માંગતા હૂં હર ઉસ ચીઝ કે શર સે જો ઉસને પૈદા કી હૈ.',
    reference: 'Sahih Muslim 2708 · Hisnul Muslim #95',
    virtue:
      'Whoever says this three times in the evening or upon halting at any place will not be harmed by anything until departing.',
    repeatCount: 3,
  },
];
