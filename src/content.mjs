// All the words on the site live in this file.
// Change the text here, then run "node build.mjs" to rebuild the pages in docs/.

export const site = {
  name: "Thanawan Saefung",
  tagline: "Industrial Systems Engineering, NUS",
  description:
    "Thanawan Saefung. Final-year Industrial Systems Engineering student at NUS working on operations, supply chain and analytics problems.",
  email: "thanawans.2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/thanawansaefung",
  linkedinLabel: "linkedin.com/in/thanawansaefung",

  github: "https://github.com/thanawansaefung",
  siteUrl: "https://thanawansaefung.github.io",
  // To add a Resume link to the menu, put the PDF in src/assets/files/ and write its file name here.
  resumeFile: "",
};

export const hero = {
  headline: ["I find where work gets stuck.", "Then I build the fix."],
  lead:
    "I'm Thanawan Saefung, a final-year Industrial Systems Engineering student at NUS. I work on operations, supply chain and analytics problems. When the answer is a tool, I write the software too.",
  availability: "Graduating May 2027. Looking for full-time roles in Singapore.",
  modelTitle: "This line is stuck at stage 2. Fix it.",
  modelNote:
    "A two-stage queue. It has the same structure as the printing queue study I am working on this semester. The numbers are made up for this page.",
};

export const workIntro =
  "Six projects. Each page has a small model you can run. Change an input and see what happens.";

// kinds of work, used by the dot chart in the experience section
export const kinds = ["Analyze", "Build", "Operate", "Check", "Lead"];

