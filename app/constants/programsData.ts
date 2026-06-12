import {
  BookOpen,
  Briefcase,
  Stethoscope,
  Users,
  Shield as Child,
  Trees,
  PawPrint,
} from "lucide-react";
import { Programs } from "../types/program";

export const programsData: Programs[] = [
  /* =========================
     ACTIVE PROGRAMS
  ========================== */

  {
    id: "education-support",
    icon: BookOpen,
    title: "Education Support",
    description:
      "Helping children and youth access education through learning support and guidance.",
    detailedDescription:
      "Our Education Support program is built on the belief that education is the foundation for long-term change. Many children from underprivileged communities face challenges such as lack of resources, financial difficulties, and limited guidance, which often force them to discontinue their education at an early stage. Through this program, we work to reduce these barriers and help children continue their learning journey with confidence. Our efforts focus on providing practical educational support rather than promises. This includes supplying basic learning materials such as books, stationery, and study resources to students who lack access to them. We also support students by offering academic guidance and mentoring, helping them understand the importance of education and encouraging them to stay in school. In communities where awareness about education is limited, we engage with families to explain how consistent schooling can positively impact a child’s future. By building trust with parents and guardians, we aim to create an environment where education is valued and supported at home as well as in school. We also focus on identifying students who are at risk of dropping out due to financial or social challenges. Where possible, we assist them by connecting them with support systems, guidance, or resources that help them continue their studies. Our approach is not limited to academic performance alone but also includes emotional encouragement and motivation. The Education Support program is driven by volunteers, educators, and community members who believe that even small interventions can make a meaningful difference. By supporting children at crucial stages of their education, we aim to help them build self-confidence, develop essential skills, and create opportunities for a more secure and independent future.",
    color: "from-blue-500 to-blue-600",
    image: "/diverse-students-learning.png",
    mission:
      "To support children in continuing their education by reducing barriers to learning.",

    objectives: [
      "Support school-going children with learning materials",
      "Provide academic guidance and mentoring",
      "Encourage continued education and school retention",
      "Support basic educational needs where required",
    ],

    impact: [
      { metric: "Students Supported", value: "1,000+" },
      { metric: "Learning Kits Distributed", value: "700+" },
      { metric: "Communities Reached", value: "25+" },
    ],

    donateCardTitle: "Support a Child’s Education",
    donateCardDescription:
      "Your contribution helps provide learning support and resources to children in need.",

    isActive: true,
    status: "active",
  },

  {
    id: "healthcare-services",
    icon: Stethoscope,
    title: "Healthcare Services",
    description:
      "Improving access to basic healthcare for underserved communities.",
    detailedDescription:
      "Our Healthcare Services program focuses on improving access to basic healthcare for individuals and families who often struggle to receive timely medical support. Many underserved communities face challenges such as limited medical facilities, lack of awareness about preventive care, and financial constraints that prevent them from seeking treatment. This program aims to address these gaps through practical and community-focused healthcare initiatives. We organize basic health check-up camps that provide people with access to essential medical consultations. These camps help in early identification of common health issues and guide individuals toward appropriate care. Alongside this, we place strong emphasis on health awareness by educating communities about hygiene, nutrition, and preventive healthcare practices that can reduce the risk of illness. Our work also includes distributing basic health and hygiene kits to families who may not have access to essential supplies. These kits are designed to promote cleanliness and reduce the spread of common infections, especially in areas where sanitation facilities are limited. In situations where individuals require urgent medical assistance, we try to offer support by helping them navigate available healthcare options. While we may not replace hospitals or medical institutions, our role is to act as a support system for those who need guidance, access, or immediate help. Community engagement is a key part of this program. By working closely with local volunteers and healthcare professionals, we ensure that our efforts are relevant and responsive to actual needs. Through consistent outreach and awareness initiatives, we aim to empower people to take better care of their health and seek timely medical attention. The Healthcare Services program is rooted in dignity, compassion, and responsibility. Our goal is not only to address immediate health concerns but also to encourage healthier practices that contribute to long-term well-being.",
    color: "from-red-500 to-red-600",
    image: "/healthcare-abstract.png",
    mission:
      "To help communities access basic healthcare services with dignity and care.",

    objectives: [
      "Organize basic health check-up camps",
      "Promote health and hygiene awareness",
      "Support access to essential medical care",
      "Assist during medical emergencies when possible",
    ],

    impact: [
      { metric: "People Assisted", value: "3,000+" },
      { metric: "Health Camps Conducted", value: "40+" },
      { metric: "Health Kits Distributed", value: "1,200+" },
    ],

    donateCardTitle: "Support Healthcare Services",
    donateCardDescription:
      "Your support helps provide basic medical care to those who need it most.",

    isActive: true,
    status: "active",
  },

  {
    id: "animal-rahat",
    icon: PawPrint,
    title: "Animal Rahat",
    description:
      "Providing care and support to injured and vulnerable animals.",
   detailedDescription:
"Animal Rahat is a compassionate initiative dedicated to supporting animals who are injured, abandoned, or living in distress. Many animals suffer due to accidents, neglect, or lack of access to timely medical care. Through this program, we work to provide immediate assistance while also promoting kindness and responsibility toward animals within communities. Our efforts include rescuing animals that are injured or in unsafe conditions and ensuring they receive necessary medical treatment. We collaborate with veterinarians, animal caregivers, and local volunteers to provide first aid, treatment, and recovery support. In cases where long-term care is needed, we help connect animals with shelters or safe spaces where they can heal. Beyond rescue and treatment, Animal Rahat focuses on building awareness about animal welfare. We engage with local communities to encourage humane treatment of animals and highlight the importance of coexistence. Small actions, such as providing water during extreme weather or reporting injured animals, are promoted as ways everyone can contribute. We also support existing animal shelters and caregivers by assisting with medical expenses, supplies, or rescue coordination whenever possible. Our approach is grounded in respect for life and the understanding that animals, like humans, deserve care and protection. Animal Rahat is not just about responding to emergencies but about fostering a culture of empathy. By encouraging compassion and responsible behavior, we aim to reduce instances of neglect and harm over time. Through consistent efforts, partnerships, and community involvement, Animal Rahat strives to make a meaningful difference in the lives of animals while inspiring people to act with kindness and accountability.",
 color: "from-orange-500 to-orange-600",
    image: "/diverse-animal-kingdom.png",
    mission:
      "To protect and care for animals through rescue, treatment, and awareness.",

    objectives: [
      "Rescue injured and abandoned animals",
      "Provide basic veterinary treatment",
      "Support animal shelters and caregivers",
      "Promote compassion towards animals in communities",
    ],

    impact: [
      { metric: "Animals Assisted", value: "800+" },
      { metric: "Medical Treatments", value: "1,500+" },
      { metric: "Rescue Cases Handled", value: "500+" },
    ],

    donateCardTitle: "Support Animal Care",
    donateCardDescription:
      "Your contribution helps rescue and treat animals in need.",

    isActive: true,
    status: "active",
  },

  /* =========================
     COMING SOON PROGRAMS
  ========================== */

  {
    id: "women-empowerment",
    icon: Users,
    title: "Women Empowerment",
    description:
      "Programs aimed at supporting women through skills and self-reliance.",
    detailedDescription:
      "This upcoming program will focus on helping women develop skills, confidence, and financial awareness to improve their quality of life.",
    color: "from-pink-500 to-pink-600",
    image: "/diverse-group-women.png",
    mission: "To support women in becoming confident and self-reliant.",

    objectives: [
      "Skill development initiatives",
      "Basic financial literacy",
      "Support for small livelihood opportunities",
    ],

    impact: [],
    donateCardTitle: "Program Coming Soon",
    donateCardDescription: "This initiative is currently under planning.",

    isActive: false,
    status: "coming-soon",
  },

  {
    id: "community-development",
    icon: Briefcase,
    title: "Community Development",
    description: "Initiatives focused on improving community well-being.",
    detailedDescription:
      "Community Development programs will focus on addressing basic community needs and encouraging collective participation for long-term improvement.",
    color: "from-yellow-500 to-yellow-600",
    image: "/diverse-community-gathering.png",
    mission: "To strengthen communities through collaborative efforts.",

    objectives: [
      "Support basic community needs",
      "Encourage local participation",
      "Promote shared responsibility",
    ],

    impact: [],
    donateCardTitle: "Program Coming Soon",
    donateCardDescription: "This initiative is currently under planning.",

    isActive: false,
    status: "coming-soon",
  },

  {
    id: "child-welfare",
    icon: Child,
    title: "Child Welfare",
    description: "Focused on the safety and well-being of children.",
    detailedDescription:
      "The Child Welfare program will aim to support children’s safety, nutrition, and overall well-being through responsible interventions.",
    color: "from-purple-500 to-purple-600",
    image: "/diverse-children-playing.png",
    mission: "To protect and support vulnerable children.",

    objectives: [
      "Child safety initiatives",
      "Support for nutrition and well-being",
      "Access to safe environments",
    ],

    impact: [],
    donateCardTitle: "Program Coming Soon",
    donateCardDescription: "This initiative is currently under planning.",

    isActive: false,
    status: "coming-soon",
  },

  {
    id: "environment",
    icon: Trees,
    title: "Environment & Conservation",
    description:
      "Promoting care for the environment and sustainable practices.",
    detailedDescription:
      "This future program will focus on environmental awareness and small-scale conservation efforts with community participation.",
    color: "from-green-500 to-green-600",
    image: "/lush-rainforest.png",
    mission: "To encourage environmental responsibility and conservation.",

    objectives: [
      "Environmental awareness initiatives",
      "Community cleanliness drives",
      "Support for small conservation actions",
    ],

    impact: [],
    donateCardTitle: "Program Coming Soon",
    donateCardDescription: "This initiative is currently under planning.",

    isActive: false,
    status: "coming-soon",
  },
];
