import type { Student, Quiz, Announcement, AttendanceRecord, Message } from '../types';

export const GRADES = ['Level 1', 'Level 2', 'Level 3', 'Advanced'];

export const AVATAR_COLORS = [
  '#F97316', '#EF4444', '#8B5CF6', '#3B82F6', '#10B981',
  '#F59E0B', '#EC4899', '#06B6D4', '#84CC16', '#6366F1',
];

export const sampleStudents: Student[] = [
  { id: 's1', name: 'Arjun Sharma', sanskritName: 'अर्जुनः', age: 8, grade: 'Level 1', parentName: 'Rakesh Sharma', parentPhone: '9876543210', parentEmail: 'rakesh.sharma@email.com', enrolledDate: '2024-06-01', avatarColor: '#F97316' },
  { id: 's2', name: 'Priya Nair', sanskritName: 'प्रिया', age: 9, grade: 'Level 1', parentName: 'Suresh Nair', parentPhone: '9876543211', parentEmail: 'suresh.nair@email.com', enrolledDate: '2024-06-01', avatarColor: '#EC4899' },
  { id: 's3', name: 'Kavya Reddy', sanskritName: 'काव्या', age: 10, grade: 'Level 2', parentName: 'Venkat Reddy', parentPhone: '9876543212', parentEmail: 'venkat.reddy@email.com', enrolledDate: '2024-01-15', avatarColor: '#10B981' },
  { id: 's4', name: 'Rohan Gupta', sanskritName: 'रोहणः', age: 11, grade: 'Level 2', parentName: 'Amit Gupta', parentPhone: '9876543213', parentEmail: 'amit.gupta@email.com', enrolledDate: '2024-01-15', avatarColor: '#3B82F6' },
  { id: 's5', name: 'Ananya Iyer', sanskritName: 'अनन्या', age: 8, grade: 'Level 1', parentName: 'Krishnan Iyer', parentPhone: '9876543214', parentEmail: 'krishnan.iyer@email.com', enrolledDate: '2024-06-01', avatarColor: '#8B5CF6' },
  { id: 's6', name: 'Vivek Mishra', sanskritName: 'विवेकः', age: 12, grade: 'Level 3', parentName: 'Ramesh Mishra', parentPhone: '9876543215', parentEmail: 'ramesh.mishra@email.com', enrolledDate: '2023-06-01', avatarColor: '#F59E0B' },
  { id: 's7', name: 'Meera Pillai', sanskritName: 'मीरा', age: 10, grade: 'Level 2', parentName: 'Gopalan Pillai', parentPhone: '9876543216', parentEmail: 'gopalan.pillai@email.com', enrolledDate: '2024-01-15', avatarColor: '#06B6D4' },
  { id: 's8', name: 'Siddharth Joshi', sanskritName: 'सिद्धार्थः', age: 13, grade: 'Advanced', parentName: 'Prakash Joshi', parentPhone: '9876543217', parentEmail: 'prakash.joshi@email.com', enrolledDate: '2023-01-10', avatarColor: '#6366F1' },
  { id: 's9', name: 'Diya Menon', sanskritName: 'दीया', age: 9, grade: 'Level 1', parentName: 'Arun Menon', parentPhone: '9876543218', parentEmail: 'arun.menon@email.com', enrolledDate: '2024-06-01', avatarColor: '#EF4444' },
  { id: 's10', name: 'Kiran Rao', sanskritName: 'किरणः', age: 11, grade: 'Level 3', parentName: 'Manjunath Rao', parentPhone: '9876543219', parentEmail: 'manjunath.rao@email.com', enrolledDate: '2023-06-01', avatarColor: '#84CC16' },
];

