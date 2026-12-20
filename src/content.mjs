// All the words on the site live in this file.
// Change the text here, then run "node build.mjs" to rebuild the pages in docs/.

export const site = {
  name: "Thanawan Saefung",
  tagline: "Industrial Systems Engineering, NUS",
  description:
    "Thanawan Saefung. Final-year Industrial Systems Engineering student at NUS with a Computer Engineering diploma. Open to full-time roles in Singapore from June 2027.",
  email: "thanawans.2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/thanawansaefung",
  linkedinLabel: "linkedin.com/in/thanawansaefung",
  github: "https://github.com/thanawansaefung",
  siteUrl: "https://thanawansaefung.github.io",
  // To add a Resume link to the menu, put the PDF in src/assets/files/ and write its file name here.
  resumeFile: "",
};

export const hero = {
  kicker: "Industrial Systems Engineering, NUS · Computer Engineering diploma",
  headline: "I find what slows things down, then build the fix.",
  lead:
    "Final-year student graduating in May 2027. I have worked in procurement operations, logistics technology and AI testing. I am open to full-time roles in Singapore across operations, engineering, analytics and software.",
};

// The quick facts row under the headline
export const facts = [
  { label: "Degree", value: "BEng Industrial Systems Engineering, NUS" },
  { label: "Graduating", value: "May 2027" },
  { label: "Available", value: "Full-time from June 2027" },
  { label: "Based in", value: "Singapore" },
];

// The projects listed under the featured case, strongest first
export const workOrder = ["3d-packing-tool", "batch-number-scanner", "agentic-course-planner", "sepsis-patient-flow", "printing-queue-simulation"];

// The case featured at the top of the home page. The second one is kept in case you want to swap.
export const features = {
  "client-order-recovery": {
    title: "Bringing back orders from a logistics client in Thailand",
    meta: "SourceSage Technologies · Operations Intern · 2026",
    problem: "Orders from a logistics client in Thailand kept falling.",
    did: "I analyzed the order data in Python and found the root cause. The client treated SourceSage as one more supplier, not as a platform for long-tail purchases. So I led a training session for more than 80 of the client's staff.",
    result: "Purchase orders went from 1 to 2 per fortnight to 5 to 6 per week.",
  },
  "3d-packing-tool": {
    title: "A 3D packing tool for container loading",
    meta: "Bolloré Logistics · Digital Innovation Intern · 2023 to 2024",
    problem: "Items of different sizes had to be packed into containers within volume and weight limits.",
    did: "I built a full-stack prototype. A Python and Flask backend places the items with py3dbp, a React.js front end takes the inputs, and a Three.js view shows the packing in 3D. I added multi-box packing when the team asked for it.",
    result: "Projected to save about $8,700 a month. I presented it to senior management. It was not rolled out.",
  },
};

