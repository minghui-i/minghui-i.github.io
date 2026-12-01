export type DatedEntry = {
  role: string;
  organization: string;
  location: string;
  dates: string;
  bullets: string[];
};

export type CurrentRole = {
  role: string;
  organization: string;
  dates: string;
};

export const education = {
  school: "University of Pennsylvania",
  location: "Philadelphia, PA",
  dates: "August 2025 – Expected May 2029",
  degree: "B.S.E. in Computer Engineering",
  gpa: "3.97/4.00",
  coursework: [
    "Data Structures and Algorithms",
    "Computer Systems",
    "Discrete Mathematics",
    "Linear Algebra",
  ],
} as const;

export const experience: DatedEntry[] = [
  {
    role: "Software Development Intern",
    organization: "Amazon",
    location: "Bellevue, WA",
    dates: "June 2026 – August 2026",
    bullets: [
      "Engineered an AI-powered document processing agent to extract and structure business requirements from multiple document formats, automating digital product onboarding workflows for new marketplaces.",
      "Architected a serverless processing pipeline using AWS Lambda, S3, DynamoDB, and Amazon Bedrock AgentCore Runtime, integrating it with an internal React frontend application.",
      "Reduced business requirements processing time from one workday to under two minutes by automating document interpretation, information extraction, and form population.",
    ],
  },
  {
    role: "Course Development Assistant and Lab Assistant",
    organization: "University of Pennsylvania (Penn Engineering)",
    location: "Philadelphia, PA",
    dates: "October 2026 – Present",
    bullets: [
      "Developed instructional materials for a graduate-level engineering course (EAS 5311) on training and deploying neural networks for autonomous RC vehicles.",
      "Guided students through neural network training, Raspberry Pi deployment, and hardware-software debugging for the autonomous car racing module in ESE 1110.",
    ],
  },
  {
    role: "Software Engineer",
    organization: "Penn Aerial Robotics",
    location: "Philadelphia, PA",
    dates: "September 2026 – Present",
    bullets: [
      "Developed frontend components in Rust using Dioxus for a custom ground station application, supporting ROS 2 autonomous drone missions.",
      "Implemented the user interface for single-click mission deployment, allowing operators to launch missions without manually navigating directories or entering multiple terminal commands.",
    ],
  },
];

export const research: DatedEntry[] = [
  {
    role: "Robotics Research Assistant",
    organization: "University of Pennsylvania GRASP Laboratory (Sung Lab)",
    location: "Philadelphia, PA",
    dates: "February 2026 – Present",
    bullets: [
      "Conducted and validated wireless communication experiments between multiple underwater soft robots and a ground station.",
      "Designed and fabricated custom mechanical molds for controlled deformation experiments on soft robotic systems using an MTS testing platform.",
      "Collected image datasets across controlled deformation states to support neural network training for robotic deformation detection.",
    ],
  },
  {
    role: "Machine Learning Researcher and Research Group Lead",
    organization:
      "George Mason University and The Governor’s School at Innovation Park",
    location: "Manassas, VA",
    dates: "August 2024 – May 2025",
    bullets: [
      "Designed and trained CNN-based cancer detection models, integrating Canny edge detection preprocessing to improve classification performance over baseline architectures.",
    ],
  },
  {
    role: "Machine Learning Researcher and Research Group Lead",
    organization:
      "MIT Introduction to Tech., Engineering, and Science (MITES) Semester",
    location: "Cambridge, MA",
    dates: "June 2024 – August 2024",
    bullets: [
      "Developed a CNN-based object detection model achieving 99% detection accuracy and capable of tracking a target undergoing circular motion.",
      "Selected as one of five machine learning projects presented at the MITES Semester final symposium.",
    ],
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["Java", "Python", "TypeScript", "OCaml", "C", "Rust"],
  },
  {
    label: "Systems and infrastructure",
    items: ["Git", "AWS", "ROS 2", "Docker", "React"],
  },
] as const;

export const awards = [
  "Penn Clark Scholar",
  "Amazon Future Engineer Scholar",
  "VJAS State Symposium First Place in Physics",
  "VJAS Most Significant Physics Paper",
] as const;

export const currentRoles: CurrentRole[] = [
  {
    role: "Software Engineer",
    organization: "Penn Aerial Robotics",
    dates: "2026 –",
  },
  {
    role: "Robotics Research Assistant",
    organization: "GRASP Lab",
    dates: "2026 –",
  },
  {
    role: "Course Development Assistant",
    organization: "Penn Engineering",
    dates: "2026 –",
  },
];

export const previousRole: CurrentRole = {
  role: "Software Development Intern",
  organization: "Amazon",
  dates: "Summer 2026",
};