export const projects = [
  {
    slug: "client-order-recovery",
    title: "Why a client's orders fell and what brought them back",
    short: "Client order recovery",
    summary:
      "Orders from a logistics client in Thailand were falling. I traced the cause in the data and ran the training that fixed it.",
    outcome: "Purchase orders went from 1 to 2 per fortnight to 5 to 6 per week.",
    where: "SourceSage Technologies, Singapore",
    when: "May 2026 to Oct 2026",
    role: "Operations Intern, then Person-in-Charge for Thailand operations (part-time)",
    status: "Done",
    tools: ["Python", "Jupyter", "Procurement operations", "Thai and English"],
    model: "orders",
    sections: [
      {
        heading: "Problem",
        body: [
          "Order volume from the Thailand region was declining. The main client there was a logistics company.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Analyzed the order data in Python using Jupyter notebooks.",
          "Found the root cause. The client treated SourceSage as one more supplier and kept asking for quotations. They were not using it as a platform for their long-tail purchases.",
          "Led a training session for more than 80 of the client's staff on how the platform brings e-commerce and marketplace suppliers into one place.",
          "Translated the 26-slide training script from Thai to English.",
        ],
      },
      {
        heading: "Result",
        result: "Purchase orders went from 1 to 2 per fortnight to 5 to 6 per week after the session.",
      },
      {
        heading: "Day to day",
        body: [
          "I ran procurement operations for the Thailand region from start to finish. That meant processing purchase orders, sourcing quotations and handling supplier and client communication in Thai and English.",
          "I also researched futures and physical prices and prepared bi-weekly reports for the company's price reporting business.",
        ],
      },
    ],
  },
  {
    slug: "3d-packing-tool",
    title: "A 3D packing tool for a logistics company",
    short: "3D packing tool",
    summary:
      "A full-stack web app that works out how to pack items of different sizes into containers and shows the result in 3D.",
    outcome: "Estimated savings of $8,700 per month and a 36% monthly ROI.",
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Full-stack developer on this project",
    status: "Done",
    tools: ["Python", "Flask", "py3dbp", "React.js", "Three.js"],
    model: "packing",
    sections: [
      {
        heading: "Problem",
        body: [
          "Items of different sizes had to fit into containers without going over the volume and weight limits. Working this out by hand was slow.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Used the py3dbp library to place items inside containers under the volume and weight limits.",
          "Built a modular Flask and Python backend for the packing logic.",
          "Built a React.js frontend for user input and data management.",
          "Built an interactive Three.js view that shows the packing result in 3D in real time.",
          "Added multi-box packing when it was requested.",
          "Worked in agile sprints with regular check-ins with my supervisor.",
        ],
      },
      {
        heading: "Result",
        result: "Estimated savings of $8,700 per month and a 36% monthly ROI.",
        body: ["I presented the prototype to senior management at B. Lab."],
      },
    ],
  },
  {
    slug: "batch-number-scanner",
    title: "Reading batch numbers where there is no barcode",
    short: "Batch number scanner",
    summary:
      "Some inventory had no barcode and was counted by hand. I built a scanner that reads the batch number from video.",
    outcome: "Automated a manual counting step in inbound logistics.",
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Developer on this project",
    status: "Done",
    tools: ["Python", "OpenCV", "PyTorch", "EasyOCR"],
    model: "scanner",
    sections: [
      {
        heading: "Problem",
        body: [
          "Some inventory had no barcode or other label a machine could read. It was counted by hand.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Came up with the idea and built the scanner.",
          "Tested several OCR engines against each other, then built a custom approach that worked on warehouse footage.",
          "Built an OpenCV pipeline that steadies and cleans up each video frame, so the text can be read even when the footage is blurry or the carton is moving.",
        ],
      },
      {
        heading: "Result",
        result: "The scanner automated a manual counting step in inbound logistics.",
        body: ["I presented the prototype to senior management at B. Lab."],
      },
    ],
  },
  {
    slug: "agentic-course-planner",
    title: "A course planner that takes plain requests",
    short: "Agentic course planner",
    summary:
      "A hackathon build. You type a request in plain English and the planner works your timetable around it.",
    outcome: "Plans a timetable around requests typed in plain English.",
    where: "SimplifyNext Agentic AI Hackathon 2025",
    when: "Oct 2025",
    role: "Project Leader and Full-stack Developer",
    status: "Done",
    tools: ["Python", "AWS Bedrock", "Claude 3.5 Sonnet", "RAG", "Streamlit", "JSON"],
    model: "planner",
    sections: [
      {
        heading: "Problem",
        body: [
          "Fitting modules around class slots and your own commitments takes a lot of trial and error. We wanted a planner you could just tell what you need.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Led the team.",
          "Built a modular Python backend and an agentic workflow using Claude 3.5 Sonnet through AWS Bedrock.",
          "Built a retrieval-augmented generation (RAG) pipeline over JSON module data, so the planner works from real module information.",
          "Built a Streamlit interface that takes free-text requests such as \"I have CCA from 5 to 7 pm\" and resolves the timetable conflicts.",
        ],
      },
      {
        heading: "Result",
        result: "We finished a working planner within the hackathon. I earned the AWS Agentic AI Hackathon Certification from SimplifyNext.",
      },
    ],
  },
  {
    slug: "sepsis-patient-flow",
    title: "Sepsis patient flow in a hospital emergency department",
    short: "Sepsis patient flow",
    summary:
      "A year-long NUS Systems Design Project with a public healthcare group in Singapore. I am assigned to the process design and modeling.",
    outcome: "In progress. Input analysis for the simulation is under way.",
    where: "NUS Systems Design Project",
    when: "Aug 2026 to present",
    role: "Assigned to process design and modeling of emergency department operations",
    status: "In progress",
    tools: ["Process modeling", "Input analysis", "Simulation"],
    model: "fitting",
    sections: [
      {
        heading: "Problem",
        body: [
          "The project looks at how sepsis patients move through an emergency department. The aim is to find the bottlenecks and improve the flow.",
        ],
      },
      {
        heading: "Done so far",
        list: [
          "Literature review.",
          "Review of sepsis clinical guidelines.",
          "On-site observation of the emergency department workflow.",
          "Selecting the relevant data from large hospital datasets.",
          "Input analysis for the simulation, fitting distributions to the data.",
        ],
      },
      {
        heading: "Not done yet",
        body: [
          "The process design itself. The team is still working out the solution, so there is no result to report yet.",
        ],
      },
    ],
  },
  {
    slug: "printing-queue-simulation",
    title: "Queues at self-service printing stations",
    short: "Printing queue simulation",
    summary:
      "A discrete-event simulation of self-service printing stations at a university library, built in FlexSim.",
    outcome: "In progress. The model is a two-stage queue built in FlexSim.",
    where: "NUS Simulation module group project",
    when: "Aug 2026 to present",
    role: "Simulation Analyst. I cover the limitations and impact of the model",
    status: "In progress",
    tools: ["FlexSim", "Discrete-event simulation", "Statistics"],
    model: "replications",
    sections: [
      {
        heading: "Problem",
        body: [
          "Students queue to use self-service printing stations. The project models the stations as a queueing system.",
        ],
      },
      {
        heading: "The model",
        body: [
          "The system is a two-stage queue. Stage one is login and upload. Stage two is payment and print. The model at the top of the home page has the same structure.",
        ],
      },
      {
        heading: "Methods",
        list: [
          "Input analysis with distribution fitting and goodness-of-fit tests.",
          "Output analysis with replications, a warm-up period and confidence intervals.",
        ],
      },
      {
        heading: "Where it stands",
        body: ["The project is still running, so there is no result to report yet."],
      },
    ],
  },
];

