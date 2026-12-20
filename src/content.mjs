// All the words on the site live in this file.
// Change the text here, then run "node build.mjs" to rebuild the pages in docs/.
// Visible text is written without colons, semicolons or em dashes.

export const site = {
  name: "Thanawan Saefung",
  tagline: "Industrial Systems Engineering, NUS",
  description:
    "Thanawan Saefung. Final-year Industrial Systems Engineering student at NUS. In Thailand the monthly margin for the region grew to about 49 times its average before he joined. Open to full-time roles in Singapore from June 2027.",
  email: "thanawans.2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/thanawansaefung",
  linkedinLabel: "linkedin.com/in/thanawansaefung",
  github: "https://github.com/thanawansaefung",
  siteUrl: "https://thanawansaefung.github.io",
  // To add a Resume link to the menu and the contact band, put a PDF without your phone number
  // in src/assets/files/ and write its file name here.
  resumeFile: "",
};

export const hero = {
  eyebrow: "Industrial Systems Engineering at NUS",
  headline: "I find the real cause, then fix the process.",
  lead:
    "At SourceSage I found out why a client in Thailand was ordering less and helped turn it around. Later I negotiated a recurring order they asked for. Monthly margin for the region grew to about 49 times its average before I joined. I am looking for full-time roles in Singapore from June 2027 in operations, supply chain, industrial engineering, analytics and software.",
  chips: ["Graduating May 2027", "Based in Singapore", "Fluent in English and Thai", "Computer Engineering diploma"],
};

// Thailand region monthly margin, as a multiple of the average month from Oct 2025 to Apr 2026.
// Multiples only. Never put amounts here, in a label or in a comment.
export const margin = {
  title: "Monthly margin, Thailand region",
  sub: "As a multiple of the average month before I joined",
  note:
    "Each bar is that month's margin as a multiple of the region's average month from Oct 2025 to Apr 2026, before I joined. The starting base was small. Amounts are kept private. October is a minimum.",
  months: [
    { short: "May", full: "May 2026", value: 1.1, label: "1.1x", phase: "Operations Intern" },
    { short: "Jun", full: "Jun 2026", value: 1.2, label: "1.2x", phase: "Operations Intern" },
    { short: "Jul", full: "Jul 2026", value: 5.1, label: "5.1x", phase: "Operations Intern" },
    { short: "Aug", full: "Aug 2026", value: 2.4, label: "2.4x", phase: "Person-in-Charge" },
    { short: "Sep", full: "Sep 2026", value: 30.7, label: "30.7x", phase: "Person-in-Charge" },
    { short: "Oct", full: "Oct 2026", value: 49, label: "49x+", phase: "Person-in-Charge", floor: true },
  ],
  phases: [
    { label: "Intern", from: 0, to: 2 },
    { label: "Person-in-Charge", from: 3, to: 5 },
  ],
};

// The featured case on the home page. It tells the story behind the hero chart.
export const feature = {
  slug: "client-order-recovery",
  eyebrow: "Featured case",
  title: "Thailand's monthly margin grew to about 49 times its average before I joined",
  meta: ["SourceSage Technologies", "May 2026 to Dec 2026"],
  lead: "It happened in two steps. First I found out why a client was ordering less. Then I ran the region and negotiated a recurring order.",
  steps: [
    {
      when: "May to Jul 2026",
      role: "Operations Intern",
      title: "Found why orders were falling",
      body:
        "Orders from a logistics client in Thailand kept dropping. I analyzed the order data in Python and found the cause. They saw SourceSage as one more supplier to ask for quotes, not as a platform for their many small purchases. I led a training session for more than 80 of their staff.",
      before: ["1 or 2", "orders a fortnight"],
      after: ["5 or 6", "orders a week"],
    },
    {
      when: "Aug to Dec 2026",
      role: "Person-in-Charge, Thailand Operations",
      title: "Negotiated a recurring order",
      body:
        "Once I was running the region, I negotiated a recurring order with a supplier and set up the procurement process for it. I also ran the region's day-to-day procurement, from purchase orders to quotes, in Thai and English.",
      stat: ["About 49x", "October margin, against the average month before I joined"],
    },
  ],
  honest: "The client asked for the recurring order. My part was the negotiation and the setup.",
};