export const sampleQuizzes: Quiz[] = [
  {
    id: 'q1',
    title: 'Family Members (परिवारः)',
    description: 'Learn Sanskrit words for family relations',
    level: 'beginner',
    category: 'Vocabulary',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q1_1', question: 'What is the Sanskrit word for "Mother"?', sanskritText: 'माता', transliteration: 'mātā', options: ['माता', 'पिता', 'भ्राता', 'भगिनी'], correctAnswer: 'माता', explanation: '"माता" (mātā) means mother. Related to English "maternal"!' },
      { id: 'q1_2', question: 'What is the Sanskrit word for "Father"?', sanskritText: 'पिता', transliteration: 'pitā', options: ['माता', 'पिता', 'पुत्रः', 'दुहिता'], correctAnswer: 'पिता', explanation: '"पिता" (pitā) means father. Related to English "paternal"!' },
      { id: 'q1_3', question: 'What does "भ्राता" mean in English?', sanskritText: 'भ्राता', transliteration: 'bhrātā', options: ['Sister', 'Brother', 'Uncle', 'Grandfather'], correctAnswer: 'Brother', explanation: '"भ्राता" (bhrātā) means brother. Related to English "brother" and Latin "frater"!' },
      { id: 'q1_4', question: 'What does "भगिनी" mean in English?', sanskritText: 'भगिनी', transliteration: 'bhaginī', options: ['Mother', 'Daughter', 'Sister', 'Aunt'], correctAnswer: 'Sister', explanation: '"भगिनी" (bhaginī) means sister in Sanskrit.' },
      { id: 'q1_5', question: 'What is the Sanskrit word for "Son"?', sanskritText: 'पुत्रः', transliteration: 'putraḥ', options: ['पुत्रः', 'दुहिता', 'पितामहः', 'मातामहः'], correctAnswer: 'पुत्रः', explanation: '"पुत्रः" (putraḥ) means son. "Putra" is still used in many Indian names!' },
    ],
  },
  {
    id: 'q2',
    title: 'Animals (पशवः)',
    description: 'Learn Sanskrit names for common animals',
    level: 'beginner',
    category: 'Vocabulary',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q2_1', question: 'What is "गजः" in English?', sanskritText: 'गजः', transliteration: 'gajaḥ', options: ['Lion', 'Elephant', 'Horse', 'Monkey'], correctAnswer: 'Elephant', explanation: '"गजः" (gajaḥ) means elephant. Ganesha is called "Gajanana" — elephant-faced!' },
      { id: 'q2_2', question: 'What is the Sanskrit word for "Lion"?', sanskritText: 'सिंहः', transliteration: 'siṃhaḥ', options: ['गजः', 'सिंहः', 'वानरः', 'अश्वः'], correctAnswer: 'सिंहः', explanation: '"सिंहः" (siṃhaḥ) means lion. Singapore means "Simha-pura" — City of Lions!' },
      { id: 'q2_3', question: 'What does "वानरः" mean?', sanskritText: 'वानरः', transliteration: 'vānaraḥ', options: ['Peacock', 'Cow', 'Monkey', 'Tiger'], correctAnswer: 'Monkey', explanation: '"वानरः" (vānaraḥ) means monkey. Hanuman\'s army were vānaras!' },
      { id: 'q2_4', question: 'What is "मयूरः" in English?', sanskritText: 'मयूरः', transliteration: 'mayūraḥ', options: ['Parrot', 'Peacock', 'Eagle', 'Sparrow'], correctAnswer: 'Peacock', explanation: '"मयूरः" (mayūraḥ) means peacock — India\'s national bird!' },
      { id: 'q2_5', question: 'What is the Sanskrit word for "Cow"?', sanskritText: 'गौः', transliteration: 'gauḥ', options: ['गौः', 'अश्वः', 'व्याघ्रः', 'मृगः'], correctAnswer: 'गौः', explanation: '"गौः" (gauḥ) means cow. "Go-seva" means service to cows!' },
      { id: 'q2_6', question: 'What does "अश्वः" mean?', sanskritText: 'अश्वः', transliteration: 'aśvaḥ', options: ['Donkey', 'Bull', 'Horse', 'Deer'], correctAnswer: 'Horse', explanation: '"अश्वः" (aśvaḥ) means horse. "Ashwamedha" was an ancient horse ritual!' },
    ],
  },
  {
    id: 'q3',
    title: 'Numbers (संख्याः)',
    description: 'Count from one to ten in Sanskrit',
    level: 'beginner',
    category: 'Numbers',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q3_1', question: 'What is the Sanskrit word for "One"?', sanskritText: 'एकम्', transliteration: 'ekam', options: ['द्वे', 'एकम्', 'त्रीणि', 'चत्वारि'], correctAnswer: 'एकम्', explanation: '"एकम्" (ekam) means one. "Eka" is a common prefix in Sanskrit!' },
      { id: 'q3_2', question: 'What is "द्वे" in English?', sanskritText: 'द्वे', transliteration: 'dve', options: ['One', 'Two', 'Three', 'Four'], correctAnswer: 'Two', explanation: '"द्वे" (dve) means two. Related to English "duo" and "double"!' },
      { id: 'q3_3', question: 'What is "त्रीणि" in English?', sanskritText: 'त्रीणि', transliteration: 'trīṇi', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 'Three', explanation: '"त्रीणि" (trīṇi) means three. Related to English "tri" and "three"!' },
      { id: 'q3_4', question: 'What is the Sanskrit word for "Five"?', sanskritText: 'पञ्च', transliteration: 'pañca', options: ['त्रीणि', 'चत्वारि', 'पञ्च', 'षट्'], correctAnswer: 'पञ्च', explanation: '"पञ्च" (pañca) means five. This is the root of "punch" — a 5-ingredient drink!' },
      { id: 'q3_5', question: 'What does "सप्त" mean?', sanskritText: 'सप्त', transliteration: 'sapta', options: ['Six', 'Seven', 'Eight', 'Nine'], correctAnswer: 'Seven', explanation: '"सप्त" (sapta) means seven. Related to "September" — 7th month in old Roman calendar!' },
      { id: 'q3_6', question: 'What is "दश" in English?', sanskritText: 'दश', transliteration: 'daśa', options: ['Eight', 'Nine', 'Ten', 'Twenty'], correctAnswer: 'Ten', explanation: '"दश" (daśa) means ten. Related to "decimal" and "decade"!' },
    ],
  },
  {
    id: 'q4',
    title: 'Nature (प्रकृतिः)',
    description: 'Sanskrit words for nature and the cosmos',
    level: 'intermediate',
    category: 'Vocabulary',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q4_1', question: 'What is "सूर्यः" in English?', sanskritText: 'सूर्यः', transliteration: 'sūryaḥ', options: ['Moon', 'Sun', 'Star', 'Sky'], correctAnswer: 'Sun', explanation: '"सूर्यः" (sūryaḥ) means sun. "Solar" comes from the same root!' },
      { id: 'q4_2', question: 'What does "चन्द्रः" mean?', sanskritText: 'चन्द्रः', transliteration: 'candraḥ', options: ['Sun', 'Star', 'Moon', 'Planet'], correctAnswer: 'Moon', explanation: '"चन्द्रः" (candraḥ) means moon. "Chandrayaan" = moon vehicle!' },
      { id: 'q4_3', question: 'What is the Sanskrit word for "Water"?', sanskritText: 'जलम्', transliteration: 'jalam', options: ['जलम्', 'वायुः', 'अग्निः', 'पृथ्वी'], correctAnswer: 'जलम्', explanation: '"जलम्" (jalam) means water. Also called "आपः" in Vedic texts.' },
      { id: 'q4_4', question: 'What is "अग्निः" in English?', sanskritText: 'अग्निः', transliteration: 'agniḥ', options: ['Water', 'Earth', 'Fire', 'Air'], correctAnswer: 'Fire', explanation: '"अग्निः" (agniḥ) means fire. Agni is the fire deity in the Vedas!' },
      { id: 'q4_5', question: 'What does "आकाशः" mean?', sanskritText: 'आकाशः', transliteration: 'ākāśaḥ', options: ['Earth', 'Ocean', 'Mountain', 'Sky'], correctAnswer: 'Sky', explanation: '"आकाशः" (ākāśaḥ) means sky or space. "Akash Ganga" means the Milky Way!' },
    ],
  },
  {
    id: 'q5',
    title: 'Daily Actions (क्रियाः)',
    description: 'Learn common Sanskrit verbs',
    level: 'intermediate',
    category: 'Grammar',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q5_1', question: 'What does "गच्छति" mean?', sanskritText: 'गच्छति', transliteration: 'gacchati', options: ['He/She eats', 'He/She goes', 'He/She reads', 'He/She writes'], correctAnswer: 'He/She goes', explanation: '"गच्छति" (gacchati) means "he/she goes". Root word: गम् (gam).' },
      { id: 'q5_2', question: 'What does "खादति" mean?', sanskritText: 'खादति', transliteration: 'khādati', options: ['Drinks', 'Eats', 'Sleeps', 'Plays'], correctAnswer: 'Eats', explanation: '"खादति" (khādati) means "he/she eats". Root: खाद् (khād).' },
      { id: 'q5_3', question: 'What does "पठति" mean?', sanskritText: 'पठति', transliteration: 'paṭhati', options: ['Writes', 'Speaks', 'Reads/Studies', 'Listens'], correctAnswer: 'Reads/Studies', explanation: '"पठति" (paṭhati) means "he/she reads or studies". Root: पठ् (paṭh).' },
      { id: 'q5_4', question: 'What does "वदति" mean?', sanskritText: 'वदति', transliteration: 'vadati', options: ['Hears', 'Speaks', 'Sees', 'Sings'], correctAnswer: 'Speaks', explanation: '"वदति" (vadati) means "he/she speaks". Root: वद् (vad). "Veda" means knowledge that was spoken!' },
      { id: 'q5_5', question: 'What is the Sanskrit word for "He/She writes"?', sanskritText: 'लिखति', transliteration: 'likhati', options: ['वदति', 'श्रुणोति', 'लिखति', 'पश्यति'], correctAnswer: 'लिखति', explanation: '"लिखति" (likhati) means "he/she writes". Root: लिख् (likh).' },
    ],
  },
  {
    id: 'q6',
    title: 'Colors (वर्णाः)',
    description: 'Learn Sanskrit names for colors',
    level: 'beginner',
    category: 'Vocabulary',
    isBuiltIn: true,
    createdAt: '2024-01-01',
    questions: [
      { id: 'q6_1', question: 'What is "रक्तम्" in English?', sanskritText: 'रक्तम्', transliteration: 'raktam', options: ['Blue', 'Green', 'Red', 'Yellow'], correctAnswer: 'Red', explanation: '"रक्तम्" (raktam) means red. Also means blood in Sanskrit!' },
      { id: 'q6_2', question: 'What is the Sanskrit word for "Blue"?', sanskritText: 'नीलम्', transliteration: 'nīlam', options: ['नीलम्', 'पीतम्', 'श्वेतम्', 'हरितम्'], correctAnswer: 'नीलम्', explanation: '"नीलम्" (nīlam) means blue. "Neelkanth" (blue-throated) is a name for Shiva!' },
      { id: 'q6_3', question: 'What does "पीतम्" mean?', sanskritText: 'पीतम्', transliteration: 'pītam', options: ['White', 'Black', 'Yellow', 'Green'], correctAnswer: 'Yellow', explanation: '"पीतम्" (pītam) means yellow. "Pitambara" (yellow-clothed) is Krishna\'s name!' },
      { id: 'q6_4', question: 'What does "श्वेतम्" mean?', sanskritText: 'श्वेतम्', transliteration: 'śvetam', options: ['White', 'Black', 'Grey', 'Silver'], correctAnswer: 'White', explanation: '"श्वेतम्" (śvetam) means white. "Shwetambara" means white-clad!' },
      { id: 'q6_5', question: 'What is the Sanskrit word for "Green"?', sanskritText: 'हरितम्', transliteration: 'haritam', options: ['नीलम्', 'रक्तम्', 'हरितम्', 'पीतम्'], correctAnswer: 'हरितम्', explanation: '"हरितम्" (haritam) means green. "Harit" is used in Hindi too!' },
    ],
  },
];