export const experience = [
  {
    when: "May 2026 to Oct 2026",
    org: "SourceSage Technologies",
    role: "Person-in-Charge, Thailand Operations (part-time). Before that, Operations Intern",
    body:
      "Ran procurement operations for the Thailand region, from purchase orders and quotation sourcing to supplier and client communication in Thai and English. Diagnosed a drop in orders and led the training that reversed it.",
    kinds: ["Analyze", "Operate", "Lead"],
  },
  {
    when: "Aug 2025 to Mar 2026",
    org: "AI Singapore",
    role: "Quality Assurance (part-time)",
    body:
      "Tested a regional large language model built for the ASEAN market for linguistic accuracy and cultural relevance. Flagged hallucinations and sent structured feedback to the engineers.",
    kinds: ["Check"],
  },
  {
    when: "Aug 2024 to Aug 2025",
    org: "NUS Raffles Hall",
    role: "Flag Vice President",
    body:
      "Ran community programs with AWWA for more than 20 volunteers. Was on the core planning team for an event with more than 280 participants. Led merchandise fundraising for the beneficiaries.",
    kinds: ["Operate", "Lead"],
  },
  {
    when: "Sep 2023 to Feb 2024",
    org: "Bolloré Logistics",
    role: "Digital Innovation Intern",
    body:
      "Built the 3D packing tool and the batch number scanner. Looked into new technology for operational bottlenecks and ran several projects at once in agile sprints, including hardware and software integration.",
    kinds: ["Analyze", "Build"],
  },
];

export const education = [
  {
    when: "Expected May 2027",
    org: "National University of Singapore",
    role: "Bachelor of Engineering (Industrial Systems Engineering & Management)",
    body:
      "Specialization in Analytics & Decision Intelligence. Modules include Operations Research, Simulation, Statistics for Engineering Applications and the Systems Design Project.",
  },
  {
    when: "Apr 2021 to Feb 2024",
    org: "Singapore Polytechnic",
    role: "Diploma in Computer Engineering",
    body: "GPA 3.76/4.00.",
  },
];

export const certifications = [
  "AWS Agentic AI Hackathon Certification, SimplifyNext, Oct 2025",
  "Certificate in Internet of Things, Singapore Polytechnic, Sep 2023",
  "Docker Fundamentals, VMware, Jul 2022",
  "Kubernetes Fundamentals, VMware, Jul 2022",
];

export const skills = [
  {
    label: "Optimization and analytics",
    items: [
      "Linear programming",
      "Discrete-event simulation",
      "Input and output analysis",
      "Statistical modeling",
      "Linear regression",
    ],
  },
  {
    label: "Programming",
    items: ["Python", "SQL", "Java", "JavaScript, HTML and CSS", "Excel VBA"],
  },
  {
    label: "Tools",
    items: ["FlexSim", "AWS", "Flask and React.js", "OpenCV and PyTorch", "Streamlit", "Figma"],
  },
  {
    label: "Languages",
    items: ["English, fluent", "Thai, fluent", "Chinese, conversational"],
  },
];

export const contact = {
  lead:
    "I am looking for full-time roles in operations, supply chain, industrial engineering and analytics. I can start after May 2027.",
};
