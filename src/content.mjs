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
    "At SourceSage I found why a client in Thailand was ordering less and trained their staff. Later I negotiated a recurring order they asked for. Monthly margin for the region grew to about 49 times its average before I joined. I am looking for full-time roles in Singapore from June 2027 in operations, supply chain, industrial engineering, analytics and software.",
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
  lead: "Two steps drove it. First I found why a client was ordering less and trained their staff. Then I took over the region and negotiated a recurring order.",
  steps: [
    // The order increase (1 or 2 a fortnight to 5 or 6 a week) appears ONLY here on the whole site.
    // Do not repeat it in a project row, a case page or the experience block.
    {
      when: "May to Jul 2026",
      role: "Operations Intern",
      title: "Found why orders were falling",
      body:
        "Orders from a client in Thailand kept dropping. I analyzed the order data in Python and found a positioning problem. They saw SourceSage as one more supplier to ask for quotes, not as a platform for their many small purchases. So I led a training session for more than 80 of their staff on using it that way.",
      before: ["1 or 2", "orders a fortnight"],
      after: ["5 or 6", "orders a week"],
    },
    {
      when: "Aug to Dec 2026",
      role: "Person-in-Charge, Thailand Operations",
      title: "Negotiated a recurring order",
      body:
        "I ran the region's procurement end to end, from purchase orders to quotes, in Thai and English. When the client asked for a recurring order from one of our suppliers, I negotiated it and set up the procurement process behind it.",
      stat: ["About 49x", "October margin, against the average month before I joined"],
    },
  ],
  honest: "The client asked for the recurring order. My part was the negotiation and the setup.",
};

// The project list on the home page and the "Next project" links. Newest first, by start date.
// The dissertation leads the list and carries featured: true so it can be styled as the top pick.
// It started in Aug 2026, the same month as the sepsis project, so the list still runs newest first.
export const workOrder = [
  "ai-rd-teams-dissertation",
  "sepsis-patient-flow",
  "printing-queue-simulation",
  "client-order-recovery",
  "agentic-course-planner",
  "3d-packing-tool",
  "batch-number-scanner",
];

