export const personalInfo = {
  name: "Georgekutty MC",
  fullName: "Georgekutty Mannathredath Cherian",
  role: "Senior AI-Skilled Graphic Designer",
  phone: "+91 9496012521",
  email: "mycreationsfrom1990@gmail.com",
  location: "Kochi, India",
  linkedin: "https://www.linkedin.com/in/georgekutty-m-c-16886193/",
  behance: "https://www.behance.net/Georgecreativelab",
  youtube: "https://youtube.com/@georgescreativestudio",
  instagram: "https://instagram.com/georgecreativestudio?psln=MWJjdmU0ZXVqMXZhdQ%3D%3D",
  about: "Senior graphic design specialist with more than 10 years of experience in managing graphic design projects from inception to execution. Certified in Adobe AI Software like Adobe Firefly & Adobe Aero (Augmented Reality). Extensive experience in managing other designers and teams, with a deep understanding of Adobe Creative Suite, Infographic Design, and Generative AI workflows.",
};

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  date: string;
  summary: string;
  challenge: string;
  approach: string;
  designDecisions: string;
  outcome: string;
  deliverables: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Senior Analyst 1 (Graphic Designer)",
    company: "HUBBELL INCORPORATED",
    location: "Kochi, India",
    date: "18/10/2021 – Present",
    summary: "Translating complex industrial and electrical product portfolios into unified global visual systems, photorealistic product storytelling, and scalable digital experiences.",
    challenge: "Global marketing teams needed to communicate a vast, highly technical industrial product portfolio to diverse audiences while maintaining strict brand consistency, hitting overlapping campaign deadlines, and elevating the output quality of junior designers.",
    approach: "Partnered early with product managers to distill engineering specifications into clear visual briefs, organized daily production workflows in Jira for transparent pacing, and introduced iterative peer reviews with junior designers to catch usability and layout issues before final delivery.",
    designDecisions: "Chose photorealistic and animated product visualizations paired with modular infographics instead of dense technical sheets so non-specialist buyers could grasp product value at a glance. Standardized typographic hierarchy, grid proportions, and AI-assisted image refinement to eliminate visual drift across regions and improve digital product friendliness.",
    outcome: "Delivered cohesive global marketing campaigns, photorealistic renders, digital product visuals, and monthly newsletters—strengthening brand consistency across international teams while mentoring junior designers to work more autonomously.",
    deliverables: [
      "Photorealistic & Animated Product Renders",
      "Technical Infographics & Illustrations",
      "Global Brand & Typography Systems",
      "Monthly Marketing Newsletters"
    ]
  },
  {
    id: 2,
    role: "Infographic Designer",
    company: "SPRINKLR",
    location: "Bangalore, India",
    date: "15/03/2021 – 14/10/2021",
    summary: "Turning dense enterprise SaaS data and strategic narratives into compelling visual stories, client-ready infographics, and event experiences.",
    challenge: "Strategic planning, sales, and client teams frequently worked with text-heavy story documents and complex enterprise metrics that failed to hold executive attention during pitches and fast-paced virtual or in-person events.",
    approach: "Started every brief by breaking down the narrative arc into quick structural sketches and wireframes to validate story flow before committing to vector execution. Engineered a faster personal workflow using custom Illustrator plug-ins, scripts, and add-ons to eliminate repetitive production bottlenecks.",
    designDecisions: "Prioritized progressive data hierarchy and custom vector metaphors over generic charts so executives could scan key insights within seconds. Designed modular visual assets that scaled effortlessly from standalone Adobe Illustrator infographics into live PowerPoint pitch decks and event collateral.",
    outcome: "Presented persuasive creative concepts directly to enterprise clients and external partners, accelerating executive comprehension and supporting strategic storytelling across major virtual and live events.",
    deliverables: [
      "Executive Storyboard Wireframes",
      "Data-Driven Vector Infographics",
      "Custom Workflow Scripts & Templates",
      "Client Pitch & Event Visual Systems"
    ]
  },
  {
    id: 3,
    role: "Senior Graphic Designer",
    company: "PROVISE CONSULTING",
    location: "Bangalore, India",
    date: "05/12/2018 – 15/03/2021",
    summary: "Leading end-to-end creative direction from ambiguous client discovery to polished multi-channel delivery while raising studio design standards.",
    challenge: "Consulting clients often brought high-level business problems without a clear visual direction, while a multi-designer team needed consistent creative standards and structured task delegation to keep quality high across concurrent projects.",
    approach: "Facilitated active listening and discovery sessions with clients to uncover the true communication goal behind each request, translated insights into clear concept boards, and delegated tasks strategically by pairing hands-on Adobe Creative Suite craft with regular feedback for junior designers.",
    designDecisions: "Anchored every aesthetic choice in clarity, audience relevance, and brand longevity rather than short-lived decorative trends—using disciplined whitespace, crisp typographic contrast, and refined visual details so every final deliverable looked cohesive and authoritative.",
    outcome: "Established higher digital creativity standards across the organization, kept client-facing releases consistently polished, and mentored junior designers into confident, quality-focused contributors.",
    deliverables: [
      "End-to-End Brand & Campaign Assets",
      "Client Concept Proposals & Moodboards",
      "Multi-Channel Digital Collateral",
      "Team Design QA & Creative Direction"
    ]
  },
  {
    id: 4,
    role: "Senior Documentation Specialist (Business Presentations)",
    company: "WILLIAMS LEA",
    location: "Kochi, India",
    date: "06/06/2016 – 31/01/2018",
    summary: "Architecting high-stakes global pitch presentations, custom motion templates, and integrated print-digital collateral under tight bid deadlines.",
    challenge: "Global, regional, and local new-business pitches demanded high-impact Keynote and PowerPoint decks paired with synchronized print and experiential collateral—often under intense, simultaneous bid deadlines where generic slides could cost competitive differentiation.",
    approach: "Embedded directly with new business and communications leads to align visual design with win themes early, managed parallel production streams across slideware, print, and experiential touchpoints, and coached junior specialists on reusable master structures.",
    designDecisions: "Built custom PowerPoint and Keynote templates with purposeful, story-paced animations rather than flashy transitions—directing decision-makers' attention to key value propositions step-by-step while keeping master slides simple enough for bid teams to edit rapidly.",
    outcome: "Delivered flagship pitch templates and multi-format experiential collateral across global programs on schedule, elevating team velocity and serving as a creative mentor to junior designers.",
    deliverables: [
      "Animated Keynote & PowerPoint Pitch Templates",
      "Global Bid Print & Digital Collateral",
      "Experiential Pitch Assets",
      "Junior Designer Mentorship"
    ],
  },
  {
    id: 5,
    role: "Document Specialist (Business Presentations)",
    company: "WILLIAMS LEA",
    location: "Kochi, India",
    date: "13/05/2013 – 09/10/2015",
    summary: "Reimagining cluttered legacy decks into clear executive narratives and structured retail space-planning visuals in a high-velocity studio.",
    challenge: "Legacy corporate presentations suffered from dense walls of text, inconsistent layouts, and unclear data storytelling, while retail space-planning briefs required organizing complex product assortments against strict store capacity limits under tight turnarounds.",
    approach: "Systematically audited existing presentations to pinpoint where visual hierarchy broke down, triaged multiple concurrent projects by deadline and complexity, and collaborated on space-planning layouts grounded in real store capacity and assortment data.",
    designDecisions: "Replaced crowded bullet slides with structured visual grids, concise callouts, and consistent color/type hierarchy so executives could absorb the narrative immediately—and applied the same modular grid logic to retail space planning for rapid assortment comparison.",
    outcome: "Transformed underperforming legacy decks into persuasive executive presentations and accurate space-planning layouts, consistently meeting fast-paced deadlines and earning promotion to Senior Documentation Specialist.",
    deliverables: [
      "Executive Presentation Redesigns",
      "Custom PowerPoint & Keynote Templates",
      "Presentation UX Audits & Upgrades",
      "Retail Product Space-Planning Layouts"
    ]
  },
];

