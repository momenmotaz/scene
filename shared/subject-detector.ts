import { SubjectCategory, subjectCategories } from './schema';

// Keywords for each subject in Arabic and English
const subjectKeywords: Record<SubjectCategory, string[]> = {
  mathematics: [
    // Arabic
    'رياضيات', 'حساب', 'جبر', 'هندسة', 'معادلة', 'رقم', 'عدد', 'إحصاء', 'احتمال', 'تفاضل', 'تكامل', 'مثلث', 'دائرة', 'مربع', 'جذر', 'أس', 'كسر', 'نسبة', 'مئوية',
    // English
    'math', 'mathematics', 'algebra', 'geometry', 'calculus', 'statistics', 'probability', 'equation', 'number', 'formula', 'triangle', 'circle', 'square', 'fraction', 'percentage', 'derivative', 'integral', 'sine', 'cosine', 'tangent'
  ],
  physics: [
    // Arabic
    'فيزياء', 'طاقة', 'قوة', 'حركة', 'سرعة', 'تسارع', 'جاذبية', 'كهرباء', 'مغناطيس', 'ضوء', 'صوت', 'حرارة', 'ضغط', 'كتلة', 'وزن', 'كثافة', 'موجة', 'ذرة', 'إلكترون', 'بروتون', 'نيوترون',
    // English
    'physics', 'energy', 'force', 'motion', 'velocity', 'acceleration', 'gravity', 'electricity', 'magnetism', 'light', 'sound', 'heat', 'pressure', 'mass', 'weight', 'density', 'wave', 'atom', 'electron', 'proton', 'neutron', 'quantum'
  ],
  chemistry: [
    // Arabic
    'كيمياء', 'عنصر', 'مركب', 'تفاعل', 'حمض', 'قاعدة', 'ملح', 'أكسجين', 'هيدروجين', 'كربون', 'نيتروجين', 'جدول دوري', 'ذرة', 'جزيء', 'رابطة', 'تأكسد', 'اختزال', 'محلول', 'تركيز', 'PH',
    // English
    'chemistry', 'element', 'compound', 'reaction', 'acid', 'base', 'salt', 'oxygen', 'hydrogen', 'carbon', 'nitrogen', 'periodic table', 'molecule', 'bond', 'oxidation', 'reduction', 'solution', 'concentration', 'ph', 'catalyst'
  ],
  biology: [
    // Arabic
    'أحياء', 'بيولوجيا', 'خلية', 'كائن حي', 'نبات', 'حيوان', 'بكتيريا', 'فيروس', 'جين', 'DNA', 'RNA', 'وراثة', 'تطور', 'بيئة', 'نظام بيئي', 'تمثيل غذائي', 'تنفس', 'هضم', 'دورة دموية', 'جهاز عصبي',
    // English
    'biology', 'cell', 'organism', 'plant', 'animal', 'bacteria', 'virus', 'gene', 'dna', 'rna', 'genetics', 'evolution', 'ecosystem', 'metabolism', 'respiration', 'digestion', 'circulation', 'nervous system', 'photosynthesis'
  ],
  history: [
    // Arabic
    'تاريخ', 'حضارة', 'عصر', 'قديم', 'حديث', 'معاصر', 'حرب', 'معركة', 'ثورة', 'إمبراطورية', 'مملكة', 'خليفة', 'ملك', 'سلطان', 'فرعون', 'رومان', 'إغريق', 'عرب', 'إسلام', 'مسيحية',
    // English
    'history', 'civilization', 'ancient', 'medieval', 'modern', 'contemporary', 'war', 'battle', 'revolution', 'empire', 'kingdom', 'pharaoh', 'roman', 'greek', 'dynasty', 'renaissance', 'industrial revolution', 'world war'
  ],
  geography: [
    // Arabic
    'جغرافيا', 'خريطة', 'قارة', 'دولة', 'مدينة', 'عاصمة', 'جبل', 'نهر', 'بحر', 'محيط', 'صحراء', 'غابة', 'مناخ', 'طقس', 'مطر', 'ثلج', 'رياح', 'زلزال', 'بركان', 'سكان',
    // English
    'geography', 'map', 'continent', 'country', 'city', 'capital', 'mountain', 'river', 'sea', 'ocean', 'desert', 'forest', 'climate', 'weather', 'rain', 'snow', 'wind', 'earthquake', 'volcano', 'population'
  ],
  programming: [
    // Arabic
    'برمجة', 'كود', 'برنامج', 'خوارزمية', 'متغير', 'دالة', 'حلقة', 'شرط', 'كائن', 'فئة', 'مصفوفة', 'قاعدة بيانات', 'موقع', 'تطبيق', 'واجهة', 'API', 'ذكاء اصطناعي', 'تعلم آلة',
    // English
    'programming', 'code', 'program', 'algorithm', 'variable', 'function', 'loop', 'condition', 'object', 'class', 'array', 'database', 'website', 'application', 'interface', 'api', 'artificial intelligence', 'machine learning', 'javascript', 'python', 'java', 'html', 'css'
  ],
  literature: [
    // Arabic
    'أدب', 'شعر', 'قصة', 'رواية', 'مسرحية', 'شاعر', 'كاتب', 'أديب', 'نص', 'بيت شعر', 'قافية', 'بحر شعري', 'نثر', 'خيال', 'واقعية', 'رمزية', 'بلاغة', 'نقد أدبي',
    // English
    'literature', 'poetry', 'poem', 'story', 'novel', 'play', 'drama', 'poet', 'writer', 'author', 'text', 'prose', 'fiction', 'non-fiction', 'metaphor', 'symbolism', 'rhetoric', 'literary criticism'
  ],
  astronomy: [
    // Arabic
    'فلك', 'نجم', 'كوكب', 'شمس', 'قمر', 'مجرة', 'كون', 'فضاء', 'مدار', 'تلسكوب', 'كسوف', 'خسوف', 'مذنب', 'شهاب', 'كويكب', 'ثقب أسود', 'انفجار عظيم',
    // English
    'astronomy', 'star', 'planet', 'sun', 'moon', 'galaxy', 'universe', 'space', 'orbit', 'telescope', 'eclipse', 'comet', 'meteor', 'asteroid', 'black hole', 'big bang', 'constellation', 'nebula'
  ],
  engineering: [
    // Arabic
    'هندسة', 'مهندس', 'تصميم', 'بناء', 'إنشاء', 'معمار', 'ميكانيكا', 'كهرباء', 'مدني', 'كيميائي', 'صناعي', 'طيران', 'حاسوب', 'آلة', 'محرك', 'مواد', 'خرسانة', 'حديد',
    // English
    'engineering', 'engineer', 'design', 'construction', 'architecture', 'mechanical', 'electrical', 'civil', 'chemical', 'industrial', 'aerospace', 'computer', 'machine', 'engine', 'material', 'concrete', 'steel'
  ],
  economics: [
    // Arabic
    'اقتصاد', 'مال', 'عملة', 'تجارة', 'بيع', 'شراء', 'سوق', 'بنك', 'استثمار', 'ربح', 'خسارة', 'سعر', 'تضخم', 'انكماش', 'ناتج محلي', 'صادرات', 'واردات', 'ضريبة',
    // English
    'economics', 'economy', 'money', 'currency', 'trade', 'market', 'bank', 'investment', 'profit', 'loss', 'price', 'inflation', 'recession', 'gdp', 'exports', 'imports', 'tax', 'finance'
  ],
  psychology: [
    // Arabic
    'نفس', 'نفسية', 'سلوك', 'شخصية', 'ذكاء', 'ذاكرة', 'تعلم', 'إدراك', 'شعور', 'عاطفة', 'اكتئاب', 'قلق', 'خوف', 'غضب', 'سعادة', 'حزن', 'دافع', 'حافز', 'لاوعي',
    // English
    'psychology', 'behavior', 'personality', 'intelligence', 'memory', 'learning', 'perception', 'emotion', 'depression', 'anxiety', 'fear', 'anger', 'happiness', 'motivation', 'unconscious', 'cognitive'
  ],
  art: [
    // Arabic
    'فن', 'رسم', 'لوحة', 'نحت', 'تمثال', 'فنان', 'رسام', 'نحات', 'لون', 'شكل', 'خط', 'ظل', 'ضوء', 'منظور', 'تشكيل', 'جمال', 'إبداع', 'معرض', 'متحف',
    // English
    'art', 'painting', 'drawing', 'sculpture', 'statue', 'artist', 'painter', 'sculptor', 'color', 'shape', 'line', 'shadow', 'light', 'perspective', 'creativity', 'beauty', 'gallery', 'museum'
  ],
  music: [
    // Arabic
    'موسيقى', 'أغنية', 'لحن', 'إيقاع', 'نغمة', 'آلة موسيقية', 'عود', 'بيانو', 'كمان', 'طبل', 'مطرب', 'مؤلف', 'أوركسترا', 'كورال', 'سيمفونية', 'أوبرا',
    // English
    'music', 'song', 'melody', 'rhythm', 'note', 'instrument', 'piano', 'violin', 'guitar', 'drum', 'singer', 'composer', 'orchestra', 'symphony', 'opera', 'jazz', 'classical'
  ],
  general: [
    // Arabic
    'عام', 'متنوع', 'مختلف', 'شامل', 'عادي', 'بسيط', 'أساسي', 'مهم', 'مفيد', 'جديد', 'قديم', 'حديث',
    // English
    'general', 'various', 'different', 'comprehensive', 'basic', 'important', 'useful', 'new', 'old', 'modern', 'common'
  ]
};

