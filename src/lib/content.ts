export type Service = {
  summary: string;
  intro: string;
  helpsWith: string[];
  approach: string[];
};

export const serviceContent: Record<string, Service> = {
  "speech-therapy": {
    summary: "Helping children understand, express and communicate.",
    intro:
      "Our speech and language therapists work with children who are late to talk, hard to understand, or who find it difficult to express what they need and feel.",
    helpsWith: [
      "Delayed speech and language development",
      "Unclear speech and articulation difficulties",
      "Stammering and fluency",
      "Understanding and following instructions",
      "Communication difficulties linked to autism",
    ],
    approach: [
      "A full speech and language assessment",
      "Play-based sessions that keep children engaged",
      "A personal goal plan reviewed regularly",
      "Home activities so progress continues between sessions",
    ],
  },
  physiotherapy: {
    summary: "Building strength, balance, posture and movement.",
    intro:
      "Our physiotherapists support children whose physical development needs extra help, so they can move, play and take part with more confidence.",
    helpsWith: [
      "Delayed motor milestones such as sitting, crawling and walking",
      "Low muscle tone or muscle weakness",
      "Balance and coordination difficulties",
      "Cerebral palsy and other movement conditions",
      "Posture and gait concerns",
    ],
    approach: [
      "Physical assessment of strength, movement and posture",
      "Exercises built around play and daily activity",
      "Clear guidance for parents on home routines",
      "Regular progress reviews",
    ],
  },
  "occupational-therapy": {
    summary: "Daily skills, sensory processing and independence.",
    intro:
      "Occupational therapy helps children with the everyday skills of childhood: dressing, eating, writing, playing, and coping with sensory input.",
    helpsWith: [
      "Sensory sensitivities or sensory seeking",
      "Fine motor skills such as grip, writing and buttons",
      "Self-care routines like feeding and dressing",
      "Attention and self-regulation",
      "Hand-eye coordination",
    ],
    approach: [
      "Assessment of sensory, motor and daily living skills",
      "Structured sensory and activity-based sessions",
      "Strategies for home and school",
      "Gradual steps toward independence",
    ],
  },
  "behavioral-therapy": {
    summary: "Understanding behavior and teaching new skills.",
    intro:
      "We look at what a behavior is communicating and teach positive alternatives, always at the child's pace and with the family involved.",
    helpsWith: [
      "Difficulty with routines and transitions",
      "Frustration, tantrums and meltdowns",
      "Social interaction and play skills",
      "Attention and following instructions",
      "Building new daily living skills",
    ],
    approach: [
      "Observation and assessment of triggers and needs",
      "A written behavior support plan",
      "Positive, reward-based teaching",
      "Training for parents and caregivers",
    ],
  },
  "special-education": {
    summary: "Early learning support, one step at a time.",
    intro:
      "Individual teaching for children who learn differently, helping them build the foundations for school and everyday life.",
    helpsWith: [
      "School readiness and early learning skills",
      "Learning difficulties and developmental delay",
      "Attention and concentration",
      "Pre-reading, pre-writing and number concepts",
      "Early intervention in the first years",
    ],
    approach: [
      "An individual education plan for each child",
      "Small steps with clear goals",
      "Visual and hands-on teaching methods",
      "Regular updates to parents",
    ],
  },
  "parent-training": {
    summary: "Practical guidance so progress continues at home.",
    intro:
      "Parents are the most important part of a child's progress. We teach simple, practical strategies you can use every day.",
    helpsWith: [
      "Understanding your child's diagnosis and needs",
      "Communication strategies at home",
      "Managing challenging behavior calmly",
      "Setting up helpful daily routines",
      "Knowing what to expect and how to plan ahead",
    ],
    approach: [
      "One-to-one guidance sessions",
      "Demonstrations during therapy",
      "Written home programs",
      "A place to ask questions without hurry",
    ],
  },
};

export type Condition = {
  title: string;
  summary: string;
  intro: string;
  signs: string[];
  howWeHelp: string[];
  whenToSeek: string;
};

export const conditions: Record<string, Condition> = {
  autism: {
    title: "Autism Spectrum Disorder",
    summary: "Understanding autism, early signs, and how therapy helps.",
    intro:
      "Autism is a difference in how a person communicates, interacts and experiences the world. It is called a spectrum because every autistic child is different, with their own strengths and their own needs for support.",
    signs: [
      "Limited eye contact or little response to their name",
      "Delayed speech, or losing words they once had",
      "Difficulty with back-and-forth play and conversation",
      "Repetitive movements or repeated play patterns",
      "A strong need for routine and distress when it changes",
      "Unusual reactions to sounds, textures, lights or tastes",
    ],
    howWeHelp: [
      "Speech and communication therapy",
      "Behavioral and social skills support",
      "Occupational therapy for sensory needs",
      "Parent training so support continues at home",
    ],
    whenToSeek:
      "If you notice several of these signs, or simply feel something is different, do not wait. Early support makes a real difference, and an assessment does not commit you to anything.",
  },
  "speech-delay": {
    title: "Speech & Language Delay",
    summary: "What speech delay is, general milestones, and when to seek help.",
    intro:
      "A speech or language delay means a child is developing speech or understanding more slowly than expected for their age. Some children catch up with a little support, and others need a longer therapy plan.",
    signs: [
      "Not babbling or pointing by around 12 months",
      "Using very few words by around 18 months",
      "Not joining two words together by around 2 years",
      "Speech that is hard for others to understand by around 3 years",
      "Difficulty understanding simple instructions",
      "Frustration when they cannot make their needs known",
    ],
    howWeHelp: [
      "A full speech and language assessment",
      "Play-based therapy sessions",
      "Home activities for parents",
      "Regular reviews of progress",
    ],
    whenToSeek:
      "These ages are a general guide, and every child develops differently. If you are worried, an assessment is the best way to know, and it is better to ask early.",
  },
};

export const team = [
  { name: "Name Surname", role: "Founder & Director", credentials: "Qualification, years of experience" },
  { name: "Name Surname", role: "Speech & Language Therapist", credentials: "Qualification, years of experience" },
  { name: "Name Surname", role: "Physiotherapist", credentials: "Qualification, years of experience" },
  { name: "Name Surname", role: "Occupational Therapist", credentials: "Qualification, years of experience" },
  { name: "Name Surname", role: "Behavior Therapist", credentials: "Qualification, years of experience" },
  { name: "Name Surname", role: "Special Education Teacher", credentials: "Qualification, years of experience" },
];

export const testimonials = [
  {
    quote: "Replace with a real parent testimonial, with their written permission.",
    name: "Parent name",
    detail: "Mother of a child in speech therapy",
  },
  {
    quote: "Replace with a real parent testimonial, with their written permission.",
    name: "Parent name",
    detail: "Father of a child in physiotherapy",
  },
  {
    quote: "Replace with a real parent testimonial, with their written permission.",
    name: "Parent name",
    detail: "Mother of a child with autism",
  },
];