export const sampleAnnouncements: Announcement[] = [
  {
    id: 'a1',
    title: 'Welcome to Balakendram 2024–25',
    content: 'Dear parents and students, we warmly welcome you to a new year of Sanskrit learning! Our Balakendram classes will focus on building a strong foundation through stories, songs, and interactive activities. Classes are held every Saturday from 9 AM to 11 AM at the center.',
    author: 'Acharya Ramanujan',
    authorRole: 'teacher',
    date: '2024-06-01',
    type: 'announcement',
    pinned: true,
  },
  {
    id: 'a2',
    title: 'Shloka Recitation Competition – July 15th',
    content: 'We are organizing a Sanskrit Shloka recitation competition on July 15th. Students from all levels are encouraged to participate. Prizes and certificates for all participants! Registration is open until July 1st. Contact the coordinator to register your child.',
    author: 'Coordinator',
    authorRole: 'admin',
    date: '2024-06-15',
    type: 'event',
    pinned: false,
  },
  {
    id: 'a3',
    title: 'Homework: Devanagari Practice',
    content: 'Level 1 students: Please practice writing the vowels (अ आ इ ई उ ऊ) twice in your practice book. Level 2 students: Write 5 simple sentences using vocabulary from last class. Bring completed work next Saturday.',
    author: 'Acharya Ramanujan',
    authorRole: 'teacher',
    date: '2024-06-22',
    type: 'homework',
    pinned: false,
    targetGrade: 'Level 1',
  },
  {
    id: 'a4',
    title: 'Center Closed – National Holiday',
    content: 'Please note that the Balakendram will be closed on the upcoming national holiday. Regular classes will resume the following Saturday. We wish everyone a joyful celebration!',
    author: 'Coordinator',
    authorRole: 'admin',
    date: '2024-06-28',
    type: 'notice',
    pinned: false,
  },
];