// The project list on the home page and the "Next project" links. Newest first, by start date.
export const workOrder = [
  "sepsis-patient-flow",
  "printing-queue-simulation",
  "client-order-recovery",
  "agentic-course-planner",
  "3d-packing-tool",
  "batch-number-scanner",
];

export const projects = [
  {
    slug: "sepsis-patient-flow",
    year: "2026",
    icon: "flow",
    title: "Modeling sepsis patient flow in an emergency department",
    short: "Sepsis patient flow",
    homeTitle: "Modeling sepsis patient flow in an emergency department",
    figure: "Input analysis done. Process design comes next.",
    teaser:
      "A year-long project with a public healthcare group in Singapore to find the bottlenecks in how sepsis patients move through the emergency department. Our team has observed the department on site and fitted distributions to hospital data for the simulation. I am assigned to the process design, which comes next.",
    tags: "Process design · Input analysis · Simulation",
    summary:
      "A year-long NUS Systems Design Project with a public healthcare group in Singapore. The goal is to find the bottlenecks in how sepsis patients move through the emergency department and improve the flow.",
    callout: { label: "Where it stands", text: "In progress. The groundwork and the input analysis are done. The process design comes next." },
    where: "NUS Systems Design Project",
    when: "Aug 2026 to present",
    role: "Assigned to the process design and modeling of emergency department operations",
    status: "In progress",
    tools: ["Process modeling", "Input analysis", "Distribution fitting", "Simulation"],
    model: "fitting",
    sections: [
      {
        heading: "The question",
        body: [
          "The project models how sepsis patients move through an emergency department. The aim is to find the bottlenecks and improve the flow.",
        ],
      },
      {
        heading: "Done so far",
        list: [
          "A literature review.",
          "A review of the sepsis clinical guidelines.",
          "On-site observation of the emergency department workflow.",
          "A site visit to learn how the hospital's data is structured.",
          "Selecting the relevant data from large hospital datasets.",
          "Input analysis for the simulation, fitting distributions to the data.",
        ],
      },
      {
        heading: "Next",
        body: [
          "The process design itself. I am assigned to it, and the team is still discussing the solution.",
        ],
      },
    ],
  },
  {
    slug: "printing-queue-simulation",
    year: "2026",
    icon: "queue",
    title: "Finding the bottleneck at self-service printing stations",
    short: "Printing queue simulation",
    homeTitle: "Finding the bottleneck at self-service printing stations",
    figure: "In the model, a second upload station cut the average upload wait from about 44 s to about 2 s",
    teaser:
      "I built a FlexSim model of a library's self-service printers from our own observations and ran 30 replications per scenario. The upload station, not payment, turned out to be the bottleneck.",
    tags: "FlexSim · Discrete-event simulation · Input and output analysis",
    summary:
      "A discrete-event simulation of a university library's self-service printing stations on two floors, built in FlexSim from our own observations.",
    callout: { label: "Result", text: "In the model, a second upload station cut the average upload wait from about 44 s to about 2 s." },
    where: "NUS Simulation module group project",
    when: "Aug 2026 to Nov 2026",
    role: "Simulation Analyst. I built and ran the FlexSim model and did the input and output analysis",
    status: "Done",
    tools: ["FlexSim", "Discrete-event simulation", "Input and output analysis", "Statistics"],
    model: "replications",
    sections: [
      {
        heading: "The question",
        body: [
          "Students queue to use the self-service printing stations. We wanted to know where they wait and which step holds them up.",
        ],
      },
      {
        heading: "The model",
        body: [
          "Each station has an upload step, then a payment step, then a shared printer queue. One floor has a single station. The other has two, and students join the shorter queue.",
          "From the observation data I sorted students into two types. A proactive student starts uploading before the person ahead has paid. A hesitant student waits until they have. Of 25 students we could classify, 64% were proactive and 36% hesitant, and the model includes both.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Built and ran the model in FlexSim, including the student behavior and the model assumptions.",
          "Fitted distributions to the observed arrival, upload, payment and printing times. I kept the best fit with a p-value above 0.05, a finite mean and no real chance of negative times.",
          "Ran scenarios in the FlexSim Experimenter with 30 replications each, a one-hour warm-up and a 12-hour day, and reported 95% confidence intervals.",
          "Found and fixed a parameter error that had stopped the Experimenter from adding stations.",
          "Presented the input analysis, the model and the results.",
        ],
      },
      {
        heading: "Result",
        result: "The upload station was the bottleneck. In the model, a second upload station cut the average upload wait from about 44 s to about 2 s.",
        body: [
          "Extra payment stations alone barely changed it. In the scenario with two upload and two payment stations, the longest wait of the day fell from about 9 minutes to under 1 minute. The scenarios covered one floor.",
        ],
      },
    ],
  },
  {
    slug: "client-order-recovery",
    year: "2026",
    icon: "bars",
    title: "Why a client's orders fell, and how the region's margin grew",
    short: "Client order recovery and margin growth",
    homeTitle: "Turning around falling orders from a client in Thailand",
    figure: "Orders went from 1 or 2 a fortnight to 5 or 6 a week",
    teaser:
      "I traced falling orders from a logistics client to how they saw us, as one more supplier to ask for quotes, and trained more than 80 of their staff. Later I ran procurement for the region and negotiated a recurring order they had asked for.",
    tags: "Python · Order data analysis · Procurement operations",
    summary:
      "A logistics client in Thailand was ordering less. I found out why and trained their staff. Later I ran procurement for the region and negotiated a recurring order the client asked for.",
    callout: { label: "Result", text: "Monthly margin for the region grew to about 49 times its average before I joined." },
    where: "SourceSage Technologies, Singapore",
    when: "May 2026 to Dec 2026",
    role: "Operations Intern, then Person-in-Charge, Thailand Operations",
    status: "Done",
    tools: ["Python", "Jupyter notebooks"],
    model: "margin",
    sections: [
      {
        heading: "The problem",
        body: [
          "Orders from the Thailand region were falling. The main client there was a logistics company.",
        ],
      },
      {
        heading: "What I found",
        body: [
          "I analyzed the order and revenue data in Python, in Jupyter notebooks. The cause was how the client saw us. They treated SourceSage as one more supplier and kept asking for quotes. They were not using it as a platform for their many small purchases.",
        ],
      },
      {
        heading: "The training",
        list: [
          "Led a training session for more than 80 of the client's staff. It showed how the platform brings e-commerce and marketplace suppliers into one place.",
          "Translated the 26-slide training script from Thai to English.",
        ],
        result: "Orders went from 1 or 2 a fortnight to 5 or 6 a week after the session.",
      },
      {
        heading: "Recurring order and running the region",
        list: [
          "The client asked for a recurring order from one of our suppliers. I negotiated it with the supplier and set up the procurement process for it.",
          "From August I was Person-in-Charge for Thailand operations. I ran procurement for the region end to end. That meant processing purchase orders, sourcing quotations and handling supplier and client communication in Thai and English.",
          "I also prepared bi-weekly reports on futures and physical prices for the company's price reporting business.",
        ],
      },
    ],
  },
  {
    slug: "agentic-course-planner",
    year: "2025",
    icon: "grid",
    title: "A course planner you can just type to",
    short: "Agentic course planner",
    homeTitle: "A course planner you can just type to",
    figure: "Fixes timetable clashes from a plain request like \"I have CCA from 5 to 7 pm\"",
    teaser:
      "I led our team at the SimplifyNext Agentic AI Hackathon and built the Python backend and the Streamlit app. It runs on Claude 3.5 Sonnet through AWS Bedrock and answers from real module data.",
    tags: "Python · AWS Bedrock · RAG · Streamlit",
    summary:
      "A hackathon build. You type what you need in plain English and the planner works your timetable around it.",
    callout: { label: "Result", text: "The planner takes a free-text request, checks it against real module data and resolves the timetable clashes." },
    where: "SimplifyNext Agentic AI Hackathon",
    when: "Oct 2025",
    role: "Project Leader and Full-stack Developer",
    status: "Done",
    tools: ["Python", "AWS Bedrock", "Claude 3.5 Sonnet", "RAG", "Streamlit", "JSON"],
    model: "planner",
    sections: [
      {
        heading: "The question",
        body: [
          "Fitting modules around class slots and your own plans takes a lot of trial and error. We wanted a planner you could just tell what you need.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Led the team.",
          "Built a modular Python backend and an agentic workflow using Claude 3.5 Sonnet through AWS Bedrock.",
          "Built a retrieval-augmented generation (RAG) pipeline over JSON module data, so the planner answers from real module information.",
          "Built a Streamlit app that takes free-text requests such as \"I have CCA from 5 to 7 pm\" and resolves the timetable clashes.",
        ],
      },
      {
        heading: "Result",
        result: "The planner takes a free-text request, checks it against real module data and resolves the timetable clashes.",
        body: ["I received the AWS Agentic AI Hackathon Certification from SimplifyNext."],
      },
    ],
  },
  {
    slug: "3d-packing-tool",
    year: "2023",
    icon: "boxes",
    title: "A 3D packing tool for container loading",
    short: "3D packing tool",
    homeTitle: "A 3D packing tool for container loading",
    figure: "Projected to save about $8,700 a month. A prototype, not rolled out",
    teaser:
      "A full-stack prototype that fits items of different sizes into containers within volume and weight limits and shows the load in 3D. I built the Flask backend, the React front end and the Three.js view, and presented it to senior management.",
    tags: "Python · Flask · py3dbp · React.js · Three.js",
    summary:
      "A full-stack web app that works out how to pack items of different sizes into containers and shows the result in 3D.",
    callout: { label: "Result", text: "Projected to save about $8,700 a month. It was presented to senior management and stayed a prototype." },
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Full-stack developer on this project",
    status: "Prototype",
    tools: ["Python", "Flask", "py3dbp", "React.js", "Three.js"],
    model: "packing",
    sections: [
      {
        heading: "The problem",
        body: [
          "Items of different sizes had to be packed into containers without going over the volume and weight limits.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Used the py3dbp library to place items inside containers under the volume and weight limits.",
          "Built a modular Flask and Python backend for the packing logic.",
          "Built a React.js front end for user input and data management.",
          "Built an interactive Three.js view that shows the packing result in 3D in real time.",
          "Added multi-box packing when it was requested.",
          "Worked in agile sprints with regular check-ins with my supervisor.",
        ],
      },
      {
        heading: "Result",
        result: "Projected to save about $8,700 a month.",
        body: [
          "I presented the prototype to senior management. It was not rolled out, so the savings are an estimate, not money the company saved.",
        ],
      },
    ],
  },
  {
    slug: "batch-number-scanner",
    year: "2023",
    icon: "scan",
    title: "Reading batch numbers where there is no barcode",
    short: "Batch number scanner",
    homeTitle: "Reading batch numbers where there is no barcode",
    figure: "A prototype built to automate a manual counting step in inbound logistics",
    teaser:
      "Some inventory had no barcode, so it was counted by hand. I tested several OCR engines, then built an OpenCV pipeline that steadies blurry video so the numbers can be read from moving items.",
    tags: "Python · OpenCV · PyTorch · EasyOCR",
    summary:
      "Some inventory had no barcode and was counted by hand. I built a prototype scanner that reads the batch number from video.",
    callout: { label: "Result", text: "A prototype built to automate a manual counting step in inbound logistics." },
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Developer on this project",
    status: "Prototype",
    tools: ["Python", "OpenCV", "PyTorch", "EasyOCR"],
    model: "scanner",
    sections: [
      {
        heading: "The problem",
        body: [
          "Some inventory had no barcode or other label a machine could read, so a counting step in inbound logistics was done by hand.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Came up with the idea and built the scanner.",
          "Tested several OCR engines against each other, then built a custom approach that worked in warehouse conditions.",
          "Built an OpenCV pipeline that steadies and cleans up each video frame, so the text can be read even when the video is blurry or the item is moving.",
        ],
      },
      {
        heading: "Result",
        result: "A prototype built to automate a manual counting step in inbound logistics.",
        body: ["I presented the prototype to senior management."],
      },
    ],
  },
];

