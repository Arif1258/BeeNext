// Structured interview experience data compiled strictly from the three reference articles.
// Questions only (no answers or solutions). Printable WinAnsi ASCII only.

export const TCS_NQT_INTERVIEW_EXPERIENCES = [
  {
    id: "tcs-nqt-interview-ninja",
    title: "TCS Ninja Interview Experience",
    shortTitle: "TCS Ninja",
    roleName: "TCS Ninja",
    pdfFile: "TCS_NQT_Interview_Experience_1_Ninja.pdf",
    sourceUrl: "https://takeuforward.org/community/interview-experiences/tcs-ninja-interview-experience",
    summary: "Reported On-Campus Recruitment Track via TCS NQT",
    processOverview: [
      { label: "Recruitment Channel", value: "On-Campus Recruitment through TCS NQT" },
      { label: "Target Role", value: "TCS Ninja" },
      {
        label: "Round 1 - Online Assessment",
        value:
          "TCS NQT (180 minutes). Covered Quantitative Aptitude, Logical Reasoning, Verbal Ability (basic to moderate difficulty), and a Coding section.",
      },
      {
        label: "Round 2 - Technical Interview",
        value:
          "On-site interview lasting approximately 15-20 minutes. Fast-paced discussion focused on resume skills, MERN full-stack projects, Git, deployment basics, and core CS concepts.",
      },
      {
        label: "HR & Post-Interview Scope",
        value:
          "No live coding program was assigned and no formal HR interview questions were asked during the interview session; work location preferences were confirmed later via a follow-up call.",
      },
    ],
    sections: [
      {
        heading: "1. Opening & Profile Discussion",
        questions: [
          "Tell me about yourself and briefly walk through your academic background and technical profile.",
        ],
      },
      {
        heading: "2. Technical Questions - Frontend & JavaScript",
        questions: [
          "Which technologies and frameworks did you use to build your frontend?",
          "What is JavaScript?",
          "What is a function in JavaScript?",
          "Identify the shown JavaScript syntax and explain what an Immediately Invoked Function Expression (IIFE) is.",
          "What is React.js?",
        ],
      },
      {
        heading: "3. Technical Questions - Backend (Node.js & Express.js)",
        questions: [
          "Which technology stack did you use for your project backend?",
          "Why did you choose Express.js for backend development?",
          "What is the difference between Node.js and Express.js?",
        ],
      },
      {
        heading: "4. Technical Questions - Databases & DBMS",
        questions: [
          "Which database did you use in your full-stack project?",
          "What is the difference between SQL databases and MongoDB?",
          "What is a collection in MongoDB?",
          "What is cascading delete in DBMS?",
        ],
      },
      {
        heading: "5. Technical & Project Questions - Deployment, Git, Docker & CI/CD",
        questions: [
          "Have you deployed any of your projects?",
          "Explain the step-by-step process you followed for project deployment.",
          "What is Git?",
          "What is a Git branch?",
          "What is a Git commit?",
          "What does git push do?",
          "Are you familiar with CI/CD and Docker?",
          "What is CI/CD?",
        ],
      },
      {
        heading: "6. Resume-Based Coding Challenge Discussion",
        questions: [
          "Regarding the coding challenge streak highlighted on your resume, what was the easiest problem you solved?",
          "What was the hardest problem you solved during that coding challenge?",
        ],
      },
    ],
  },
  {
    id: "tcs-nqt-interview-digital",
    title: "TCS Digital Interview Experience",
    shortTitle: "TCS Digital",
    roleName: "TCS Digital",
    pdfFile: "TCS_NQT_Interview_Experience_2_Digital.pdf",
    sourceUrl:
      "https://takeuforward.org/community/interview-experiences/tcs-digital-on-campus-interview-experience",
    summary: "Reported On-Campus Recruitment Track via TCS NQT",
    processOverview: [
      { label: "Recruitment Channel", value: "On-Campus Recruitment through TCS NQT" },
      { label: "Target Role", value: "TCS Digital (Overall Reported Difficulty: Medium)" },
      {
        label: "Round 1 - Online Assessment",
        value:
          "TCS NQT Online Assessment featuring Numerical and Logical Aptitude sections along with a Coding section (basic data structures and array/linked-list problem-solving).",
      },
      {
        label: "Round 2 - Personal Interview",
        value:
          "Offline interview lasting approximately 45 minutes combining Technical assessment (Core Java, OOPs, coding of choice, SQL queries) and HR / Managerial discussion.",
      },
      {
        label: "Project Discussion Scope",
        value:
          "No project-specific questions were asked in this reported interview; evaluation focused instead on fundamentals, coding approach, company awareness, and leadership experience.",
      },
    ],
    sections: [
      {
        heading: "1. Online Assessment Coding Questions",
        questions: [
          "Remove duplicate elements from an unsorted array.",
          "Merge two sorted linked lists into a single linked list in ascending order.",
        ],
      },
      {
        heading: "2. Technical & Coding Questions - Core Java, OOPs & Coding",
        questions: [
          "Write a coding solution for a problem of your choice and explain your problem-solving approach.",
          "Why is Java platform independent?",
          "What is polymorphism in Object-Oriented Programming?",
          "What is encapsulation in Object-Oriented Programming?",
          "Write a Java program demonstrating encapsulation.",
          "Walk through your written program and explain every OOP concept applied in the code.",
        ],
      },
      {
        heading: "3. Technical Questions - SQL",
        questions: [
          "Write SQL queries to retrieve and manipulate relational table data based on fundamental SQL clauses.",
        ],
      },
      {
        heading: "4. HR, Managerial & Company Knowledge Questions",
        questions: [
          "Tell me about yourself.",
          "Why do you want to join TCS?",
          "Who was the first leader / CEO of TCS?",
          "Who is the current CEO of TCS?",
          "When was TCS founded?",
          "Discuss your college club activities and leadership experience: how have you handled responsibilities, coordinated initiatives, and collaborated with peers?",
        ],
      },
    ],
  },
  {
    id: "tcs-nqt-interview-prime",
    title: "TCS Prime Interview Experience",
    shortTitle: "TCS Prime",
    roleName: "TCS Prime",
    pdfFile: "TCS_NQT_Interview_Experience_3_Prime.pdf",
    sourceUrl:
      "https://takeuforward.org/community/interview-experiences/tcs-prime-interview-experience-on-campus-selected",
    summary: "Reported On-Campus Recruitment Track via TCS NQT",
    processOverview: [
      { label: "Recruitment Channel", value: "On-Campus Recruitment through TCS NQT" },
      { label: "Target Role", value: "TCS Prime" },
      {
        label: "Round 1 - Online Assessment",
        value:
          "TCS NQT (180 minutes). Included Aptitude, Verbal Ability, Reasoning, and 2 Easy-to-Medium Coding questions focused on arrays and logical problem-solving.",
      },
      {
        label: "Round 2 - Technical + Managerial (TR + MR)",
        value:
          "Offline interview lasting approximately 30 minutes covering live coding, C++ and OOPs, SQL/DBMS, Operating Systems, Computer Networks, Git/GitHub, Docker/Kubernetes, and resume projects.",
      },
      {
        label: "Round 3 - HR Round",
        value:
          "Offline conversational round evaluating personal background, motivation to join TCS, strengths and weaknesses, relocation readiness, and future career plans.",
      },
    ],
    sections: [
      {
        heading: "1. Technical + Managerial Round - Coding",
        questions: [
          "Write a program to generate all prime numbers from 1 to 100 and explain how to optimize the primality check rather than testing all possible divisors.",
          "Check whether a given number N is prime, and count the number of prime numbers up to N.",
        ],
      },
      {
        heading: "2. Technical Round - Core C++ & Object-Oriented Programming",
        questions: [
          "Explain core C++ fundamentals and basic Standard Template Library (STL) concepts.",
          "What are classes and objects in OOP?",
          "Explain Encapsulation, Abstraction, Inheritance, and Polymorphism with practical examples.",
          "What is the difference between function overloading and function overriding?",
        ],
      },
      {
        heading: "3. Technical Round - SQL & DBMS",
        questions: [
          "Write an SQL query to find the second-highest salary from an employee table.",
          "Explain foundational database concepts and how SQL queries operate on relational tables.",
        ],
      },
      {
        heading: "4. Technical Round - Operating Systems & Computer Networks",
        questions: [
          "What is the difference between a process and a thread?",
          "What is multithreading, and how does context switching work?",
          "Explain the basics of process management in Operating Systems.",
          "Explain the OSI networking model and the responsibilities of its different layers.",
        ],
      },
      {
        heading: "5. Technical Round - Version Control, Docker & Kubernetes",
        questions: [
          "What is the difference between Git and GitHub?",
          "Explain standard Git workflows and the purpose of git clone, git add, git commit, git push, git pull, and branches.",
          "What is Docker, and why are containers useful in software engineering?",
          "What is the difference between a Docker image and a Docker container?",
          "What is a Dockerfile?",
          "What is Kubernetes, and what are Kubernetes Pods and Deployments?",
        ],
      },
      {
        heading: "6. Managerial & Project Deep-Dive Questions",
        questions: [
          "Walk through the architecture, APIs, and database design of the projects listed on your resume.",
          "Why did you choose the specific technologies used in your projects?",
          "What technical challenges did you face while building your projects, and how were key features implemented?",
        ],
      },
      {
        heading: "7. HR Round Questions",
        questions: [
          "Tell me about yourself.",
          "Why do you want to join TCS, and what interests you about working at TCS?",
          "Tell me about your family background.",
          "What are your strengths and weaknesses?",
          "Are you willing to relocate, and what is your preferred work location?",
          "Where do you see yourself in the future?",
        ],
      },
    ],
  },
];

export default TCS_NQT_INTERVIEW_EXPERIENCES;