export const portfolioWorks = [
  {
    id: 1,
    title: "Rahesh and his Cat (Cartoon Series)",
    type: "Cartoon Series",
    link: "https://www.behance.net/gallery/253314217/Rahesh-and-his-Cat-(Cartoon-Series)",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/ded848253314217.6a660b49b764a.png",
  },
  {
    id: 2,
    title: "Master Mind Partner's - Comic Series",
    type: "Comic Series",
    link: "https://www.behance.net/gallery/252174937/Master-Mind-Partners-Comic-Series",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/bc48fa252174937.6a48b48e8caa2.png",
  },
  {
    id: 3,
    title: "The Legend Of Bhramadattan",
    type: "Illustration",
    link: "https://www.behance.net/gallery/245037685/The-Lgend-Of-Bhramadattan",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/99a029245037685.Y3JvcCw5ODEsNzY4LDE5Niww.jpg",
  },
  {
    id: 4,
    title: "History of German Language - Infographics",
    type: "Infographics",
    link: "https://www.behance.net/gallery/243044711/History-of-German-Language-Infographics",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/f0eea3243044711.6979a21d0e5f4.png",
  },
  {
    id: 5,
    title: "The History of Germany Presentation",
    type: "Presentation",
    link: "https://www.behance.net/gallery/242805083/The-History-of-Germany-Presentation",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/1005b8242805083.6974564b5a015.png",
  },
  {
    id: 6,
    title: "D7 Networks ChatBoat Animation",
    type: "Animation",
    link: "https://www.behance.net/gallery/240469397/D7-Networks-ChatBoat-Animation",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/66709b280869397.Y3JvcCw5MjAsNzIwLDM0LDA.jpg",
  },
  {
    id: 7,
    title: "Malayalam Story Book - History of Travancore",
    type: "Story Book",
    link: "https://www.behance.net/gallery/235911285/Malayalam-Story-Book-History-of-Travancore",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/1b727e235911285.Y3JvcCwxMDc5LDg0MywwLDQ4Mw.jpg",
  },
  {
    id: 8,
    title: "Story book Design - The Word Wars",
    type: "Story Book",
    link: "https://www.behance.net/gallery/235907345/Story-book-Design-The-Word-Wars",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/b0118d235907345.Y3JvcCwxMDY4LDgzNSwwLDQ2Nw.jpg",
  },
  {
    id: 9,
    title: "Product Launch - Kakkooran Butter Chicken",
    type: "Product Launch",
    link: "https://www.behance.net/gallery/235767011/Product-Launch-Kakkooran-Butter-Chicken",
    image: "https://mir-s3-cdn-cf.behance.net/projects/808/239626235767011.68ddfd93aa26b.png",
  }
];

