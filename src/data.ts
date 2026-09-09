export type CapabilityId = 'foundation' | 'trustworthy' | 'security' | 'multimodal' | 'human-ai' | 'systems'

export type Person = {
  name: string
  image: string
  role: string
  focus: string
  profile: string
  capabilities?: CapabilityId[]
}

export type Capability = {
  id: CapabilityId
  shortTitle: string
  title: string
  summary: string
}

export const people: Person[] = [
  {
    name: 'Sarah Erfani',
    image: 'people/sarah-erfani.jpg',
    role: 'Professor',
    focus: 'AI safety and reliability, trustworthy machine learning, cyber security, and large-scale data mining.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/639922-sarah-monazam-erfani',
    capabilities: ['foundation', 'trustworthy', 'security', 'systems'],
  },
  {
    name: 'Christopher Leckie',
    image: 'people/christopher-leckie.jpg',
    role: 'Professor',
    focus: 'Machine learning, anomaly detection, adversarial learning, security analytics, and cyber security.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/6335-christopher-leckie',
    capabilities: ['trustworthy', 'security'],
  },
  {
    name: 'Benjamin Rubinstein',
    image: 'people/benjamin-rubinstein.jpg',
    role: 'Professor',
    focus: 'AI safety, adversarial machine learning, differential privacy, robustness, and secure data use.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/20074-ben-rubinstein',
    capabilities: ['trustworthy', 'security'],
  },
  {
    name: 'Feng Liu',
    image: 'people/feng-liu.jpg',
    role: 'ARC DECRA Research Fellow',
    focus: 'Trustworthy machine learning, hypothesis testing, distribution shift, and adversarial or out-of-distribution detection.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/958479-feng-liu',
    capabilities: ['trustworthy'],
  },
  {
    name: 'Naveed Akhtar',
    image: 'people/naveed-akhtar.jpg',
    role: 'Senior Research Fellow, DECRA',
    focus: 'Computer vision, adversarial learning, explainable AI, vision-language models, and deep visual modelling.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/1050019-naveed-akhtar',
    capabilities: ['trustworthy', 'security', 'multimodal'],
  },
  {
    name: 'Toby Murray',
    image: 'people/toby-murray.jpg',
    role: 'Professor',
    focus: 'Computer security, formal verification, secure software, programming languages, and verified systems.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/780796-toby-murray',
    capabilities: ['security', 'systems'],
  },
  {
    name: 'Renata Borovica-Gajic',
    image: 'people/renata-borovica-gajic.jpg',
    role: 'Associate Professor, Data Analytics',
    focus: 'Database systems, machine learning, scientific data management, query optimisation, and data-driven systems.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/794609-renata-borovica-gajic',
    capabilities: ['systems'],
  },
  {
    name: 'Lars Kulik',
    image: 'people/lars-kulik.jpg',
    role: 'Professor',
    focus: 'Data privacy, spatial data systems, pervasive computing, uncertainty, and robust location-aware services.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/97563-lars-kulik',
    capabilities: ['security', 'systems'],
  },
  {
    name: 'Atif Ahmad',
    image: 'people/atif-ahmad.jpg',
    role: 'Professor',
    focus: 'Cybersecurity management, incident response, information security, organisational risk, and critical infrastructure.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/1601-atif-ahmad',
    capabilities: ['security'],
  },
  {
    name: 'Tom Drummond',
    image: 'people/tom-drummond.jpg',
    role: 'Melbourne Connect Chair of Digital Innovation for Society',
    focus: 'Computer vision, machine learning, robotics, augmented reality, and real-time intelligent systems.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/198786-tom-drummond',
    capabilities: ['multimodal', 'human-ai'],
  },
  {
    name: 'Eduard Hovy',
    image: 'people/eduard-hovy.jpg',
    role: 'Executive Director, Melbourne Connect',
    focus: 'Natural language processing, knowledge representation, machine learning, and human language technology.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/887453-eduard-hovy',
    capabilities: ['foundation', 'multimodal'],
  },
  {
    name: 'Wafa Johal',
    image: 'people/wafa-johal.jpg',
    role: 'Associate Professor, Digital Innovation',
    focus: 'Human–robot interaction, human-centred AI, multimodal interaction, and safe human–agent collaboration.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/892823-wafa-johal',
    capabilities: ['multimodal', 'human-ai'],
  },
  {
    name: 'Nicole Gillespie',
    image: 'people/nicole-gillespie.jpg',
    role: 'Chair of Trust and Professor of Management',
    focus: 'Trust development and repair, trust in artificial intelligence, and responsible AI adoption and governance.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/17425-nicole-gillespie',
    capabilities: ['human-ai'],
  },
  {
    name: 'Jon Whittle',
    image: 'people/jon-whittle.jpg',
    role: 'Professorial Fellow, Artificial Intelligence',
    focus: 'Human-centred and responsible AI, responsible-AI engineering, foundation-model agents, and AI adoption.',
    profile: 'https://mbs.edu/faculty-and-research/faculty/jon-whittle',
    capabilities: ['foundation', 'human-ai'],
  },
  {
    name: 'Tansu Alpcan',
    image: 'people/tansu-alpcan.jpg',
    role: 'Professor and Reader',
    focus: 'Optimisation, game theory, machine learning, cybersecurity, adversarial learning, and resource allocation in networked systems.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/425318-tansu-alpcan',
    capabilities: ['trustworthy', 'security'],
  },
  {
    name: 'Jean Honorio',
    image: 'people/jean-honorio.jpg',
    role: 'Senior Lecturer in Machine Learning',
    focus: 'Machine-learning algorithms with theoretical guarantees, fairness, robustness, and latent-variable models.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/1066217-jean-honorio',
    capabilities: ['trustworthy'],
  },
  {
    name: 'Xingliang Yuan',
    image: 'people/xingliang-yuan.jpg',
    role: 'Associate Professor, Computer Systems',
    focus: 'Computer security, encrypted data processing, privacy-preserving machine learning, LLM safety, and agentic system security.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/1065384-xingliang-yuan',
    capabilities: ['security', 'systems'],
  },
  {
    name: 'Shangqi Lai',
    image: 'people/shangqi-lai.jpg',
    role: 'Lecturer in Cyber Security',
    focus: 'Applied cryptography, network and cloud-system security, and privacy-enhancing technologies for data confidentiality.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/1124177-shangqi-lai',
    capabilities: ['security', 'systems'],
  },
  {
    name: 'Farhad Farokhi',
    image: 'people/farhad-farokhi.jpg',
    role: 'Senior Lecturer, Electrical and Electronic Engineering',
    focus: 'Security and privacy in cyber-physical systems, differential privacy, and the safety of learning-based control.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/693082-farhad-farokhi',
    capabilities: ['trustworthy', 'security'],
  },
  {
    name: 'Olya Ohrimenko',
    image: 'people/olya-ohrimenko.jpg',
    role: 'Professor',
    focus: 'Security, privacy, and integrity of machine learning and cloud systems, confidential computing, and multi-party computation.',
    profile: 'https://findanexpert.unimelb.edu.au/profile/143325-olya-ohrimenko',
    capabilities: ['trustworthy', 'security', 'systems'],
  },
]



