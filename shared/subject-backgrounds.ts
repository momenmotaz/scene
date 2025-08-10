import type { SubjectCategory } from "./schema";

/**
 * Static educational backgrounds for each subject
 * These are predefined, comprehensive backgrounds that provide rich context for N8N
 */
export const subjectBackgrounds: Record<SubjectCategory, string> = {
  mathematics: `
MATHEMATICS EDUCATIONAL CONTEXT:
Core Areas: Algebra, Geometry, Calculus, Statistics, Number Theory, Discrete Mathematics
Key Concepts: Functions, Equations, Proofs, Theorems, Mathematical Modeling
Visual Elements: Coordinate systems, graphs, geometric shapes, mathematical diagrams
Interactive Features: Formula builders, graphing tools, calculation steps, theorem demonstrations
Real Applications: Engineering calculations, data analysis, scientific modeling, economic forecasting
Famous Mathematicians: Euclid, Newton, Gauss, Euler, Fibonacci, Pythagoras
Mathematical Notation: Greek letters, operators, set theory symbols, calculus notation
Problem-Solving: Step-by-step solutions, multiple approaches, verification methods
Units & Measurements: Metric system, angular measurements, statistical units
Educational Goals: Logical thinking, pattern recognition, analytical skills, mathematical literacy
  `,

  physics: `
PHYSICS EDUCATIONAL CONTEXT:
Core Areas: Mechanics, Thermodynamics, Electromagnetism, Optics, Quantum Physics, Relativity
Key Concepts: Forces, Energy, Motion, Waves, Fields, Particles, Conservation Laws
Visual Elements: Force diagrams, wave patterns, field lines, particle interactions, experimental setups
Interactive Features: Physics simulations, parameter controls, measurement tools, real-time calculations
Real Applications: Engineering design, medical technology, space exploration, renewable energy
Famous Physicists: Newton, Einstein, Tesla, Feynman, Curie, Hawking
Scientific Units: SI units, dimensional analysis, measurement precision, experimental errors
Experimental Methods: Hypothesis testing, data collection, graph analysis, scientific method
Mathematical Tools: Vector analysis, differential equations, statistical mechanics, quantum mathematics
Educational Goals: Scientific reasoning, experimental design, quantitative analysis, natural phenomena understanding
  `,

  chemistry: `
CHEMISTRY EDUCATIONAL CONTEXT:
Core Areas: Organic Chemistry, Inorganic Chemistry, Physical Chemistry, Biochemistry, Analytical Chemistry
Key Concepts: Atoms, Molecules, Chemical Bonds, Reactions, Periodic Table, Chemical Equilibrium
Visual Elements: Molecular structures, reaction mechanisms, periodic table, laboratory equipment, crystal structures
Interactive Features: Molecular builders, reaction simulations, periodic table explorer, chemical calculators
Real Applications: Medicine, materials science, environmental science, food chemistry, industrial processes
Famous Chemists: Mendeleev, Curie, Pauling, Lavoisier, Avogadro, Nobel
Chemical Notation: Chemical formulas, reaction equations, electron configurations, IUPAC nomenclature
Laboratory Practices: Safety procedures, experimental techniques, measurement methods, data analysis
Chemical Properties: Bonding types, molecular geometry, reaction kinetics, thermodynamics
Educational Goals: Molecular understanding, chemical reasoning, laboratory skills, environmental awareness
  `,

  biology: `
BIOLOGY EDUCATIONAL CONTEXT:
Core Areas: Cell Biology, Genetics, Evolution, Ecology, Anatomy, Physiology, Microbiology
Key Concepts: DNA, Proteins, Cellular Processes, Natural Selection, Biodiversity, Homeostasis
Visual Elements: Anatomical diagrams, cellular structures, evolutionary trees, ecosystem maps, molecular models
Interactive Features: Virtual dissection, cellular animations, genetic simulations, ecosystem modeling
Real Applications: Medicine, biotechnology, conservation, agriculture, forensics, pharmaceutical development
Famous Biologists: Darwin, Watson & Crick, Mendel, Pasteur, McClintock, Goodall
Biological Classification: Kingdom, Phylum, Class, Order, Family, Genus, Species taxonomy
Life Processes: Metabolism, reproduction, growth, response to environment, cellular organization
Scientific Methods: Observation, hypothesis, experimentation, peer review, data interpretation
Educational Goals: Life science literacy, environmental stewardship, health awareness, scientific inquiry
  `,

  history: `
HISTORY EDUCATIONAL CONTEXT:
Core Areas: Ancient History, Medieval History, Modern History, World Wars, Cultural History, Political History
Key Concepts: Civilizations, Empires, Revolutions, Cultural Exchange, Historical Timeline, Cause and Effect
Visual Elements: Historical maps, timelines, artifacts, architectural styles, historical documents, battle formations
Interactive Features: Timeline navigation, map exploration, historical comparisons, primary source analysis
Real Applications: Political understanding, cultural awareness, current events context, decision-making lessons
Famous Historians: Herodotus, Thucydides, Ibn Khaldun, Gibbon, Durant, Toynbee
Historical Methods: Primary sources, archaeological evidence, historiography, chronological analysis
Cultural Context: Art, literature, religion, social structures, economic systems, technological development
Geographic Influence: Trade routes, natural barriers, climate impact, resource distribution
Educational Goals: Historical thinking, cultural understanding, critical analysis, civic responsibility
  `,

  geography: `
GEOGRAPHY EDUCATIONAL CONTEXT:
Core Areas: Physical Geography, Human Geography, Cartography, Climatology, Geology, Environmental Geography
Key Concepts: Landforms, Climate, Population, Urbanization, Natural Resources, Geographic Information Systems
Visual Elements: Maps, satellite imagery, topographic features, climate charts, population density, geographic scales
Interactive Features: Interactive maps, climate simulations, demographic analysis, GIS tools
Real Applications: Urban planning, environmental management, disaster preparedness, travel and tourism
Famous Geographers: Ptolemy, Ibn Battuta, Humboldt, Davis, Christaller, Harvey
Geographic Tools: Maps, GPS, GIS, remote sensing, field studies, statistical analysis
Environmental Systems: Water cycle, weather patterns, ecosystem interactions, geological processes
Spatial Analysis: Location, distance, direction, spatial patterns, geographic relationships
Educational Goals: Spatial thinking, environmental awareness, global understanding, geographic literacy
  `,

  programming: `
PROGRAMMING EDUCATIONAL CONTEXT:
Core Areas: Algorithms, Data Structures, Software Engineering, Web Development, Database Systems, Computer Science Theory
Key Concepts: Variables, Functions, Loops, Conditionals, Object-Oriented Programming, Software Design Patterns
Visual Elements: Code diagrams, flowcharts, system architectures, database schemas, user interfaces, algorithm visualizations
Interactive Features: Code editors, debugging tools, performance analyzers, interactive tutorials
Real Applications: Web applications, mobile apps, artificial intelligence, game development, automation
Famous Programmers: Turing, Lovelace, Knuth, Torvalds, Jobs, Gates, Berners-Lee
Programming Languages: Python, JavaScript, Java, C++, SQL, HTML/CSS, various frameworks
Development Practices: Version control, testing, documentation, code review, agile methodology
Problem-Solving: Computational thinking, algorithm design, debugging strategies, optimization
Educational Goals: Logical thinking, problem-solving skills, digital literacy, creative expression
  `,

  literature: `
LITERATURE EDUCATIONAL CONTEXT:
Core Areas: Poetry, Fiction, Drama, Non-fiction, Literary Criticism, World Literature, Comparative Literature
Key Concepts: Literary Devices, Themes, Genres, Literary Movements, Narrative Structure, Character Development
Visual Elements: Text analysis, literary timelines, author portraits, manuscript examples, theatrical performances
Interactive Features: Text annotation tools, theme explorers, character relationship maps, literary analysis
Real Applications: Communication skills, cultural understanding, creative writing, critical thinking, media literacy
Famous Authors: Shakespeare, Dickens, Austen, Hemingway, Woolf, García Márquez, Toni Morrison
Literary Techniques: Metaphor, symbolism, irony, foreshadowing, point of view, literary criticism methods
Cultural Context: Historical periods, social movements, philosophical influences, linguistic evolution
Critical Analysis: Close reading, textual interpretation, comparative analysis, literary theory
Educational Goals: Reading comprehension, analytical thinking, cultural awareness, communication skills
  `,

  astronomy: `
ASTRONOMY EDUCATIONAL CONTEXT:
Core Areas: Solar System, Stellar Astronomy, Cosmology, Planetary Science, Space Exploration, Astrophysics
Key Concepts: Planets, Stars, Galaxies, Black Holes, Big Bang Theory, Electromagnetic Spectrum, Space-Time
Visual Elements: Star charts, planetary diagrams, telescope images, space missions, cosmic scales, celestial mechanics
Interactive Features: Planetarium simulations, telescope controls, orbital mechanics, scale comparisons
Real Applications: Satellite technology, GPS systems, space exploration, climate monitoring, navigation
Famous Astronomers: Copernicus, Galileo, Kepler, Hubble, Sagan, Hawking, Tyson
Astronomical Tools: Telescopes, spectroscopy, space probes, observatories, computer simulations
Measurement Scales: Light-years, astronomical units, cosmic distances, time scales, luminosity
Space Phenomena: Supernovas, quasars, nebulae, solar activity, planetary motion, cosmic evolution
Educational Goals: Scientific wonder, scale appreciation, observational skills, cosmic perspective
  `,

  engineering: `
ENGINEERING EDUCATIONAL CONTEXT:
Core Areas: Mechanical, Electrical, Civil, Chemical, Computer, Aerospace, Biomedical Engineering
Key Concepts: Design Process, Material Properties, System Analysis, Safety Factors, Optimization, Sustainability
Visual Elements: Technical drawings, 3D models, circuit diagrams, structural analyses, prototypes, engineering systems
Interactive Features: Design tools, simulation software, calculation aids, virtual laboratories
Real Applications: Infrastructure, technology development, manufacturing, transportation, energy systems
Famous Engineers: Brunel, Tesla, Wright Brothers, Edison, Wozniak, Dyson
Engineering Methods: Problem identification, research, design, testing, implementation, evaluation
Technical Skills: CAD software, mathematical modeling, project management, quality control
Design Principles: Functionality, reliability, efficiency, cost-effectiveness, environmental impact
Educational Goals: Problem-solving, creative design, technical communication, ethical responsibility
  `,

  economics: `
ECONOMICS EDUCATIONAL CONTEXT:
Core Areas: Microeconomics, Macroeconomics, International Economics, Development Economics, Behavioral Economics
Key Concepts: Supply and Demand, Market Structures, Economic Growth, Inflation, Trade, Economic Policy
Visual Elements: Economic graphs, market charts, statistical data, economic models, financial instruments
Interactive Features: Economic calculators, market simulations, data visualization tools, policy analysis
Real Applications: Business decisions, government policy, personal finance, investment strategies, global trade
Famous Economists: Smith, Marx, Keynes, Friedman, Samuelson, Krugman
Economic Tools: Mathematical models, statistical analysis, game theory, econometrics
Market Analysis: Price mechanisms, competition, regulation, market failures, economic efficiency
Global Perspective: International trade, exchange rates, economic development, globalization
Educational Goals: Economic literacy, critical thinking, data analysis, decision-making skills
  `,

  psychology: `
PSYCHOLOGY EDUCATIONAL CONTEXT:
Core Areas: Cognitive Psychology, Social Psychology, Developmental Psychology, Clinical Psychology, Behavioral Psychology
Key Concepts: Behavior, Cognition, Emotion, Learning, Memory, Personality, Mental Health, Psychological Disorders
Visual Elements: Brain diagrams, behavioral studies, psychological tests, therapeutic techniques, research methodologies
Interactive Features: Psychology experiments, assessment tools, case study analysis, therapeutic simulations
Real Applications: Mental health treatment, education, human resources, marketing, criminal justice
Famous Psychologists: Freud, Jung, Skinner, Piaget, Maslow, Bandura, Kahneman
Research Methods: Experimental design, statistical analysis, case studies, surveys, observational studies
Theoretical Frameworks: Behaviorism, cognitive theory, humanistic psychology, psychoanalysis
Clinical Practice: Diagnosis, treatment methods, ethical considerations, therapeutic relationships
Educational Goals: Human behavior understanding, empathy development, critical thinking, scientific methodology
  `,

  art: `
ART EDUCATIONAL CONTEXT:
Core Areas: Painting, Sculpture, Drawing, Digital Art, Art History, Art Criticism, Contemporary Art
Key Concepts: Color Theory, Composition, Artistic Techniques, Art Movements, Cultural Expression, Aesthetic Theory
Visual Elements: Artworks, color palettes, artistic techniques, museum collections, cultural artifacts
Interactive Features: Virtual galleries, color mixing tools, drawing applications, art analysis tools
Real Applications: Visual communication, cultural preservation, therapy, education, commercial design
Famous Artists: Leonardo da Vinci, Picasso, Van Gogh, Monet, Warhol, Kahlo, Basquiat
Art Techniques: Oil painting, watercolor, sculpture materials, printmaking, digital media
Art History: Renaissance, Impressionism, Modern Art, Contemporary movements, cultural contexts
Creative Process: Inspiration, ideation, experimentation, critique, refinement, presentation
Educational Goals: Creative expression, visual literacy, cultural appreciation, aesthetic development
  `,

  music: `
MUSIC EDUCATIONAL CONTEXT:
Core Areas: Music Theory, Composition, Performance, Music History, Ethnomusicology, Music Technology
Key Concepts: Melody, Harmony, Rhythm, Musical Forms, Instruments, Genres, Cultural Traditions
Visual Elements: Musical notation, instrument diagrams, waveforms, concert performances, cultural music traditions
Interactive Features: Virtual instruments, composition tools, music analysis, rhythm games
Real Applications: Entertainment, therapy, education, cultural expression, technological innovation
Famous Musicians: Bach, Mozart, Beethoven, Armstrong, Ellington, Beatles, various world musicians
Music Theory: Scales, chords, key signatures, time signatures, musical analysis
Cultural Diversity: World music traditions, folk music, classical traditions, contemporary genres
Technology Integration: Digital audio, music production, synthesizers, computer music
Educational Goals: Musical literacy, cultural awareness, creative expression, auditory development
  `,

  general: `
GENERAL EDUCATIONAL CONTEXT:
Core Areas: Interdisciplinary Studies, Critical Thinking, Research Methods, Communication, Problem-Solving
Key Concepts: Knowledge Integration, Analytical Skills, Information Literacy, Ethical Reasoning, Global Awareness
Visual Elements: Concept maps, infographics, research presentations, collaborative tools, knowledge networks
Interactive Features: Research databases, collaboration platforms, analysis tools, presentation software
Real Applications: Lifelong learning, career development, civic participation, personal growth
Educational Philosophy: Holistic development, inquiry-based learning, collaborative knowledge building
Research Skills: Information gathering, source evaluation, synthesis, citation, presentation
Critical Thinking: Logic, argumentation, evidence evaluation, bias recognition, decision-making
Global Perspective: Cultural diversity, international awareness, sustainability, social responsibility
Educational Goals: Comprehensive understanding, adaptability, communication skills, ethical development
  `
};

/**
 * Gets the static educational background for a subject
 * @param subject - The subject category
 * @returns The static educational background text
 */
export function getSubjectBackground(subject: SubjectCategory): string {
  return subjectBackgrounds[subject];
}