export const skills = [
  "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", 
  "Adobe Premiere", "Adobe AfterEffects", "Adobe Firefly (Generative AI)", 
  "Adobe Aero (AR)", "Infographic Design", "UI/UX Concepts",
  "Microsoft PowerPoint", "Microsoft Word", "Microsoft Excel"
];

export const education = [
  {
    id: 1,
    degree: "BSc Electronics",
    institution: "MG University",
    date: "2007 – 2010",
    description: "Completed Bachelor of Science in Electronics."
  }
];

export interface CertificateItem {
  id: string;
  title: string;
  category: string;
  workImpact: string;
}

export const certifications: CertificateItem[] = [
  {
    id: "7452368765905969152",
    title: "AI and Career Empowerment",
    category: "AI Strategy & Leadership",
    workImpact: "Guides how I integrate generative AI into creative team workflows, mentor junior designers on AI literacy, and align modern AI capabilities with long-term brand goals without sacrificing human craft."
  },
  {
    id: "7402581772179337216",
    title: "Methods of AI I – Intelligent Agents",
    category: "Workflow Automation",
    workImpact: "Helps me structure multi-step, agentic creative pipelines—automating repetitive asset variations and research synthesis so more time goes into high-value visual strategy and art direction."
  },
  {
    id: "7363089206518190080",
    title: "Introduction to AI and Entrepreneurship",
    category: "Product & Client Value",
    workImpact: "Sharpens my ability to frame design decisions around business impact—connecting AI-enhanced creative solutions directly to client ROI, faster turnaround, and scalable digital products."
  },
  {
    id: "7297824975061757953",
    title: "AI Essentials: A Comprehensive Introduction",
    category: "Core AI Foundations",
    workImpact: "Provides a solid technical foundation in how AI models behave, enabling me to select the right generative tool for each brief, troubleshoot visual artifacts, and communicate clearly with stakeholders."
  },
  {
    id: "7252220348362825728",
    title: "Robotics and AI",
    category: "Industrial & Tech Systems",
    workImpact: "Deepens my understanding of automation, sensors, and intelligent hardware—helping me translate complex industrial and electrical product ecosystems into accurate, accessible marketing visuals."
  },
  {
    id: "7201605214569709569",
    title: "Introduction to Generative AI Studio",
    category: "Prompt & Studio Craft",
    workImpact: "Equips me to build repeatable prompt structures and fine-tuned studio workflows for producing consistent, on-brand concept art, illustrations, and AI-powered web application experiences."
  },
  {
    id: "7183433888868827136",
    title: "Generative AI: The Evolution of Thoughtful Online Search",
    category: "Research & Discovery",
    workImpact: "Accelerates early-stage creative discovery—allowing me to gather industry benchmarks, visual references, and domain knowledge rapidly while critically verifying accuracy before designing."
  },
  {
    id: "7168183042644099074",
    title: "Augment Reality in the Classroom",
    category: "Interactive AR Design",
    workImpact: "Strengthens how I architect interactive 3D and Augmented Reality prototypes in Adobe Aero so complex spatial concepts feel intuitive, tactile, and engaging for first-time viewers."
  },
  {
    id: "7163038683367915520",
    title: "Generative AI in the Classroom",
    category: "Visual Learning & UX",
    workImpact: "Improves how I design educational apps, language-learning tools, and step-by-step infographics—using AI-assisted visual clarity to make unfamiliar concepts effortless to learn."
  },
  {
    id: "6845641594125848576",
    title: "Introduction to Graphic Design - Dimension",
    category: "3D Product Visualization",
    workImpact: "Directly powers my photorealistic 3D product staging, lighting, and material renders in Adobe Dimension—turning flat brand graphics into lifelike product scenes for campaigns and launches."
  }
];

