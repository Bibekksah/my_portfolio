import { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  personal: {
    fullName: "Bibek Kumar Sah",
    designation: "Artificial Intelligence & Machine Learning Engineer",
    subDesignation: "Python Developer • Computer Vision & NLP • Systems Engineering",
    educationHeadline: "B.Tech in Artificial Intelligence & Machine Learning (SVCET)",
    expectedGraduation: "2027",
    location: "Chittoor, India / Nepal",
    primaryHeadline: "BUILDING INTELLIGENCE. ENGINEERING THE FUTURE.",
    heroSubtitle: "Transforming complex ideas into resilient, production-ready intelligent systems. Specializing in computer vision, OCR document intelligence, NLP verification engines, and high-performance desktop telemetry.",
    bioOverview: "Final-year B.Tech undergraduate in Artificial Intelligence and Machine Learning with hands-on engineering experience in Python, PyTorch, NLP verification engines, OpenCV, and C++/Qt6 desktop systems. I focus on bridging the gap between theoretical machine learning models and deterministic, low-latency applications that solve high-stakes challenges.",
    philosophyQuote: "Technology becomes meaningful when ideas are transformed into working solutions. I build with curiosity, rigorous experimentation, and an uncompromising commitment to engineering reliability.",
    availabilityStatus: "Available for High-Impact AI/ML & Engineering Roles",
    contactEmail: "bibek98sah@gmail.com",
    contactPhone: "+91 9792245762",
    githubUrl: "https://github.com/Bibekksah",
    linkedinUrl: "https://www.linkedin.com/in/bibekkumarsah/",
    xUrl: "https://x.com/Bibek_Kumar_Sah",
    resumePdfPath: "/resume/Bibek_Kumar_Sah.pdf",
    profilePhotoPath: "/images/profile-noir.jpg"
  },

  narrative: {
    past: "Explored software fundamentals, C++ systems programming, and algorithmic foundations. Built a complete 5-machine SCADA factory telemetry dashboard with live Qt Charts and SQLite authentication, alongside statistical machine learning classification pipelines.",
    present: "Architecting deep learning pipelines for medical document OCR (Doctor's Handwritten Prescription Recognition system), fine-tuning recognition models on clinical datasets, and developing NLP citation verification microservices using FastAPI.",
    future: "Aiming to build and deploy scalable, fault-tolerant AI/ML systems in production environments. Keen to advance into computer vision, multimodal document intelligence, agentic LLM workflows, and low-latency edge deployment with ONNX Runtime.",
    principles: [
      {
        title: "Evidence Over Assumption",
        explanation: "Every model architecture, feature representation, and architectural choice must be validated through rigorous benchmark metrics rather than superficial hype."
      },
      {
        title: "Full-Lifecycle Ownership",
        explanation: "True engineering extends beyond training a model in a notebook. It encompasses data curation, preprocessing, inference latency optimization, containerization, and clean API integration."
      },
      {
        title: "Systemic Reliability",
        explanation: "Whether processing handwritten medical records or industrial SCADA machine telemetry, failure is not an option. Systems require deterministic fallbacks, schema validation, and defensive error handling."
      },
      {
        title: "Curiosity & Continuous Experimentation",
        explanation: "AI moves at an exponential rate. Sustained growth requires continuous exploration of state-of-the-art literature, hands-on prototyping, and learning in public through open source."
      }
    ]
  },

  projects: [
    {
      id: "prescription-ai",
      slug: "prescription-ai",
      title: "AI-Based Handwritten Medical Prescription Recognition & Verification System",
      category: "Deep Learning • Computer Vision • Medical NLP",
      featured: true,
      status: "In Active R&D",
      shortDescription: "An end-to-end computer vision and NLP system that ingests noisy handwritten prescription scans, isolates medication segments, recognizes illegible doctor handwriting, and verifies medicines against reference pharmacological databases.",
      problemStatement: "Illegible medical prescriptions cause thousands of drug dispensation errors every year worldwide. General-purpose OCR systems fail completely when confronted with rapid medical cursive, irregular line spacing, ink bleeding, and non-standard abbreviations.",
      objectives: [
        "Construct an adaptive computer vision preprocessing pipeline for contrast enhancement, skew correction, and handwriting contour segmentation.",
        "Fine-tune deep OCR models (PaddleOCR / PyTorch architectures) on clinical handwriting benchmarks including Doctor's Handwritten Prescription BD and Mendeley datasets.",
        "Implement algorithmic medicine-name verification using Levenshtein distance and phonetic matching against standard drug databases.",
        "Containerize the inference engine inside Docker and expose asynchronous prediction endpoints via a high-performance FastAPI service."
      ],
      technicalApproach: "Engineered a multi-phase pipeline decoupling physical image enhancement from neural text sequence decoding and semantic post-verification. OpenCV filters isolate text regions and normalize lighting; a fine-tuned PaddleOCR / PyTorch engine performs text line recognition; and a phonetic verification algorithm resolves ambiguous OCR tokens against a reference pharmacological catalog.",
      architectureSteps: [
        {
          step: "01",
          title: "Image Normalization & Preprocessing",
          description: "Adaptive thresholding, bilateral noise filtering, morphological contour analysis, and perspective unwarping."
        },
        {
          step: "02",
          title: "Handwritten Text Line Detection",
          description: "Bounding box localization of medication lines, dosage annotations, and doctor signatures."
        },
        {
          step: "03",
          title: "Neural OCR Sequence Decoding",
          description: "Fine-tuned PaddleOCR / CRNN sequence model with CTC loss predicting raw character sequences."
        },
        {
          step: "04",
          title: "Pharmacological Database Cross-Verification",
          description: "Fuzzy string matching, phonetic indexing, and confidence scoring against reference drug directories."
        },
        {
          step: "05",
          title: "Asynchronous Microservice Inference",
          description: "FastAPI REST API endpoints (/predict, /verify) packaged with ONNX Runtime and Docker containerization."
        }
      ],
      technologies: ["Python", "PyTorch", "PaddleOCR", "OpenCV", "FastAPI", "ONNX", "Docker", "Alembic", "SQLite", "PostgreSQL"],
      implementationDetails: [
        "Curated and preprocessed multi-source clinical datasets including Doctor's Handwritten Prescription BD and Mendeley datasets.",
        "Implemented OpenCV automated grayscale binarization with morphological closing to bridge broken pen strokes.",
        "Engineered fuzzy medicine lookup with configurable confidence thresholds to prevent false positive drug substitutions.",
        "Structured repository with clean Alembic database migrations, pytest validation suites, and Dockerfile packaging."
      ],
      resultsAndMetrics: [
        "Successfully processes multi-line prescription images through automated pipeline.",
        "Achieved rapid inference turnaround utilizing ONNX export optimizations.",
        "Identified key error modes across doctor handwriting variations to drive ongoing model fine-tuning."
      ],
      challengesAndLearnings: [
        "Severe cursive variance: Handled by aggressive data augmentation and contrast normalization.",
        "Drug name collision: Mitigated by combining Levenshtein distance with dosage context checking.",
        "Ongoing engineering focus: Scaling dataset size and refining model calibration for ambiguous prescription tokens."
      ],
      githubUrl: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription"
    },
    {
      id: "scada-system",
      slug: "scada-system",
      title: "SCADA Factory Telemetry & Industrial Monitoring System",
      category: "Systems Engineering • C++ / Qt6 • IoT Telemetry",
      featured: true,
      status: "Completed",
      shortDescription: "A mission-critical C++/Qt6 desktop industrial application monitoring 5 simulated factory machines in real time with dynamic live trend charts, multi-source telemetry, automated trip alarms, and SQLite-backed role authentication.",
      problemStatement: "Manufacturing facilities require deterministic, low-latency telemetry monitoring of thermal loads, pressure, and electrical power consumption, with fail-safe visual and audio trip alarms to prevent catastrophic machine breakdown.",
      objectives: [
        "Develop a high-performance cross-platform desktop UI using C++ and Qt6 (Qt Charts, QLineSeries, Qt Designer).",
        "Aggregate telemetry from 5 distinct data streams: simulated sensor dynamics, host hardware metrics, Android telemetry via USB/ADB, historical SQL datasets, and Bluetooth device streams.",
        "Implement threshold trip alarms with visual state color transitions, audio buzzer alerts, and automated emergency safety shutdown logic.",
        "Enforce Role-Based Access Control (Admin vs. Operator) backed by SQLite, user management, and complete operational audit logs."
      ],
      technicalApproach: "Engineered with modular object-oriented C++ classes (`MachineService`, `Database`, `AdminDialog`, `LoginDialog`) linked via CMake on Linux (Ubuntu). Leveraged Qt's signal-and-slot architecture to guarantee non-blocking UI rendering while ingesting multi-frequency telemetry streams.",
      architectureSteps: [
        {
          step: "01",
          title: "Multi-Source Telemetry Ingestion",
          description: "Asynchronous pollers collect telemetry from simulated physics models, host CPU metrics, and ADB Android sensors."
        },
        {
          step: "02",
          title: "Real-Time Trend Rendering",
          description: "Qt Charts QChartView and QLineSeries plotting continuous thermal, pressure, and power curves."
        },
        {
          step: "03",
          title: "Alarm Trip & Emergency Logic",
          description: "Deterministic evaluation of trip thresholds triggering audio alerts, visual warnings, and automated emergency cutoffs."
        },
        {
          step: "04",
          title: "RBAC Security & State Persistence",
          description: "SQLite-backed credentials with encrypted passwords, session timeout, machine state persistence, and audit logging."
        }
      ],
      technologies: ["C++", "Qt6", "Qt Designer", "Qt Charts", "Qt SQL", "SQLite", "CMake", "Linux (Ubuntu)", "ADB"],
      implementationDetails: [
        "Constructed custom QLineSeries visual charts updating smoothly at 60 FPS without memory leaks or UI freezing.",
        "Integrated Linux hardware statistics and Android Debug Bridge (ADB) device metrics directly into telemetry pipelines.",
        "Built interactive operator controls: Start, Stop, Clear, Reset, and Acknowledge Alarm with full permission barriers.",
        "Implemented SQLite schema with user blocking/unblocking, administrative elevation, and secure session management."
      ],
      resultsAndMetrics: [
        "Seamless zero-lag telemetry rendering across 5 continuous machine channels on Ubuntu Linux.",
        "Sub-millisecond alarm trip response upon exceeding critical temperature/pressure thresholds.",
        "Comprehensive CMake build configuration enabling portable desktop deployment."
      ],
      challengesAndLearnings: [
        "Managing multi-threaded UI responsiveness under high-frequency telemetry without race conditions.",
        "Designing intuitive operator workflows that clearly separate informational alerts from emergency trips."
      ],
      githubUrl: "https://github.com/Bibekksah/SCADA_System"
    },
    {
      id: "ai-citation-verification",
      slug: "ai-citation-verification",
      title: "AI Citation Verification MVP (NLP Engine)",
      category: "Natural Language Processing • Automated Fact-Checking",
      featured: true,
      status: "Completed",
      shortDescription: "A modular NLP pipeline engineered to verify claims in AI-generated content, validating active source URLs, evaluating factual veracity, and computing composite reliability trust scores via FastAPI.",
      problemStatement: "Large Language Models frequently hallucinate citations, cite nonexistent URLs, or misattribute facts to credible sources, leading to severe misinformation risks in academic and professional contexts.",
      objectives: [
        "Decompose arbitrary input paragraphs into atomic, testable propositional claims using NLP sentence parsing.",
        "Extract, parse, and validate citation URLs against live HTTP status codes and domain credibility heuristics.",
        "Calculate semantic text similarity between claimed statements and source reference text.",
        "Compute an explainable Trust Score (0–100%) and expose via an asynchronous FastAPI POST /verify endpoint."
      ],
      technicalApproach: "Engineered a pipeline with independent stages for claim extraction, citation parsing, URL liveness verification, semantic factual verification, and composite scoring. Exposes structured JSON payloads with per-claim breakdown and source confidence.",
      architectureSteps: [
        {
          step: "01",
          title: "Claim Decomposition",
          description: "Rule-based and transformer-assisted sentence tokenization isolating atomic factual assertions."
        },
        {
          step: "02",
          title: "Citation & Reference Extraction",
          description: "Regex and semantic pattern matching identifying bracketed references, footnotes, and embedded hyperlinks."
        },
        {
          step: "03",
          title: "Liveness & Authenticity Validation",
          description: "Asynchronous HTTP HEAD/GET probes verifying URL existence, SSL certificates, and server responses."
        },
        {
          step: "04",
          title: "Factual Trust Scoring",
          description: "Similarity metrics quantifying semantic alignment between the claim and the referenced webpage content."
        }
      ],
      technologies: ["Python", "FastAPI", "NLP", "NLTK", "Regex", "REST APIs", "Git", "GitHub"],
      implementationDetails: [
        "Constructed modular Python classes for claim extraction, URL checking, and multi-factor scoring.",
        "Implemented FastAPI POST /verify endpoint with strict Pydantic request/response schema validation.",
        "Authored end-to-end integration workflows and managed Git versioning with conflict-free branching."
      ],
      resultsAndMetrics: [
        "Instant verification of claims and source links with clear trust score breakdown.",
        "Detection and flagging of dead or fabricated citation links before content dissemination."
      ],
      challengesAndLearnings: [
        "Handling complex sentence structures with compound clauses: Resolved via sentence simplification logic.",
        "Rate-limiting and anti-scraping on external URLs: Implemented asynchronous timeouts and defensive headers."
      ],
      githubUrl: "https://github.com/Bibekksah"
    },
    {
      id: "spam-email-classifier",
      slug: "spam-email-classifier",
      title: "Machine Learning Spam Email Classifier & NLP Suite",
      category: "Machine Learning • Applied NLP • Supervised Learning",
      featured: false,
      status: "Completed",
      shortDescription: "A comprehensive machine learning text classification system comparing multiple supervised learning algorithms on email corpora with custom NLP preprocessing, TF-IDF n-gram vectorization, and CLI inference.",
      problemStatement: "Email communication is plagued by spam, phishing, and malicious solicitations. Traditional heuristic filters fail to adapt to evolving vocabulary and adversarial text formatting.",
      objectives: [
        "Implement a rigorous NLP preprocessing pipeline (tokenization, stopword filtering, Porter stemming, lowercase normalization).",
        "Extract unigram and bigram features using Term Frequency-Inverse Document Frequency (TF-IDF).",
        "Train and benchmark 4 distinct algorithms: Multinomial Naive Bayes, Logistic Regression, Support Vector Machine (SVM), and Random Forest.",
        "Deliver interactive command-line inference with real-time probability estimates."
      ],
      technicalApproach: "Engineered clean Python modules separating data loading (`dataset_utils.py`), training and benchmarking (`train.py`), configuration (`config.py`), and inference (`predict.py`). Output confusion matrices and classification reports for exhaustive evaluation.",
      architectureSteps: [
        {
          step: "01",
          title: "Text Cleansing & Tokenization",
          description: "Regex cleansing, punctuation stripping, stopword removal, and Porter Stemmer morphological reduction."
        },
        {
          step: "02",
          title: "TF-IDF Vector Space Modeling",
          description: "Sparse matrix transformation capturing unigram and bigram word importance weights."
        },
        {
          step: "03",
          title: "Multi-Model Benchmarking",
          description: "Comparative training across Multinomial Naive Bayes, Logistic Regression, SVM, and Random Forest."
        },
        {
          step: "04",
          title: "Evaluation & Serialized Inference",
          description: "Model persistence via pickle and interactive real-time CLI prediction on raw user messages."
        }
      ],
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "NLTK", "Matplotlib"],
      implementationDetails: [
        "Systematic comparison of Precision, Recall, and F1-score across all 4 candidate models.",
        "Serialized trained estimators and TF-IDF vocabulary for instant zero-overhead inference.",
        "Provided interactive CLI with color-coded classification output and confidence values."
      ],
      resultsAndMetrics: [
        "High classification accuracy and balanced F1-score across spam and ham categories.",
        "Near-instantaneous inference on novel email text with minimal CPU overhead."
      ],
      challengesAndLearnings: [
        "Addressing class imbalance in email datasets to avoid bias toward majority ham classes.",
        "Balancing bigram vocabulary explosion with inference memory constraints."
      ],
      githubUrl: "https://github.com/Bibekksah/Spam_email_find"
    },
    {
      id: "credit-risk-scoring",
      slug: "credit-risk-scoring",
      title: "Credit Scoring & Predictive Risk Modeling Engine",
      category: "Predictive Analytics • Financial Machine Learning",
      featured: false,
      status: "Completed",
      shortDescription: "A statistical machine learning workflow for borrower credit risk assessment and default probability estimation based on structured financial datasets.",
      problemStatement: "Financial institutions require data-driven, objective risk scoring models to evaluate loan default probabilities while minimizing credit underwriting losses.",
      objectives: [
        "Perform exploratory data analysis on borrower demographic, income, and debt-to-income features.",
        "Handle missing values, perform outlier treatment, and apply standard feature scaling.",
        "Train and evaluate supervised classification models evaluating borrower creditworthiness.",
        "Analyze ROC-AUC curves and confusion matrices to minimize costly false negatives."
      ],
      technicalApproach: "Structured exploratory workflow inside Jupyter Notebook implementing end-to-end data pipelines from data cleaning and correlation analysis to model evaluation and feature importance inspection.",
      architectureSteps: [
        {
          step: "01",
          title: "Data Ingestion & Cleaning",
          description: "Handling missing records, outlier detection, and categorical one-hot encoding."
        },
        {
          step: "02",
          title: "Exploratory Statistical Analysis",
          description: "Correlation matrices, risk distribution histograms, and borrower solvency analysis."
        },
        {
          step: "03",
          title: "Supervised Risk Classification",
          description: "Training predictive classifiers to output calibrated borrower default probabilities."
        }
      ],
      technologies: ["Python", "Jupyter Notebook", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
      implementationDetails: [
        "Conducted in-depth feature correlation analysis identifying key default risk indicators.",
        "Applied balanced cross-validation to maintain model generalization across demographic strata."
      ],
      resultsAndMetrics: [
        "Effective discrimination between low-risk and high-default loan applicants.",
        "Clear visualization of feature importance drivers for financial interpretability."
      ],
      challengesAndLearnings: [
        "Tackling skewed financial distributions with robust scaling transformations.",
        "Ensuring decision boundaries remain interpretable for regulatory compliance."
      ],
      githubUrl: "https://github.com/Bibekksah/creadit_scoring"
    }
  ],

  skillCategories: [
    {
      title: "Programming Languages",
      description: "Core languages used for systems engineering, machine learning pipelines, and backend microservices.",
      skills: [
        { name: "Python", level: "Core Expertise", highlight: true },
        { name: "C++ (Modern / Qt6)", level: "Production Deployed", highlight: true },
        { name: "C", level: "Applied Research" },
        { name: "SQL", level: "Core Expertise", highlight: true },
        { name: "TypeScript / JavaScript", level: "Applied Research" }
      ]
    },
    {
      title: "AI, Machine Learning & Computer Vision",
      description: "Mathematical modeling, neural architectures, document intelligence, and statistical learning.",
      skills: [
        { name: "Deep Learning (PyTorch)", level: "Core Expertise", highlight: true },
        { name: "Computer Vision (OpenCV)", level: "Core Expertise", highlight: true },
        { name: "OCR & Document AI (PaddleOCR)", level: "Core Expertise", highlight: true },
        { name: "Natural Language Processing (NLP)", level: "Core Expertise", highlight: true },
        { name: "Supervised & Unsupervised Learning", level: "Core Expertise" },
        { name: "Model Evaluation & Metrics", level: "Core Expertise" },
        { name: "Data Preprocessing & Augmentation", level: "Core Expertise" }
      ]
    },
    {
      title: "Generative AI & Agentic Workflows",
      description: "Exploration of prompt engineering, automated fact-checking, and intelligent automation systems.",
      skills: [
        { name: "Large Language Models (LLMs)", level: "Active Exploration", highlight: true },
        { name: "Citation & Claim Extraction", level: "Production Deployed", highlight: true },
        { name: "AI Agents (UiPath Workshop)", level: "Applied Research" },
        { name: "Factual Verification & Trust Scoring", level: "Production Deployed" }
      ]
    },
    {
      title: "Backend, APIs & Application Development",
      description: "Constructing robust REST microservices, asynchronous APIs, and native desktop systems.",
      skills: [
        { name: "FastAPI", level: "Core Expertise", highlight: true },
        { name: "Qt6 & Qt Designer", level: "Production Deployed", highlight: true },
        { name: "Flask", level: "Applied Research" },
        { name: "Django", level: "Applied Research" },
        { name: "RESTful API Architecture", level: "Core Expertise" },
        { name: "CMake Build System", level: "Production Deployed" }
      ]
    },
    {
      title: "Databases & Data Engineering",
      description: "Relational persistence, data analysis libraries, and schema migration utilities.",
      skills: [
        { name: "SQLite", level: "Production Deployed", highlight: true },
        { name: "PostgreSQL", level: "Applied Research" },
        { name: "MongoDB", level: "Applied Research" },
        { name: "Pandas & NumPy", level: "Core Expertise", highlight: true },
        { name: "Matplotlib & Seaborn", level: "Core Expertise" },
        { name: "Alembic Migrations", level: "Applied Research" }
      ]
    },
    {
      title: "Tools, Systems & DevOps",
      description: "Deployment environments, version control, runtime optimization, and hardware debugging.",
      skills: [
        { name: "Linux (Ubuntu)", level: "Core Expertise", highlight: true },
        { name: "Git & GitHub", level: "Core Expertise", highlight: true },
        { name: "ONNX Runtime", level: "Applied Research", highlight: true },
        { name: "Docker Containerization", level: "Applied Research" },
        { name: "Android Debug Bridge (ADB)", level: "Production Deployed" },
        { name: "Hugging Face & Kaggle", level: "Core Expertise" }
      ]
    }
  ],

  timeline: [
    {
      id: "decode-labs",
      period: "June 2026 – July 2026",
      role: "Artificial Intelligence (AI) Intern",
      organization: "Decode Labs",
      location: "Remote / Virtual",
      type: "experience",
      description: "Selected for virtual internship in the Artificial Intelligence track, focusing on machine learning workflows, model prototyping, and technical project collaboration.",
      highlights: [
        "Explored applied artificial intelligence systems and machine learning pipelines.",
        "Collaborated with engineering peers on technical specifications and model integration."
      ],
      technologies: ["Python", "AI Workflows", "Model Prototyping"],
      credentialLink: "/certificates/Your Offer Letter _ Decode Labs.pdf"
    },
    {
      id: "byte-quest-hackathon",
      period: "2026",
      role: "Hackathon Participant — Byte Quest",
      organization: "Ramdeobaba University",
      location: "Nagpur, India",
      type: "hackathon",
      description: "Competed in a rigorous 24-hour AI Vibe Coding Challenge, engineering rapid AI prototypes and presenting solutions under strict deadline constraints.",
      highlights: [
        "Represented SVCET, Chittoor in a competitive 24-hour national AI hackathon.",
        "Designed and implemented an AI-driven prototype addressing rapid problem statements."
      ],
      technologies: ["Python", "AI Prototyping", "Git"],
      credentialLink: "/certificates/Byt Quest certificate.pdf"
    },
    {
      id: "hackathons-emergency",
      period: "2026",
      role: "AI, NLP & Automation Hackathons",
      organization: "Engineering Competitions",
      type: "hackathon",
      description: "Collaborated in team-based hackathons tackling real-world humanitarian and civic problem statements, including emergency response automation following vehicle collisions.",
      highlights: [
        "Prototyped emergency response automation pipelines utilizing NLP and event triggers.",
        "Executed Git-based agile team collaboration and technical solution demonstrations."
      ],
      technologies: ["NLP", "Automation", "Git", "Python"]
    },
    {
      id: "btech-education",
      period: "2023 – Expected 2027",
      role: "B.Tech in Computer Science & Engineering (AI & ML)",
      organization: "Sri Venkateswara College of Engineering and Technology (Autonomous)",
      location: "Chittoor, Andhra Pradesh, India",
      type: "education",
      description: "Undergraduate degree program specializing in Artificial Intelligence and Machine Learning with core foundations in algorithms, data structures, and statistical modeling.",
      highlights: [
        "Relevant Coursework: Machine Learning, Data Analytics, Statistics & Linear Algebra, Cloud Computing for AI, Operating Systems, Database Management.",
        "Leading technical research on AI-Based Handwritten Medical Prescription Recognition & Verification as final-year capstone."
      ],
      technologies: ["Machine Learning", "Data Analytics", "Linear Algebra", "Cloud Computing"]
    }
  ],

  certifications: [
    {
      id: "prepinsta-python",
      title: "Python Graduate Certification",
      issuer: "PrepInsta Technologies Pvt. Ltd.",
      date: "January 2026",
      credentialId: "1618198",
      credentialUrl: "/certificates/certificate_Python_1618198.pdf",
      category: "Software Engineering",
      skillsVerified: ["Python Syntax & Semantics", "Object-Oriented Programming", "Data Structures", "Algorithms"]
    },
    {
      id: "uipath-ai-agents",
      title: "Build Smarter, Scalable AI Agents with UiPath",
      issuer: "GeeksforGeeks in collaboration with UiPath",
      date: "February 2026",
      credentialUrl: "/certificates/certificate_Uipath.png",
      category: "Automation",
      skillsVerified: ["Intelligent Automation", "AI Agents", "Workflow Orchestration", "Scalable System Design"]
    },
    {
      id: "byte-quest-cert",
      title: "Byte Quest – AI Vibe Coding Challenge (24-Hour Hackathon)",
      issuer: "Ramdeobaba University",
      date: "2026",
      credentialUrl: "/certificates/Byt Quest certificate.pdf",
      category: "Machine Learning",
      skillsVerified: ["Rapid AI Prototyping", "Team Engineering", "Competitive Problem Solving"]
    }
  ],

  achievements: [
    {
      id: "python-grad",
      title: "PrepInsta Python Certification of Graduation",
      organization: "PrepInsta Technologies",
      date: "January 2026",
      summary: "Completed comprehensive Python development certification with verified examination credential ID 1618198.",
      evidenceLink: "/certificates/certificate_Python_1618198.pdf"
    },
    {
      id: "hackathon-ai",
      title: "24-Hour AI Hackathon Finalist / Participant",
      organization: "Ramdeobaba University",
      date: "2026",
      summary: "Selected participant in the Byte Quest 24-Hour AI Vibe Coding Challenge representing SVCET, Chittoor.",
      evidenceLink: "/certificates/Byt Quest certificate.pdf"
    },
    {
      id: "github-repos",
      title: "19 Public Repositories & Engineering Open Source Codebases",
      organization: "GitHub / Open Source Community",
      date: "2023 – Present",
      summary: "Authored and maintained 19 technical repositories covering deep learning, C++/Qt6 SCADA systems, NLP classification pipelines, and full-stack software applications.",
      evidenceLink: "https://github.com/Bibekksah"
    }
  ],

  futureFocus: [
    {
      title: "Medical Document Vision & OCR Generalization",
      description: "Developing robust attention-based OCR architectures capable of handling severe cursive deformation, low contrast scans, and diverse clinical nomenclature without manual tuning.",
      technologies: ["PaddleOCR", "Vision Transformers (ViT)", "PyTorch", "ONNX Runtime"]
    },
    {
      title: "Agentic AI & Automated Verification Workflows",
      description: "Designing multi-agent frameworks capable of propositional decomposition, autonomous web retrieval, and real-time hallucination detection for high-stakes information systems.",
      technologies: ["Agentic Frameworks", "FastAPI", "Semantic Search", "Pydantic"]
    },
    {
      title: "Low-Latency Edge AI Model Quantization",
      description: "Exploring post-training quantization (INT8/FP16), TensorRT optimization, and memory-constrained inference engines for industrial telemetry and embedded medical scanners.",
      technologies: ["ONNX", "TensorRT", "C++", "Hardware Acceleration"]
    },
    {
      title: "Distributed High-Frequency Industrial Telemetry",
      description: "Scaling C++/Qt6 SCADA architectures with MQTT/gRPC messaging layers and time-series database persistence for large-scale multi-facility monitoring.",
      technologies: ["C++", "Qt6", "gRPC", "Time-Series Databases"]
    }
  ]
};