// Paid work only. Leadership is its own block below Education.
export const experience = [
  {
    id: "sourcesage",
    when: "May 2026 to Dec 2026",
    org: "SourceSage Technologies",
    role: "Person-in-Charge, Thailand Operations",
    sub: "Operations Intern from May to Jul 2026, then Person-in-Charge from Aug 2026",
    body:
      "Ran procurement for the Thailand region end to end, from purchase orders and quotation sourcing to supplier and client communication in Thai and English. Found why a client's orders were falling and trained more than 80 of their staff. Negotiated a recurring order the client asked for and set up its procurement. Monthly margin for the region grew to about 49 times its average before I joined. Also prepared bi-weekly futures and physical price reports.",
    link: { href: "work/client-order-recovery.html", text: "Read the case" },
  },
  {
    id: "aisg",
    when: "Aug 2025 to Mar 2026",
    org: "AI Singapore",
    role: "Quality Assurance (part-time)",
    body:
      "Checked a regional large language model built for the ASEAN market for language accuracy, cultural fit and whether answers stayed on topic. Flagged hallucinations and sent structured feedback to the engineering team.",
  },
  {
    id: "bollore",
    when: "Sep 2023 to Feb 2024",
    org: "Bolloré Logistics",
    role: "Digital Innovation Intern",
    body:
      "Built two prototypes, a 3D packing tool projected to save about $8,700 a month and a scanner that reads batch numbers on inventory with no barcode. Presented both to senior management. Worked in agile sprints, including hardware and software integration.",
  },
];