export interface WebAppItem {
  id: number;
  title: string;
  url: string;
  description: string;
  tech: string[];
}

export const webApps: WebAppItem[] = [
  {
    id: 1,
    title: "AI Career & Learning Advisor",
    url: "https://ai-learning-advisor-1whv.vercel.app/",
    description: "An AI-powered career and learning advisor that provides personalized guidance, skill roadmaps, and career development insights.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 2,
    title: "Bible Solutions",
    url: "https://biblesolutions.vercel.app/",
    description: "An AI-powered application providing solutions and insights from the Bible. Features intuitive search and contextual understanding.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 3,
    title: "Vaydyan",
    url: "https://vaydyan.vercel.app/",
    description: "An AI-driven traditional medicine platform, providing insights and knowledge in Ayurveda and holistic healing.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 4,
    title: "AusBuilding",
    url: "https://ausbuliding.vercel.app/",
    description: "An AI-enhanced platform tailored for the Australian building and construction industry, streamlining project management.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 5,
    title: "Aksharamala",
    url: "https://aksharamala.vercel.app/",
    description: "An interactive language learning tool for mastering Malayalam alphabets with personalized AI assistance.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 6,
    title: "Kids English Learning",
    url: "https://kids-english-learning-by-george.vercel.app/",
    description: "A fun, engaging, and AI-powered English learning platform designed specifically for children to improve vocabulary and grammar.",
    tech: ["React", "AI Integration", "Vercel"]
  },
  {
    id: 7,
    title: "German Learning Platform",
    url: "https://georges-germen-learning-platform.vercel.app/",
    description: "A comprehensive platform for learning the German language powered by AI, offering interactive lessons and translation tools.",
    tech: ["React", "AI Integration", "Vercel"]
  }
];