export const capabilities: Capability[] = [
  {
    id: 'foundation',
    shortTitle: 'Foundation & Agents',
    title: 'Foundation Models and Agents',
    summary: 'Test foundation models and AI agents for harmful outputs, jailbreaks, prompt leaks, and unsafe tool use.',
  },
  {
    id: 'trustworthy',
    shortTitle: 'Trustworthy ML',
    title: 'Trustworthy Machine Learning',
    summary: 'Build models that remain reliable under attacks, data shifts, noise, uncertainty, and unexpected inputs.',
  },
  {
    id: 'security',
    shortTitle: 'Security & Privacy',
    title: 'AI Security and Privacy',
    summary: 'Protect models, software, data, organisations, and critical infrastructure from attacks, leaks, backdoors, and poisoning.',
  },
  {
    id: 'multimodal',
    shortTitle: 'Language & Vision',
    title: 'Language, Vision and Multimodal AI',
    summary: 'Make AI that works with text, images, video, audio, and sensor data safer and easier to understand.',
  },
  {
    id: 'human-ai',
    shortTitle: 'Human–AI & Robotics',
    title: 'Human–AI Interaction and Robotics',
    summary: 'Design robots, autonomous systems, and human–AI teams that people can understand, guide, and trust.',
  },
  {
    id: 'systems',
    shortTitle: 'Data & Systems',
    title: 'Data and AI Systems',
    summary: 'Build reliable databases, data pipelines, verified software, and efficient infrastructure for real-world AI.',
  },
]
