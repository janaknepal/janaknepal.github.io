/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   Projects, skills, experience, education, teaching and exploration
   are all rendered from here; no HTML changes are needed.
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Janak Nepal",
    title: "Engineer | Software Developer | IT Educator",
    tagline: "Engineering Ideas. Developing Solutions. Inspiring Innovation.",
    location: "Nepal",
    email: "janaknepal28@gmail.com",
    github: "https://github.com/janaknepal",
    githubUser: "janaknepal",
    // Paste your LinkedIn URL here and it appears in the hero, contact and footer.
    linkedin: "",
    cv: "assets/cv/Janak-Nepal-CV.pdf"
  },

  // Contact form delivery (FormSubmit: https://formsubmit.co).
  // The first message triggers a one-time activation email to the address below.
  contactForm: {
    endpoint: "https://formsubmit.co/ajax/janaknepal28@gmail.com"
  },

  /* Show a "Latest on GitHub" strip with public, non-fork repositories. */
  showGithubRepos: true,

  experience: [
    {
      role: "IT Teacher – BICTE",
      org: "Mahakavi Devkota Campus",
      location: "Sunawal - 4, Nawalparasi",
      period: "Since July 2026",
      points: [
        "Teaching Information and Technology"
      ]
    },
    {
      role: "Virtual Estimator",
      org: "Insulation Easy",
      location: "Melbourne, Australia",
      period: "September 2021 to October 2025",
      points: []
    },
    {
      role: "Computer Teacher and Technical Coordinator",
      org: "Wisdom English Boarding School",
      location: "Tansen - 7, Palpa",
      period: "May 2016 to April 2021",
      points: []
    }
  ],

  education: [
    {
      year: "2015",
      degree: "Bachelor of Electrical and Electronics Engineering",
      school: "PSNA College of Engineering & Technology",
      place: "Dindigul, Tamil Nadu, India"
    },
    {
      year: "2010",
      degree: "Higher Secondary Education",
      school: "",
      place: ""
    },
    {
      year: "1998",
      degree: "SLC / Secondary Education",
      school: "",
      place: ""
    }
  ],

  // icon names are defined in main.js (ICONS)
  skills: [
    { group: "Programming", icon: "code", items: ["C", "JavaScript"] },
    { group: "Frontend Development", icon: "layout", items: ["HTML5", "CSS3", "Bootstrap", "jQuery", "React"] },
    { group: "Backend Development", icon: "server", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
    { group: "Database Management", icon: "database", items: ["MongoDB", "PostgreSQL", "MySQL"] },
    { group: "Embedded Systems & Electronics", icon: "chip", items: ["ESP32", "ESP8266", "Arduino", "Microcontrollers", "Sensors", "Relay-based control systems", "RS485 communication"] },
    { group: "Artificial Intelligence", icon: "spark", items: ["AI-assisted software development", "AI applications", "Chatbot concepts", "AI in education", "AI workflow automation"] },
    { group: "Other Areas", icon: "network", items: ["Computer Networks", "Software Engineering", "Home Automation", "Engineering Problem Solving", "Mathematics & Logical Thinking"] }
  ],

  /* ---------------------------------------------------------------
     PROJECTS
     status: "Completed" | "In Progress" | "Prototype" | "Concept"
     category: "web" | "embedded" | "ai"
     image: path to a real screenshot (e.g. "assets/img/projects/blood.webp").
            Leave "" to show the illustrated cover instead.
     repo / demo: leave "" to hide the button.
     --------------------------------------------------------------- */
  projects: [
    {
      id: "my-blood-nepal",
      title: "My Blood Nepal",
      category: "web",
      icon: "drop",
      status: "In Progress",
      summary: "A blood donor search and management platform that connects blood donors with people who need blood.",
      problem: "When someone needs blood urgently, finding a nearby donor with the right blood group often depends on phone calls and social media posts.",
      features: [
        "Donor registration",
        "Blood group management",
        "Location-based donor search",
        "Nepal geographical filtering",
        "GPS-based donor discovery",
        "Donation and event management"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "jQuery"],
      image: "", repo: "", demo: ""
    },
    {
      id: "campus-management",
      title: "Mahakavi Devkota Campus Management System",
      category: "web",
      icon: "school",
      status: "In Progress",
      summary: "An integrated academic management platform designed to simplify campus administration.",
      problem: "Campus administration is spread across registers and separate tools, which makes attendance, examinations and scheduling hard to coordinate.",
      features: [
        "Student and teacher management",
        "Branch and program management",
        "Academic year and semester management",
        "Class and section management",
        "Subject allocation",
        "Attendance management",
        "Examination scheduling",
        "Academic calendar integration",
        "Lesson plans",
        "Student gate-leave management",
        "Reports and dashboards"
      ],
      tech: [],
      image: "", repo: "", demo: ""
    },
    {
      id: "restaurant-management",
      title: "Restaurant Management System",
      category: "web",
      icon: "dish",
      status: "In Progress",
      summary: "A web-based restaurant management application covering tables, orders, kitchen and billing.",
      problem: "Orders passed by hand between tables, kitchen and billing counter cause delays and mistakes.",
      features: [
        "Restaurant table management",
        "Order processing",
        "Kitchen order management",
        "Employee management",
        "Role-based access",
        "Billing and sales management",
        "Real-time communication"
      ],
      tech: ["Node.js", "Express.js", "MongoDB", "Socket.IO", "HTML", "CSS", "JavaScript"],
      image: "", repo: "", demo: ""
    },
    {
      id: "hotel-management",
      title: "Hotel Management System",
      category: "web",
      icon: "bed",
      status: "In Progress",
      summary: "A software solution for managing hotel operations, reservations, rooms and administrative activities.",
      problem: "Keeping reservations, room status and administrative work in sync by hand is slow and error-prone.",
      features: [
        "Reservation management",
        "Room management",
        "Hotel operations",
        "Administrative activities"
      ],
      tech: [],
      image: "", repo: "", demo: ""
    },
    {
      id: "ev-charge",
      title: "EV Charge Management Platform",
      category: "web",
      icon: "bolt",
      status: "In Progress",
      summary: "An electric vehicle charging management platform for station owners and their branches.",
      problem: "Charging station owners need a single view of chargers, sessions and energy use across every branch.",
      features: [
        "Charging station management",
        "Branch management",
        "Charger availability monitoring",
        "Charging session management",
        "Energy utilization reporting",
        "Owner and branch dashboards"
      ],
      tech: ["React", "Node.js", "PostgreSQL", "Prisma", "Redis", "OCPP"],
      image: "", repo: "", demo: ""
    },
    {
      id: "smart-home",
      title: "Smart Home Automation",
      category: "embedded",
      icon: "home",
      status: "Prototype",
      summary: "ESP32/ESP8266-based home automation projects for controlling appliances over the local network.",
      problem: "Everyday appliances and gates need manual switching; these builds add web-based control, timers and sensors.",
      features: [
        "Web-based appliance control",
        "Smart fan speed control",
        "Relay switching",
        "Timer-based automation",
        "EEPROM configuration",
        "Gate automation",
        "Sensor integration",
        "Local network control"
      ],
      tech: ["ESP32", "ESP8266", "Arduino IDE", "C/C++", "JavaScript", "HTML", "CSS"],
      image: "", repo: "", demo: ""
    },
    {
      id: "queue-hardware",
      title: "Queue Management System Hardware Redesign",
      category: "embedded",
      icon: "chip",
      status: "Concept",
      summary: "An electronics and embedded controller redesign concept for a queue management system.",
      problem: "Rethinking the controller and interfaces behind queue displays and announcements.",
      features: [
        "RS485 communication",
        "Digital display communication",
        "Voice announcement integration",
        "Microcontroller-based control",
        "Hardware interface redesign"
      ],
      tech: ["RS485", "Microcontroller"],
      image: "", repo: "", demo: ""
    },
    {
      id: "ai-education",
      title: "AI in Education",
      category: "ai",
      icon: "spark",
      status: "In Progress",
      summary: "Practical exploration of artificial intelligence in education and programming.",
      problem: "Students hear a lot about AI but rarely see how to use it practically for learning and programming.",
      features: [
        "AI programming workshops",
        "AI-assisted development",
        "Student-focused AI learning",
        "Customized AI workflows",
        "Practical AI applications"
      ],
      tech: [],
      image: "", repo: "", demo: ""
    }
  ],

  // Smaller ideas shown under the main project grid
  concepts: [
    { title: "Jeevan Connect", summary: "Blood donor search application.", status: "Concept" },
    { title: "Student Management System", summary: "Student records and administration.", status: "Concept" },
    { title: "Garment Management System", summary: "Operations management for a garment business.", status: "Concept" }
  ],

  teaching: {
    subjects: [
      "Introduction to Information Technology",
      "Computer Fundamentals",
      "Programming",
      "Computer Networks",
      "Digital Systems",
      "Artificial Intelligence",
      "Software Development",
      "Practical Project-Based Learning"
    ],
    /* Add items as { title: "", date: "", description: "", link: "" }.
       Empty categories show a "to be shared" note. */
    resources: {
      workshops: [],
      lectures: [],
      presentations: [],
      materials: [],
      studentProjects: []
    }
  },

  exploration: [
    { title: "Artificial Intelligence", text: "AI and its practical applications in software, education and daily work.", icon: "spark" },
    { title: "Mathematics & Computational Thinking", text: "Using mathematical reasoning to model and solve problems.", icon: "sigma" },
    { title: "Software Architecture", text: "Structuring applications so they stay maintainable as they grow.", icon: "layers" },
    { title: "Embedded Systems", text: "Microcontrollers, sensors and the firmware that ties them together.", icon: "chip" },
    { title: "IoT & Smart Automation", text: "Connected devices that sense, decide and act on their own.", icon: "wifi" },
    { title: "Engineering Innovation", text: "Finding simpler, more reliable ways to make systems work.", icon: "bolt" },
    { title: "Technology in Education", text: "Bringing practical, hands-on technology into the classroom.", icon: "book" },
    { title: "Human-Centered Problem Solving", text: "Starting from the people affected, then building the solution.", icon: "users" }
  ]
};
