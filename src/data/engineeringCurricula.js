// Engineering curriculum catalog for the Areas of Study workspace.
// Subject lists are a broad planning framework; institutions may use different
// course titles, sequencing, and credit units. Verify against the student's official curriculum.

export const engineeringCurricula = {
  "Civil Engineering": {
    years: {
      "Year 1": {
        "First Semester": ["Engineering Mathematics 1", "Calculus 1", "Chemistry for Engineers", "Physics for Engineers", "Engineering Drawing", "Introduction to Civil Engineering", "Purposive Communication"],
        "Second Semester": ["Calculus 2", "Physics 2 for Engineers", "Computer Fundamentals and Programming", "Engineering Mechanics: Statics", "Materials Science", "Mathematics in the Modern World"]
      },
      "Year 2": {
        "First Semester": ["Differential Equations", "Computer-Aided Drafting", "Statics of Rigid Bodies", "Fundamentals of Surveying", "Engineering Economy", "Environmental Science"],
        "Second Semester": ["Engineering Data Analysis", "Dynamics of Rigid Bodies", "Mechanics of Deformable Bodies", "Geology for Civil Engineers", "Construction Materials and Testing"]
      },
      "Year 3": {
        "First Semester": ["Numerical Solutions to CE Problems", "Structural Theory", "Highway and Railroad Engineering", "Engineering Management", "Engineering Utilities 1", "Engineering Utilities 2"],
        "Second Semester": ["Building System Design", "Principles of Steel Design", "Principles of Reinforced/Prestressed Concrete", "Hydraulics", "Hydrology", "CE Laws, Ethics and Contracts", "CE Correlation 1"],
        "Summer": ["On-the-Job Training (OJT)"]
      },
      "Year 4": {
        "First Semester": ["Geotechnical Engineering", "Transportation Engineering", "CE Project 1", "Foundation Engineering", "Seminar and Fieldtrips", "Project Cost and Management", "Construction Cost Engineering", "Computer-Aided Drafting 2"],
        "Second Semester": ["CE Project 2", "Quantity Surveying", "Construction Method and Project Management", "CE Correlation 2", "Advanced Construction Methods and Equipment", "Database Management in Construction", "Construction Occupational Safety and Health"]
      }
    }
  },
  "Mechanical Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "General Chemistry for Engineers", "Engineering Drawing", "Introduction to Mechanical Engineering"], "Second Semester": ["Calculus 2", "Physics for Engineers", "Computer Programming", "Engineering Mechanics: Statics"] },
      "Year 2": { "First Semester": ["Differential Equations", "Engineering Mechanics: Dynamics", "Mechanics of Materials", "Thermodynamics 1"], "Second Semester": ["Fluid Mechanics", "Thermodynamics 2", "Engineering Materials", "Electrical Engineering Fundamentals"] },
      "Year 3": { "First Semester": ["Heat Transfer", "Machine Design 1", "Manufacturing Processes", "Applied Mathematics"], "Second Semester": ["Machine Design 2", "Refrigeration and Air Conditioning", "Instrumentation and Control", "Power Plant Engineering"] },
      "Year 4": { "First Semester": ["Mechanical Engineering Design", "Mechanical Systems Laboratory", "Engineering Management", "ME Laws and Ethics"], "Second Semester": ["ME Design Project", "Plant Engineering", "ME Comprehensive Review", "Professional Practice"] }
    }
  },
  "Electrical Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "Chemistry for Engineers", "Physics for Engineers", "Introduction to Electrical Engineering"], "Second Semester": ["Calculus 2", "Computer Programming", "Engineering Drawing", "Engineering Mechanics"] },
      "Year 2": { "First Semester": ["Differential Equations", "Circuit Theory 1", "Electromagnetics", "Electrical Materials"], "Second Semester": ["Circuit Theory 2", "Electronic Devices", "Electrical Measurements", "Engineering Data Analysis"] },
      "Year 3": { "First Semester": ["Electrical Machines 1", "Power Systems 1", "Signals and Systems", "Control Systems"], "Second Semester": ["Electrical Machines 2", "Power Systems 2", "Power Electronics", "Electrical Design and Illumination"] },
      "Year 4": { "First Semester": ["Electrical System Protection", "Power System Analysis", "EE Design Project", "EE Laws and Ethics"], "Second Semester": ["Electrical Engineering Practice", "EE Comprehensive Review", "Professional Practice", "Engineering Management"] }
    }
  },
  "Electronics Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "General Chemistry", "Physics for Engineers", "Introduction to Electronics Engineering"], "Second Semester": ["Calculus 2", "Programming Fundamentals", "Engineering Drawing", "Basic Electrical Circuits"] },
      "Year 2": { "First Semester": ["Differential Equations", "Electronic Devices and Circuits", "Digital Logic Design", "Circuit Analysis"], "Second Semester": ["Electronic Circuits 2", "Signals and Systems", "Electromagnetics", "Electronic Measurements"] },
      "Year 3": { "First Semester": ["Microprocessor Systems", "Communication Systems", "Control Systems", "Feedback and Instrumentation"], "Second Semester": ["Data Communications", "Network Fundamentals", "Digital Signal Processing", "Embedded Systems"] },
      "Year 4": { "First Semester": ["EC Design Project", "Electronics Systems Design", "EC Laws and Ethics", "Technopreneurship"], "Second Semester": ["Electronics Engineering Practice", "EC Comprehensive Review", "Professional Practice", "Engineering Management"] }
    }
  },
  "Computer Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "Computer Programming 1", "Introduction to Computer Engineering", "Physics for Engineers"], "Second Semester": ["Calculus 2", "Object-Oriented Programming", "Basic Electrical Circuits", "Discrete Mathematics"] },
      "Year 2": { "First Semester": ["Data Structures and Algorithms", "Digital Logic Design", "Computer Organization", "Differential Equations"], "Second Semester": ["Microprocessors", "Computer Networks", "Database Systems", "Electronics 1"] },
      "Year 3": { "First Semester": ["Operating Systems", "Embedded Systems", "Computer Architecture", "Software Design"], "Second Semester": ["Computer Security", "Digital Signal Processing", "Systems Administration", "CpE Research Methods"] },
      "Year 4": { "First Semester": ["CpE Capstone Project 1", "Technopreneurship", "CpE Laws and Ethics", "Systems Integration"], "Second Semester": ["CpE Capstone Project 2", "Professional Practice", "CpE Comprehensive Review", "Industry Internship"] }
    }
  },
  "Chemical Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "General Chemistry", "Physics for Engineers", "Introduction to Chemical Engineering"], "Second Semester": ["Calculus 2", "Organic Chemistry", "Computer Programming", "Engineering Drawing"] },
      "Year 2": { "First Semester": ["Differential Equations", "Chemical Engineering Thermodynamics 1", "Material and Energy Balances", "Physical Chemistry"], "Second Semester": ["Chemical Engineering Thermodynamics 2", "Fluid Mechanics", "Analytical Chemistry", "Chemical Engineering Calculations"] },
      "Year 3": { "First Semester": ["Heat and Mass Transfer", "Chemical Reaction Engineering", "Separation Processes 1", "Process Instrumentation"], "Second Semester": ["Separation Processes 2", "Process Control", "Chemical Engineering Laboratory", "Plant Design"] },
      "Year 4": { "First Semester": ["Process Design", "Chemical Engineering Economics", "ChE Research Project", "Safety and Loss Prevention"], "Second Semester": ["ChE Design Project", "Professional Practice", "ChE Comprehensive Review", "Environmental and Process Regulations"] }
    }
  },
  "Industrial Engineering": {
    years: {
      "Year 1": { "First Semester": ["Calculus 1", "General Chemistry", "Introduction to Industrial Engineering", "Engineering Drawing"], "Second Semester": ["Calculus 2", "Physics for Engineers", "Computer Programming", "Engineering Mechanics"] },
      "Year 2": { "First Semester": ["Engineering Statistics", "Work Study", "Engineering Economy", "Operations Research 1"], "Second Semester": ["Operations Research 2", "Manufacturing Processes", "Ergonomics", "Quality Engineering"] },
      "Year 3": { "First Semester": ["Production Planning and Control", "Facilities Planning", "Systems Simulation", "Methods Engineering"], "Second Semester": ["Supply Chain Management", "Quality Management", "Human Factors Engineering", "Project Management"] },
      "Year 4": { "First Semester": ["IE Design Project 1", "Systems Engineering", "Engineering Management", "IE Laws and Ethics"], "Second Semester": ["IE Design Project 2", "Professional Practice", "IE Comprehensive Review", "Industry Internship"] }
    }
  }
};

export const lessonBlueprint = {
  requiredSections: [
    "Subject overview", "Topic overview", "Learning objectives",
    "Detailed textbook-style explanation", "Key concepts and principles",
    "Governing formulas with variable definitions and SI units",
    "Step-by-step derivation where applicable",
    "Worked example with complete solution and unit checks",
    "Practice exercises", "Answer key with explanations",
    "Reviewer and summary", "Interactive quiz", "References and further reading"
  ],
  qualityRules: [
    "Explain why and when a principle applies; do not provide definitions alone.",
    "Show assumptions, free-body diagrams or process sketches when relevant.",
    "Keep units consistent and verify dimensional correctness.",
    "Use original worked examples and explain every calculation step.",
    "Identify code, standard, and jurisdiction limits; never imply an example is a certified design.",
    "Avoid repeating the same generic lesson across unrelated subjects."
  ]
};

export const getEngineeringSubjects = (field, year, semester) =>
  engineeringCurricula[field]?.years?.[year]?.[semester] ?? [];