export const aiTools = [
  { name: "Adobe Firefly", domain: "adobe.com" },
  { name: "Midjourney", domain: "midjourney.com" },
  { name: "DALL-E", domain: "openai.com" },
  { name: "Stable Diffusion", domain: "stability.ai" },
  { name: "Flux", domain: "blackforestlabs.ai" },
  { name: "Runway", domain: "runwayml.com" },
  { name: "Higgsfield", domain: "higgsfield.ai" },
  { name: "Kling AI", domain: "kuaishou.com" },
  { name: "Veo", domain: "deepmind.google" },
  { name: "Sora", domain: "openai.com" },
  { name: "Luma Dream Machine", domain: "lumalabs.ai" },
  { name: "Pika", domain: "pika.art" },
  { name: "Leonardo AI", domain: "leonardo.ai" },
  { name: "ComfyUI", domain: "comfyanonymous.github.io" },
  { name: "Magnific AI", domain: "magnific.ai" },
  { name: "Topaz Photo AI and Video AI", domain: "topazlabs.com" },
  { name: "Google Flow", domain: "google.com" },
];

export const youtubeShorts = [
  {
    id: 1,
    title: "Dune 3 Movie Trailer",
    videoId: "riJPuyovn-0"
  },
  {
    id: 2,
    title: "The Celestial Shift",
    videoId: "_7D7yuo0WU8"
  },
  {
    id: 3,
    title: "XYLAR",
    videoId: "fMzVFnTAG9c"
  },
  {
    id: 4,
    title: "Ritual of Redemption",
    videoId: "dBcqk3GNSEs"
  },
  {
    id: 5,
    title: "The Martian Pulse",
    videoId: "NfUkK3eQZYY"
  },
  {
    id: 6,
    title: "THE RECKONING",
    videoId: "jXDnCo2GXXE"
  },
  {
    id: 7,
    title: "Mahabharata",
    videoId: "18En7p8ZOFk"
  },
  {
    id: 8,
    title: "Samoothiri 1",
    videoId: "O1Pn_sW7RHI"
  },
  {
    id: 9,
    title: "Jack's Stand",
    videoId: "FMuBnj2C-3Y"
  },
  {
    id: 10,
    title: "Bhramadattan Namboothiripadu",
    videoId: "1H3lhSo2cko"
  },
  {
    id: 11,
    title: "Saga of a Great Tantrik",
    videoId: "LdnsecTwZkM"
  },
  {
    id: 12,
    title: "Bhramayugam Prequel",
    videoId: "ZmHaWGHaock"
  },
  {
    id: 13,
    title: "The World Of Ramayana",
    videoId: "WYOQ5JjPIHI"
  }
];

export const youtubeVideos = [
  {
    id: 1,
    title: "George's Creative Studio - Video 1",
    videoId: "dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "George's Creative Studio - Video 2",
    videoId: "dQw4w9WgXcQ"
  },
  {
    id: 3,
    title: "George's Creative Studio - Video 3",
    videoId: "dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "George's Creative Studio - Video 4",
    videoId: "dQw4w9WgXcQ"
  },
  {
    id: 5,
    title: "George's Creative Studio - Video 5",
    videoId: "dQw4w9WgXcQ"
  }
];

