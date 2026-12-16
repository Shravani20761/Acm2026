export type EventRecord = {
  id: string;
  year: string;
  title: string;
  description: string;
  tag: string;
  eyebrow?: string;
  image?: {
    src: string;
    alt: string;
    position?: "object-top" | "object-center";
  };
  reportSections?: readonly {
    heading: string;
    body: string;
  }[];
};

export const pastEvents: EventRecord[] = [
  {
    id: "icpc-guidance-2024",
    year: "2024",
    title: "ICPC Guidance Session",
    description:
      "An ICPC veteran shared practical strategies for excelling in competitive programming.",
    image: {
      src: "/events/icpc.jpeg",
      alt: "Poster for the ICPC guidance session with ICPC veteran Dhiraj Patil",
      position: "object-top",
    },
    tag: "Competitive programming",
  },
  {
    id: "teachers-day-2024",
    year: "2024",
    title: "Teacher’s Day",
    description:
      "A celebration of the mentors who guide and encourage our community.",
    image: {
      src: "/events/teacher.png",
      alt: "Teacher’s Day poster dated 5 September 2024",
      position: "object-center",
    },
    tag: "5 Sep 2024",
  },
  {
    id: "code-fiesta-2024",
    year: "2024",
    title: "Code Fiesta",
    description:
      "A fun-filled coding contest designed to challenge and excite beginners.",
    image: {
      src: "/events/code.jpeg",
      alt: "Code Fiesta coding contest poster",
      position: "object-center",
    },
    tag: "Competition",
  },
  {
    id: "git-github-2023",
    year: "2023",
    title: "Git, GitHub & version control",
    description:
      "A hands-on workshop on Git and GitHub for smoother collaboration on projects.",
    image: {
      src: "/events/git.jpeg",
      alt: "Poster for the Git, GitHub and version control session",
      position: "object-top",
    },
    tag: "Workshop",
  },
];

export const historyMilestones: EventRecord[] = [
  {
    id: "chapter-established-2017",
    year: "2017",
    eyebrow: "The beginning",
    title: "ACM x PCCOER is established",
    description:
      "The student chapter begins its journey at PCCOER, bringing curious minds together around computing.",
    tag: "Chapter established",
  },
  {
    id: "git-github-workshop-2023",
    year: "2023",
    eyebrow: "Build together",
    title: "Git, GitHub & version control",
    description:
      "A hands-on workshop introduced tools that help teams build and collaborate on projects.",
    tag: "Workshop",
  },
  {
    id: "shared-experiences-2024",
    year: "2024",
    eyebrow: "Keep exploring",
    title: "A year of shared experiences",
    description:
      "From an ICPC guidance session to Teacher’s Day and Code Fiesta, the chapter made room for learning, celebration and friendly challenge.",
    tag: "Three chapter events",
  },
];