export const projects = [
  {
    slug: "ai-rd-teams-dissertation",
    year: "2026",
    // Featured at the top of the Projects list.
    featured: true,
    icon: "teams",
    title: "Has generative AI shrunk R&D teams? Evidence from inventor teams on IT patents",
    short: "Generative AI and R&D team size",
    homeTitle: "Testing whether generative AI is shrinking R&D teams",
    figure: "A difference-in-differences study of IT patents from 2017 to 2024. Design done, no results yet",
    teaser:
      "My solo final-year dissertation asks whether inventor teams on IT patents have become smaller since generative AI arrived, in work that is more exposed to AI. I set the research question and designed the method, which compares team size before and after 2023 across fields with high and low AI exposure.",
    tags: "Difference-in-differences · Event study · Patent data · AI exposure scoring",
    summary:
      "My final-year BEng dissertation at NUS, written on my own. It asks whether inventor teams on IT patents have become smaller since generative AI arrived, in work that is more exposed to AI.",
    callout: {
      label: "Where it stands",
      text: "In progress. The literature review, research question, hypotheses, method design and progress report are done. There are no results yet.",
    },
    where: "NUS final-year BEng dissertation",
    when: "Aug 2026 to present",
    role: "Sole author, supervised by an NUS faculty member",
    status: "In progress",
    tools: ["Difference-in-differences", "Event study design", "PatentsView patent data", "Task-based AI exposure scoring"],
    // A static diagram of the study design. It has no script.
    model: "study",
    sections: [
      {
        heading: "The question",
        body: [
          "Generative AI arrived in late 2022. Research by Hoffmann and colleagues showed it can reduce how much people collaborate, and suggested it could flatten firms, but did not test that directly.",
          "I want to know if the effect shows up inside firms as smaller R&D teams. So the question is whether inventor teams on IT patents have become smaller since then, in work that is more exposed to AI.",
        ],
      },
      {
        heading: "Key design choices",
        list: [
          "I measure teams through patents, not headcount. Firm headcount is a weak signal because firms keep opening new roles. The inventors listed on a patent show the team that actually did the work.",
          "I measure exposure to AI, not adoption. Few firms report how much they use AI, so I score how exposed the work itself is instead.",
          "I fix the exposure measure before generative AI arrived. Each field's score comes from its 2017 to 2021 patents, so later changes cannot shape it.",
          "I plan for the biggest threat to the result. Firms that cut staff, or that already used a lot of AI before 2022, could bias the comparison. Firm controls and an instrumental variable approach are in the plan to deal with this.",
        ],
      },
      {
        heading: "Data and exposure score",
        body: [
          "The study uses published patent applications from PatentsView, with priority years from 2017 to 2024, filed by US-listed public IT firms. Team size is the number of inventors on each patent.",
          "Each patent gets an AI exposure score by matching its abstract to task-level ratings of how exposed that work is to AI. The scoring follows the task-based exposure methods of Felten, Eloundou and Webb.",
        ],
      },
      {
        heading: "The method",
        list: [
          "A difference-in-differences design compares team size before and after 2023 in fields with high and low AI exposure.",
          "An event study with 2022 as the reference year will show how the gap between the two groups moves year by year.",
          "Robustness checks will rerun the comparison with log team size and with Poisson models.",
        ],
      },
    ],
  },

  {
    slug: "sepsis-patient-flow",
    year: "2026",
    icon: "flow",
    title: "Modeling sepsis patient flow in an emergency department",
    short: "Sepsis patient flow",
    homeTitle: "Modeling sepsis patient flow in an emergency department",
    figure: "Input analysis done. Process design comes next",
    teaser:
      "A year-long project with a public healthcare group in Singapore to find where sepsis patients get held up in the emergency department. Our team has observed the department on site and fitted distributions to hospital data as inputs for the simulation. I am assigned to the process design, which comes next.",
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
          "The project models how sepsis patients move through an emergency department. The aim is to find where they get held up and improve the flow.",
        ],
      },
      {
        heading: "Done so far",
        list: [
          "We reviewed the research and the sepsis clinical guidelines to learn how sepsis care should move through the department.",
          "We observed the emergency department on site to see how the workflow runs in practice.",
          "A site visit showed us how the hospital structures its data. We then selected the data that matters for sepsis flow from large hospital datasets.",
          "We fitted probability distributions to that data. These are the inputs the simulation will run on.",
        ],
      },
      {
        heading: "Next",
        body: [
          "The process design comes next, and I am assigned to it. The team is still discussing the solution, so there are no results yet.",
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
          "I built the model in FlexSim, including how proactive and hesitant students behave at the stations and the assumptions behind it.",
          "I fitted distributions to the observed arrival, upload, payment and printing times. I kept the best-ranked fit only if it had a p-value above 0.05, a finite mean and almost no chance of a negative time.",
          "I ran each scenario 30 times in the FlexSim Experimenter, with a one-hour warm-up and a 12-hour day to match a full weekday. Every result is reported with a 95% confidence interval.",
          "When the Experimenter would not add stations, I traced it to a parameter reference error and fixed it so the scenarios could run.",
          "I presented the input analysis, the model and the results to close the project.",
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
    figure: "Found the root cause in the order data and trained more than 80 client staff",
    teaser:
      "I analyzed the order data in Python and traced the drop to how the client saw us, as one more supplier to ask for quotes. I trained more than 80 of their staff to use us as a platform instead. Later I ran procurement for the region and negotiated a recurring order the client had asked for.",
    tags: "Python · Order data analysis · Procurement operations",
    summary:
      "A client in Thailand was ordering less. I found the cause in the order data and trained more than 80 of their staff. Later I ran procurement for the region and negotiated a recurring order the client asked for.",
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
          "Orders from the Thailand region kept falling during my internship.",
        ],
      },
      {
        heading: "What I found",
        body: [
          "I analyzed the order and revenue data in Python, in Jupyter notebooks. The cause was positioning. The client treated SourceSage as one more supplier and kept asking for quotes. They were not using it as a platform for their many small purchases.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "The fix was to change how the client used us. I led a training session for more than 80 of their staff. It showed how the platform brings e-commerce and marketplace suppliers into one place, so they could treat it as a platform and not as a supplier to quote.",
        ],
      },
      {
        heading: "Running the region",
        list: [
          "From August I ran procurement for the Thailand region end to end as Person-in-Charge. That covered purchase orders, quotation sourcing, and supplier and client communication in Thai and English.",
          "The client asked for a recurring order from one of our suppliers. I negotiated it with the supplier and set up the procurement process to run it.",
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
          "I led the team and built the modular Python backend, with an agentic workflow running on Claude 3.5 Sonnet through AWS Bedrock.",
          "I built a retrieval-augmented generation (RAG) pipeline over JSON module data, so the planner answers from real module information and not from the model's memory.",
          "I built the Streamlit app. It takes a plain request such as \"I have CCA from 5 to 7 pm\" and resolves the timetable clashes.",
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
          "I built the packing logic in a modular Flask and Python backend, using the py3dbp library to place items of different sizes under volume and weight limits.",
          "I built a React.js front end for entering items and managing the data, and a Three.js view that shows the packed container in 3D in real time.",
          "I added multi-box packing after it was requested.",
          "I ran the project in agile sprints with regular meetings with my supervisor, then presented the prototype to senior management.",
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
          "I came up with the idea for the scanner and built it to automate that manual count.",
          "I benchmarked several OCR engines against each other, then settled on a custom approach that worked in warehouse conditions.",
          "I built an OpenCV pipeline that steadies and cleans up each video frame, so the text can be read even when the video is blurry or the item is moving.",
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
      "Ran procurement for the Thailand region end to end, from purchase orders and quotation sourcing to supplier and client communication in Thai and English. Traced a client's falling orders to a positioning problem and trained more than 80 of their staff. Negotiated a recurring order the client asked for and set up its procurement. Monthly margin for the region grew to about 49 times its average before I joined.",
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
      "Built two prototypes, a 3D packing tool projected to save about $8,700 a month and a scanner that reads batch numbers on inventory with no barcode. Presented both to senior management. Ran several projects at once in agile sprints, including hardware and software integration.",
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