export const projects = [
  {
    slug: "client-order-recovery",
    title: "Why a client's orders fell and what brought them back",
    short: "Client order recovery",
    homeTitle: "Client order recovery",
    figure: "1 to 2 orders a fortnight became 5 to 6 a week",
    teaser: "Found why a logistics client in Thailand was ordering less, then led a training for more than 80 of their staff.",
    tags: "Python · Order data analysis · Client training",
    summary:
      "Orders from a logistics client in Thailand were falling. I traced the cause in the data and ran the training that fixed it.",
    outcome: "Purchase orders went from 1 to 2 per fortnight to 5 to 6 per week.",
    where: "SourceSage Technologies, Singapore",
    when: "May 2026 to Jul 2026",
    role: "Operations Intern",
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
        heading: "After the internship",
        body: [
          "I stayed on as Person-in-Charge for Thailand operations until December 2026. I ran procurement for the region from start to finish. That meant processing purchase orders, sourcing quotations and handling supplier and client communication in Thai and English.",
          "I also researched futures and physical prices and prepared bi-weekly reports for the company's price reporting business.",
        ],
      },
    ],
  },
  {
    slug: "3d-packing-tool",
    title: "A 3D packing tool for a logistics company",
    short: "3D packing tool",
    homeTitle: "3D packing tool",
    figure: "Projected savings of about $8,700 a month",
    teaser: "A full-stack prototype that packs items into containers within volume and weight limits and shows the result in 3D. Presented to senior management, not rolled out.",
    tags: "Python · Flask · py3dbp · React.js · Three.js",
    summary:
      "A full-stack web app that works out how to pack items of different sizes into containers and shows the result in 3D.",
    outcome: "Prototype projected to save about $8,700 a month.",
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Full-stack developer on this project",
    status: "Prototype",
    tools: ["Python", "Flask", "py3dbp", "React.js", "Three.js"],
    model: "packing",
    sections: [
      {
        heading: "Problem",
        body: [
          "Items of different sizes had to be packed into containers without going over the volume and weight limits.",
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
        result: "Projected to save about $8,700 a month.",
        body: [
          "I presented the prototype to senior management at B. Lab. It stayed a prototype and was not rolled out, so the savings are an estimate, not money the company saved.",
        ],
      },
    ],
  },
  {
    slug: "batch-number-scanner",
    title: "Reading batch numbers where there is no barcode",
    short: "Batch number scanner",
    homeTitle: "Batch number scanner",
    figure: "Automated a manual counting step",
    teaser: "Reads batch numbers from video for inventory that has no barcode. I benchmarked OCR engines before building it.",
    tags: "Python · OpenCV · PyTorch · EasyOCR",
    summary:
      "Some inventory had no barcode and was counted by hand. I built a scanner that reads the batch number from video.",
    outcome: "Automated a manual counting step in inbound logistics.",
    where: "Bolloré Logistics, Singapore",
    when: "Sep 2023 to Feb 2024",
    role: "Digital Innovation Intern. Developer on this project",
    status: "Prototype",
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
    homeTitle: "Agentic course planner",
    figure: "Led the team, earned the AWS Agentic AI Hackathon Certification",
    teaser: "Students type requests like \"I have CCA from 5 to 7 pm\" and the planner resolves timetable conflicts, using Claude 3.5 Sonnet on AWS Bedrock.",
    tags: "Python · AWS Bedrock · RAG · Streamlit",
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
    homeTitle: "Sepsis patient flow in an emergency department",
    figure: "Input analysis done so far",
    teaser: "A year-long project with a public healthcare group in Singapore. I work on process design and modeling. No results yet.",
    tags: "Process design · Input analysis · Distribution fitting",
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
    homeTitle: "Printing queue simulation",
    figure: "Average upload wait cut from about 44 s to about 2 s",
    teaser: "Coursework. A FlexSim model of a library's self-service printing stations. On one floor the upload station was the bottleneck.",
    tags: "FlexSim · Discrete-event simulation · Input analysis",
    summary:
      "A discrete-event simulation of a university library's self-service printing stations on two floors, built in FlexSim.",
    outcome: "The upload station was the bottleneck on one floor.",
    where: "NUS Simulation module group project",
    when: "Aug 2026 to Nov 2026",
    role: "Simulation Analyst. I built and ran the model",
    status: "Done",
    tools: ["FlexSim", "Discrete-event simulation", "Statistics"],
    model: "replications",
    sections: [
      {
        heading: "Problem",
        body: [
          "Students queue to use self-service printing stations. The project models the stations to find where students wait and what would cut that wait.",
        ],
      },
      {
        heading: "The model",
        body: [
          "Each station has an upload step, then a payment step, then a printer. One floor has a single station. The other has two, and students join the shorter queue.",
          "From the observation data I classified students as proactive or hesitant. A hesitant student waits for the previous person to finish paying before starting to upload. Of 25 students we could classify, 64% were proactive and 36% hesitant, and the model includes both.",
        ],
      },
      {
        heading: "What I did",
        list: [
          "Built and ran the model in FlexSim.",
          "Fitted distributions to the observed arrival and service times, keeping fits with a p-value above 0.05, a finite mean and no meaningful chance of negative times.",
          "Ran scenarios in the FlexSim Experimenter with 30 replications each, a one-hour warm-up and a 12-hour day.",
          "Presented the input analysis, the model and the results.",
        ],
      },
      {
        heading: "Result",
        result: "On one floor the upload station was the bottleneck. A second upload station cut the average upload wait from about 44 s to about 2 s.",
        body: ["Adding payment stations alone made almost no difference."],
      },
    ],
  },
];

export const experience = [
  {
    id: "sourcesage",
    when: "May 2026 to Dec 2026",
    org: "SourceSage Technologies",
    role: "Person-in-Charge, Thailand Operations",
    sub: "Previously Operations Intern",
    body:
      "Ran procurement operations for the Thailand region end to end, from purchase orders and quotation sourcing to supplier and client communication in Thai and English. Found why a client's orders were falling and led the training that turned it around. Also prepared bi-weekly futures and physical price reports.",
  },
  {
    id: "aisg",
    when: "Aug 2025 to Mar 2026",
    org: "AI Singapore",
    role: "Quality Assurance (part-time)",
    body:
      "Tested a regional large language model for the ASEAN market for linguistic accuracy and cultural relevance. Flagged hallucinations and sent structured feedback to engineers.",
  },
  {
    id: "raffles",
    when: "Aug 2024 to Aug 2025",
    org: "NUS Raffles Hall",
    role: "Flag Vice President",
    body:
      "Ran community programs with AWWA for 20+ volunteers. Core planning team for a 280+ participant event. Merchandise fundraising.",
  },
  {
    id: "bollore",
    when: "Sep 2023 to Feb 2024",
    org: "Bolloré Logistics",
    role: "Digital Innovation Intern",
    body:
      "Built the 3D packing tool and the batch number scanner as prototypes, and presented both to senior management. Worked in agile sprints, including hardware and software integration.",
  },
];

export const education = [
  {
    when: "Expected May 2027",
    org: "National University of Singapore",
    role: "Bachelor of Engineering (Industrial Systems Engineering and Management)",
    body: "Specialization in Analytics and Decision Intelligence.",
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

export const skills = [
  {
    label: "Optimization and analytics",
    items: ["Linear programming", "Discrete-event simulation", "Input and output analysis", "Statistical modeling", "Regression"],
  },
  {
    label: "Programming",
    items: ["Python", "SQL", "Java", "JavaScript, HTML and CSS", "Excel VBA"],
  },
  {
    label: "Tools",
    items: ["FlexSim", "AWS", "Flask", "React.js", "OpenCV", "PyTorch", "Streamlit", "Figma"],
  },
  {
    label: "Languages",
    items: ["English", "Thai", "Chinese"],
    suffix: { English: " (fluent)", Thai: " (fluent)", Chinese: " (conversational)" },
  },
];

export const contact = {
  heading: "Hiring a graduate engineer or analyst?",
  lead: "I am open to full-time roles in Singapore from June 2027. Email is the fastest way to reach me.",
};