export const leadership = [
  {
    when: "Aug 2024 to Aug 2025",
    org: "NUS Raffles Hall",
    role: "Flag Vice President",
    body:
      "Ran community programs with AWWA for more than 20 volunteers, including activity scheduling and educational support. Was on the core planning team for an AWWA event with more than 280 participants. Led fundraising, including designing and selling merchandise.",
  },
];

export const education = [
  {
    when: "Expected May 2027",
    org: "National University of Singapore",
    role: "Bachelor of Engineering (Industrial Systems Engineering and Management)",
    body: "Specialization in Analytics and Decision Intelligence.",
    noteLabel: "Relevant modules",
    note: "Operations Research, Simulation, Statistics for Engineering Applications, Systems Design Project",
  },
  {
    when: "Apr 2021 to Feb 2024",
    org: "Singapore Polytechnic",
    role: "Diploma in Computer Engineering",
    body: "GPA 3.76 out of 4.00.",
  },
];

export const certifications = [
  "AWS Agentic AI Hackathon Certification, SimplifyNext, Oct 2025",
  "Certificate in Internet of Things, Singapore Polytechnic, Sep 2023",
  "Docker Fundamentals and Kubernetes Fundamentals, VMware, Jul 2022",
];

// Ordered by the roles I am applying for.
export const skills = [
  {
    label: "Optimization and analytics",
    items: ["Linear programming", "Linear regression", "Statistical modeling", "Discrete-event simulation", "Input and output analysis"],
  },
  {
    label: "Programming",
    items: ["Python", "SQL", "Java", "JavaScript", "HTML and CSS", "Excel VBA"],
  },
  {
    label: "Tools and libraries",
    items: ["FlexSim", "Jupyter", "AWS Bedrock", "Flask", "React.js", "Three.js", "OpenCV", "PyTorch", "EasyOCR", "Streamlit", "Figma"],
  },
  {
    label: "Methods",
    items: ["Agile and Scrum"],
  },
  {
    label: "Languages",
    items: ["Thai (fluent)", "English (fluent)", "Chinese (conversational)"],
  },
];

export const contact = {
  heading: "Hiring for operations, analytics or engineering in 2027?",
  lead: "I am open to full-time roles in Singapore from June 2027. Email is the fastest way to reach me.",
};