/**
 * Detects the subject category of a given text content
 * @param content - The text content to analyze
 * @returns The detected subject category
 */
export function detectSubject(content: string): SubjectCategory {
  const normalizedContent = content.toLowerCase();
  const scores: Record<SubjectCategory, number> = {} as Record<SubjectCategory, number>;
  
  // Initialize scores
  for (const category of subjectCategories) {
    scores[category] = 0;
  }
  
  // Score each category based on keyword matches
  for (const [category, keywords] of Object.entries(subjectKeywords)) {
    for (const keyword of keywords) {
      const keywordLower = keyword.toLowerCase();
      
      // Count occurrences of each keyword
      const regex = new RegExp(`\\b${keywordLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = normalizedContent.match(regex);
      
      if (matches) {
        // Give higher weight to longer, more specific keywords
        const weight = Math.max(1, Math.floor(keyword.length / 3));
        scores[category as SubjectCategory] += matches.length * weight;
      }
    }
  }
  
  // Find the category with the highest score
  let maxScore = 0;
  let detectedCategory: SubjectCategory = 'general';
  
  for (const [category, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      detectedCategory = category as SubjectCategory;
    }
  }
  
  // If no clear category is detected (low score), return 'general'
  return maxScore > 0 ? detectedCategory : 'general';
}

/**
 * Gets subject-specific educational prompt additions
 * @param subject - The subject category
 * @returns Additional prompt content for the subject
 */
export function getSubjectEducationalPrompt(subject: SubjectCategory): string {
  const basePrompt = `
SUBJECT-SPECIFIC REQUIREMENTS for ${subject.toUpperCase()}:
- Use themed background colors and styling appropriate for ${subject}
- Include subject-specific educational content and explanations
- Add relevant formulas, concepts, and key information for ${subject}
- Provide interactive elements specific to ${subject} learning
- Include "Did you know?" facts related to ${subject}
`;

  const subjectSpecificPrompts: Record<SubjectCategory, string> = {
    mathematics: `
${basePrompt}
- Include mathematical formulas, equations, and visual representations
- Add interactive calculators or mathematical tools when relevant
- Show step-by-step problem-solving approaches
- Include geometric visualizations and mathematical concepts
- Add mathematical constants, theorems, and famous mathematicians
- Use mathematical notation and symbols correctly
`,
    physics: `
${basePrompt}
- Include physics laws, formulas, and scientific principles
- Add interactive simulations showing physical phenomena
- Show real-world applications of physics concepts
- Include units of measurement and scientific notation
- Add information about famous physicists and discoveries
- Use proper scientific terminology and equations
`,
    chemistry: `
${basePrompt}
- Include chemical formulas, equations, and molecular structures
- Add periodic table information and element properties
- Show chemical reactions and molecular interactions
- Include safety information and laboratory procedures
- Add information about chemical bonds and compounds
- Use proper chemical notation and nomenclature
`,
    biology: `
${basePrompt}
- Include biological classifications and taxonomies
- Add cellular and molecular biology concepts
- Show anatomical structures and biological processes
- Include evolution, genetics, and ecosystem information
- Add information about life cycles and biological systems
- Use proper biological terminology and classifications
`,
    history: `
${basePrompt}
- Include historical timelines and chronological information
- Add cultural and social context for historical events
- Show maps and geographical relevance to historical events
- Include primary sources and historical evidence
- Add information about historical figures and their impact
- Use proper historical terminology and dating systems
`,
    geography: `
${basePrompt}
- Include maps, coordinates, and geographical features
- Add climate and weather pattern information
- Show cultural and political geography concepts
- Include population and demographic information
- Add information about natural resources and environments
- Use proper geographical terminology and map projections
`,
    programming: `
${basePrompt}
- Include code examples and programming concepts
- Add interactive coding demonstrations
- Show algorithmic thinking and problem-solving approaches
- Include programming languages and syntax information
- Add information about software development practices
- Use proper coding syntax and programming terminology
`,
    literature: `
${basePrompt}
- Include literary analysis and interpretation techniques
- Add information about literary genres and styles
- Show historical and cultural context of literary works
- Include quotes and excerpts from famous works
- Add information about literary devices and techniques
- Use proper literary terminology and analysis methods
`,
    astronomy: `
${basePrompt}
- Include astronomical data and celestial observations
- Add interactive star maps and planetary information
- Show cosmic scales and astronomical phenomena
- Include space exploration history and discoveries
- Add information about telescopes and observation techniques
- Use proper astronomical terminology and measurements
`,
    engineering: `
${basePrompt}
- Include engineering principles and design processes
- Add technical drawings and engineering diagrams
- Show problem-solving methodologies and calculations
- Include materials science and structural information
- Add information about engineering ethics and safety
- Use proper engineering terminology and standards
`,
    economics: `
${basePrompt}
- Include economic models and theoretical frameworks
- Add market analysis and financial calculations
- Show economic indicators and statistical data
- Include business and trade concepts
- Add information about economic systems and policies
- Use proper economic terminology and analysis methods
`,
    psychology: `
${basePrompt}
- Include psychological theories and research findings
- Add behavioral analysis and cognitive concepts
- Show mental health and wellness information
- Include psychological assessment and methodology
- Add information about human development and learning
- Use proper psychological terminology and ethical considerations
`,
    art: `
${basePrompt}
- Include art history and artistic movements
- Add color theory and artistic techniques
- Show visual composition and design principles
- Include famous artworks and artist biographies
- Add information about art materials and methods
- Use proper art terminology and aesthetic concepts
`,
    music: `
${basePrompt}
- Include music theory and compositional techniques
- Add information about musical instruments and performance
- Show musical notation and rhythmic patterns
- Include music history and famous composers
- Add information about different musical genres and styles
- Use proper musical terminology and notation systems
`,
    general: `
${basePrompt}
- Include broad educational content appropriate for the topic
- Add interdisciplinary connections and real-world applications
- Show diverse perspectives and comprehensive information
- Include general knowledge and interesting facts
- Add information that encourages further learning
- Use clear, accessible terminology for general audiences
`
  };

  return subjectSpecificPrompts[subject];
}