export const aiArtworks = [
  {
    id: 1,
    title: "Oru Pushpam Mathram Enn",
    subtitle: "Malayalam Poetry & Floral AI Art",
    shortcode: "DYSNrChTzIg",
    url: "https://www.instagram.com/reel/DYSNrChTzIg/?mdxt=NHdybnlyc25nNXI=",
    image: "/reels/reel-1.jpg",
    gradient: "from-rose-600 via-pink-600 to-amber-500",
    tags: ["Generative AI", "Poetry", "Floral Art"]
  },
  {
    id: 2,
    title: "Celestial Dreamscape",
    subtitle: "Cosmic AI Generative World",
    shortcode: "DYXXlINTxWD",
    url: "https://www.instagram.com/reel/DYXXlINTxWD/?xtok=ejAxb2VvdTZiN204",
    image: "/reels/reel-2.jpg",
    gradient: "from-indigo-600 via-purple-600 to-pink-500",
    tags: ["Cosmic", "Surreal", "AI Motion"]
  },
  {
    id: 3,
    title: "Love Is The Wind",
    subtitle: "Ethereal Motion Painting",
    shortcode: "DYchRliTIyW",
    url: "https://www.instagram.com/reel/DYchRliTIyW/?rpxt=MWRhMzR0Z2s2YnJnOA==",
    image: "/reels/reel-3.jpg",
    gradient: "from-teal-600 via-emerald-600 to-cyan-500",
    tags: ["Ethereal", "Romance", "Visual Art"]
  },
  {
    id: 4,
    title: "Beautiful Verse Of Love",
    subtitle: "Romantic Cinematic AI Visual",
    shortcode: "DYhz4j8zd6f",
    url: "https://www.instagram.com/reel/DYhz4j8zd6f/?psln=MTRjNmQ2NHBscHozdw==",
    image: "/reels/reel-4.jpg",
    gradient: "from-fuchsia-600 via-rose-600 to-amber-600",
    tags: ["Cinematic", "Poetic", "AI Film"]
  },
  {
    id: 5,
    title: "Indirayo Ival Sundariyo",
    subtitle: "Classical Divine Aesthetics",
    shortcode: "DYqgeKcT2hI",
    url: "https://www.instagram.com/reel/DYqgeKcT2hI/?dlrf=Z2tvajJyYWsydGNy",
    image: "/reels/reel-5.jpg",
    gradient: "from-amber-600 via-orange-600 to-yellow-500",
    tags: ["Classical", "Mythic", "Divine"]
  },
  {
    id: 6,
    title: "Njan Gandharvan Tribute",
    subtitle: "Padmarajan Cinematic Homage",
    shortcode: "DYtCWUazNUp",
    url: "https://www.instagram.com/reel/DYtCWUazNUp/?xtok=MWl6bTZvZzg0MHF1Mw==",
    image: "/reels/reel-6.jpg",
    gradient: "from-purple-800 via-violet-600 to-indigo-600",
    tags: ["Cinema", "Tribute", "Padmarajan"]
  },
  {
    id: 7,
    title: "James & Alice Reimagined",
    subtitle: "Emotional Drama & Visual Narrative",
    shortcode: "DYvokGGzPf6",
    url: "https://www.instagram.com/reel/DYvokGGzPf6/?srtk=dml4bDA5c3loMjU4",
    image: "/reels/reel-7.jpg",
    gradient: "from-blue-700 via-sky-600 to-teal-500",
    tags: ["Drama", "Reimagined", "AI Visuals"]
  },
  {
    id: 8,
    title: "Cosmic Odyssey",
    subtitle: "Deep Space AI Motion",
    shortcode: "DYyKvIzTXqm",
    url: "https://www.instagram.com/reel/DYyKvIzTXqm/?cplk=emZ6dWp0YWg3dmM3",
    image: "/reels/reel-8.jpg",
    gradient: "from-violet-700 via-purple-700 to-pink-600",
    tags: ["Deep Space", "Astral", "Generative"]
  },
  {
    id: 9,
    title: "Eternal Fire & Soul",
    subtitle: "Destiny & Atmospheric Twilight",
    shortcode: "DZK2LfYyIEr",
    url: "https://www.instagram.com/reel/DZK2LfYyIEr/?psln=MWJubzFrMmdyaW5zbw==",
    image: "/reels/reel-9.jpg",
    gradient: "from-red-600 via-orange-600 to-amber-500",
    tags: ["Destiny", "Fire", "Twilight"]
  },
  {
    id: 10,
    title: "Silent Glances",
    subtitle: "Intimate Warmth & Serenity",
    shortcode: "DZNZol6TEPL",
    url: "https://www.instagram.com/reel/DZNZol6TEPL/?rpxt=cjVzanVzbHc3MGk3",
    image: "/reels/reel-10.jpg",
    gradient: "from-pink-700 via-rose-600 to-orange-400",
    tags: ["Serenity", "Intimacy", "Soft Glow"]
  },
  {
    id: 11,
    title: "No Heart Like Yours",
    subtitle: "Soulful AI Romance & Light",
    shortcode: "DZkqjf8TXCh",
    url: "https://www.instagram.com/reel/DZkqjf8TXCh/?mdxt=MnR3czkxZWx1ZWZ5",
    image: "/reels/reel-11.jpg",
    gradient: "from-rose-600 via-red-600 to-purple-600",
    tags: ["Romance", "Illumination", "AI Reel"]
  },
  {
    id: 12,
    title: "She Was Like The Rain",
    subtitle: "Atmospheric Rain & Melancholy",
    shortcode: "DZoVKofzE8S",
    url: "https://www.instagram.com/reel/DZoVKofzE8S/?srtk=eW0yOWRhZGc2bW9x",
    image: "/reels/reel-12.jpg",
    gradient: "from-cyan-700 via-blue-700 to-slate-800",
    tags: ["Rain", "Atmosphere", "Melancholy"]
  },
  {
    id: 13,
    title: "She Was A Poem",
    subtitle: "Lyrical Portrait & Ethereal Mist",
    shortcode: "DaGFC7tTQai",
    url: "https://www.instagram.com/reel/DaGFC7tTQai/?dlrf=bzN4MTl1YW1iNnph",
    image: "/reels/reel-13.jpg",
    gradient: "from-violet-600 via-fuchsia-600 to-indigo-800",
    tags: ["Poem", "Portrait", "Mist"]
  },
  {
    id: 14,
    title: "Golden Horizons",
    subtitle: "Mythic Generative Landscape",
    shortcode: "Da4Sx2qTQHf",
    url: "https://www.instagram.com/reel/Da4Sx2qTQHf/?obrf=MTY3dmU2ZG9nbGQydA==",
    image: "/reels/reel-14.jpg",
    gradient: "from-amber-500 via-yellow-600 to-orange-700",
    tags: ["Golden", "Horizon", "Landscape"]
  },
  {
    id: 15,
    title: "Khalifa: The Ruler Style",
    subtitle: "Regal Elegance & AI Fashion",
    shortcode: "DcV8RuTTWlQ",
    url: "https://www.instagram.com/reel/DcV8RuTTWlQ/?psln=dzR1bDk2aTJxaGU2",
    image: "/reels/reel-15.jpg",
    gradient: "from-emerald-700 via-teal-700 to-cyan-600",
    tags: ["Royalty", "Regal", "AI Fashion"]
  },
  {
    id: 16,
    title: "Shadows & Illusions",
    subtitle: "Noir Generative AI Aesthetics",
    shortcode: "DcjBLTWTd6I",
    url: "https://www.instagram.com/reel/DcjBLTWTd6I/?exln=dnoza3FodGlvcnc5",
    image: "/reels/reel-16.jpg",
    gradient: "from-slate-700 via-neutral-800 to-zinc-900",
    tags: ["Noir", "Shadows", "Minimalist"]
  },
  {
    id: 17,
    title: "When Silence Speaks",
    subtitle: "Minimalist Cinematic Stillness",
    shortcode: "DdeOmOfTrOC",
    url: "https://www.instagram.com/reel/DdeOmOfTrOC/?xtok=eWtid2szOHEybWVj",
    image: "/reels/reel-17.jpg",
    gradient: "from-blue-900 via-indigo-900 to-purple-900",
    tags: ["Silence", "Cinematic", "Stillness"]
  },
  {
    id: 18,
    title: "Chrysalis of Light",
    subtitle: "Radiant Particle Luminescence",
    shortcode: "DdkpN68T4kj",
    url: "https://www.instagram.com/reel/DdkpN68T4kj/?psln=MTlwMzFuY3A5eXRwYQ==",
    image: "/reels/reel-18.jpg",
    gradient: "from-pink-600 via-purple-600 to-indigo-700",
    tags: ["Luminescence", "Particles", "Glow"]
  },
  {
    id: 19,
    title: "Vortex of Dreams",
    subtitle: "Surreal Motion Tapestry",
    shortcode: "DdtyJ4pT3Kn",
    url: "https://www.instagram.com/reel/DdtyJ4pT3Kn/?mdxt=cW8xOG1hNWhqMzNm",
    image: "/reels/reel-19.jpg",
    gradient: "from-teal-700 via-cyan-700 to-blue-800",
    tags: ["Vortex", "Dreams", "Surrealism"]
  },
  {
    id: 20,
    title: "Crimson Horizon",
    subtitle: "Epic Sunset Cinematic Reel",
    shortcode: "DeFJUo-THNe",
    url: "https://www.instagram.com/reel/DeFJUo-THNe/?srtk=MmljdThtOXl1N3hj",
    image: "/reels/reel-20.jpg",
    gradient: "from-red-700 via-rose-700 to-orange-600",
    tags: ["Crimson", "Sunset", "Epic"]
  },
  {
    id: 21,
    title: "En Jeevane",
    subtitle: "Soulful Melodic Rhythm & AI Art",
    shortcode: "DeLykvMTeRh",
    url: "https://www.instagram.com/reel/DeLykvMTeRh/?obrf=djE4cXdjMzUxYXc5",
    image: "/reels/reel-21.jpg",
    gradient: "from-purple-700 via-pink-700 to-rose-600",
    tags: ["Melody", "Soul", "Rhythm"]
  },
  {
    id: 22,
    title: "Echoes of Eternity",
    subtitle: "Fantasy Mythos & Sacred Art",
    shortcode: "DePSECdzG3O",
    url: "https://www.instagram.com/reel/DePSECdzG3O/?obrf=MTRqejZzbGNqZGVvcA==",
    image: "/reels/reel-22.jpg",
    gradient: "from-amber-700 via-rose-800 to-purple-900",
    tags: ["Mythos", "Fantasy", "Eternity"]
  },
  {
    id: 23,
    title: "Neon Mirage",
    subtitle: "Cybernetic AI Visuals & Glow",
    shortcode: "Dea3_U2Tq6r",
    url: "https://www.instagram.com/reel/Dea3_U2Tq6r/?exln=MTR5b3YwZHhhOXdzeQ==",
    image: "/reels/reel-23.jpg",
    gradient: "from-cyan-600 via-fuchsia-600 to-purple-700",
    tags: ["Cyberpunk", "Neon", "Mirage"]
  },
  {
    id: 24,
    title: "Dawn of Creation",
    subtitle: "Ethereal Abstract Symphony",
    shortcode: "DedVKsmTy0C",
    url: "https://www.instagram.com/reel/DedVKsmTy0C/?mdxt=MWNzM3czYWw2dW1wOA==",
    image: "/reels/reel-24.jpg",
    gradient: "from-indigo-600 via-pink-600 to-amber-500",
    tags: ["Dawn", "Creation", "Abstract"]
  }
];