export const sampleMessages: Message[] = [
  {
    id: 'm1',
    fromName: 'Rakesh Sharma',
    fromRole: 'parent',
    toName: 'Acharya Ramanujan',
    subject: 'Arjun\'s progress',
    content: 'Namaste Acharyaji, I wanted to check in about Arjun\'s progress. He has been practicing the Devanagari at home every evening. Is there any additional material you would recommend?',
    date: '2024-06-20',
    read: true,
    studentId: 's1',
  },
  {
    id: 'm2',
    fromName: 'Acharya Ramanujan',
    fromRole: 'teacher',
    toName: 'Suresh Nair',
    subject: 'Priya is doing wonderfully!',
    content: 'Namaste Sureshji, I wanted to share that Priya has been making excellent progress. She recited the Gayatri Mantra perfectly this week. Please encourage her to practice the new vocabulary words we learned. She has real talent!',
    date: '2024-06-21',
    read: false,
    studentId: 's2',
  },
  {
    id: 'm3',
    fromName: 'Gopalan Pillai',
    fromRole: 'parent',
    toName: 'Acharya Ramanujan',
    subject: 'Absence next week',
    content: 'Respected Acharyaji, I am writing to inform you that Meera will be absent next Saturday due to a family function. Could you please let us know what topics will be covered so she can prepare in advance?',
    date: '2024-06-23',
    read: false,
    studentId: 's7',
  },
];

export function generateSampleAttendance(students: Student[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const today = new Date();

  for (let week = 1; week <= 5; week++) {
    const date = new Date(today);
    // Go back to past Saturdays
    const dayOfWeek = date.getDay();
    const daysToSaturday = dayOfWeek === 6 ? 0 : dayOfWeek + 1;
    date.setDate(date.getDate() - daysToSaturday - (week - 1) * 7);
    const dateStr = date.toISOString().split('T')[0];

    students.forEach(student => {
      const rand = Math.random();
      const status: AttendanceRecord['status'] = rand > 0.9 ? 'absent' : rand > 0.8 ? 'late' : 'present';
      records.push({
        id: `att_${dateStr}_${student.id}`,
        studentId: student.id,
        date: dateStr,
        status,
      });
    });
  }

  return records;
}
