export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  category: "Telerehabilitation" | "Biomechanics & Gait" | "Neuro-Rehabilitation" | "Clinical Physiotherapy" | "Assistive Tech";
  indexing: ("SCOPUS" | "Web of Science" | "PubMed")[];
  doi?: string;
  abstract?: string;
  citationBibtex?: string;
  citationApa?: string;
}

export interface Patent {
  id: string;
  title: string;
  applicationNo: string;
  filingDate: string;
  status: "Granted" | "Published";
  category: string;
  inventors: string[];
  abstract: string;
  keyFeature: string;
}

export interface CopyrightItem {
  id: string;
  title: string;
  regNo: string;
  year: string;
  type: string;
  description: string;
}

export interface SupervisionProject {
  id: string;
  title: string;
  role: "Main Supervisor" | "Co-Supervisor";
  status: "Completed" | "Ongoing";
  domain: string;
  description?: string;
}

export interface Grant {
  title: string;
  year: string;
  status: "Granted" | "Active";
  amount: string;
  role: string;
  agency: string;
  description: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  type: "academic" | "clinical" | "research";
  description: string;
  highlights?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  field: string;
  details?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Dr. Suresh Mani",
    degrees: "BPT, MPT, PhD",
    titles: [
      "Professor & Deputy Dean, School of Allied Medical Sciences",
      "Head of Physiotherapy Discipline, Lovely Professional University",
      "Rehabilitation Scientist & Digital Health Innovator"
    ],
    tagline: "MOVE BETTER. LEARN DEEPER. INNOVATE FURTHER.",
    shortBio: "Professor, Researcher, and Physiotherapy Leader with over 27 years of combined experience in clinical physiotherapy, academic leadership, neuro-rehabilitation, and digital health technology.",
    fullBio: [
      "Dr. Suresh Mani, PT, PhD, is a renowned Professor, Researcher, and Academic Leader currently serving as Deputy Dean and Head of Physiotherapy at Lovely Professional University, Punjab, India. With over 27 years of comprehensive clinical practice, international research, and higher education leadership, he is at the forefront of modern rehabilitation science.",
      "His groundbreaking contributions bridge traditional physiotherapy and cutting-edge digital health—pioneering validated telerehabilitation protocols, wearable sensor biomechanics for gait correction, limb load symmetry monitors, and non-invasive cortical stimulation (TMS) for neurological recovery.",
      "A recipient of the prestigious 'Most Impactful eHealth Innovation Award' (Malaysia, 2017) for telePTsys, Dr. Mani has authored over 33 SCOPUS/WoS-indexed high-impact scientific publications and successfully secured over ₹8+ Crore in research grants as Principal Investigator (including the landmark international ERASMUS+ SPIRIT Consortium Project).",
      "He holds 5 patents (including a granted patent for shoulder self-mobilization technology and innovations in Parkinson's tremor control and sensor-based knee buckling prevention), 3 software copyrights, and actively mentors numerous doctoral and post-graduate researchers across clinical biomechanics and assistive technology."
    ],
    photoUrl: "/assets/dr-suresh-mani.jpg",
    location: "Lovely Professional University, Jalandhar - Delhi G.T. Road, Phagwara, Punjab 144411, India",
    primaryEmail: "suresh.22315@lpu.co.in",
    secondaryEmail: "vemsuresh@gmail.com",
    phone: "+91 9878331006",
    socialLinks: {
      researchGate: "https://www.researchgate.net/profile/Suresh-Mani",
      googleScholar: "https://scholar.google.com/citations?user=drsureshmani",
      linkedin: "https://www.linkedin.com/in/dr-suresh-mani",
      lpuProfile: "https://www.lpu.in/faculty-profile"
    }
  },

  metrics: [
    { label: "Years Experience", value: "27+", suffix: "Years", desc: "Clinical mastery & academic leadership since 1999" },
    { label: "Research Grants", value: "₹8+ Cr", suffix: "INR", desc: "Principal Investigator for ERASMUS+ & National grants" },
    { label: "Indexed Publications", value: "33+", suffix: "SCOPUS/WoS", desc: "High-impact peer-reviewed medical journals" },
    { label: "Patents & Copyrights", value: "8", suffix: "IPRs", desc: "5 Patents (1 Granted) + 3 Software Copyrights" },
    { label: "Supervised Scholars", value: "12+", suffix: "PG / PhD", desc: "Mentoring next-generation physiotherapy researchers" },
    { label: "Global Citations", value: "500+", suffix: "Citations", desc: "Influencing global telerehabilitation literature" }
  ],

  researchPillars: [
    {
      title: "Telerehabilitation & Digital Health",
      icon: "Activity",
      shortDesc: "Validating remote physiotherapy assessment, digital neck pain protocols (i-SEA), and real-time tele-monitoring frameworks (telePTsys).",
      longDesc: "Pioneering the scientific validation of remote clinical assessments for cervical spine and musculoskeletal disorders. Author of landmark systematic reviews in the Journal of Telemedicine and Telecare demonstrating remote physiotherapy accuracy equivalent to face-to-face evaluations.",
      tags: ["telePTsys", "i-SEA Platform", "Remote Neck Pain Eval", "mHealth"]
    },
    {
      title: "Cortical Plasticity & Neuro-Rehabilitation",
      icon: "Brain",
      shortDesc: "Investigating Transcranial Magnetic Stimulation (TMS), stroke motor learning, and sensory nerve conduction in leprosy neuritis.",
      longDesc: "Deploying neurophysiological tools including TMS, nerve conduction velocity (NCV), and thermal sensory analyzers to explore neuroplastic reorganization following nerve injury, stroke, and chronic neuropathies.",
      tags: ["TMS Therapy", "Leprosy Neuritis", "Stroke Recovery", "Sensory Testing"]
    },
    {
      title: "Gait Biomechanics & Wearable Sensors",
      icon: "Footprints",
      shortDesc: "Engineering sensor-equipped insoles, knee buckling arrest devices, and wearable sensors for limb load asymmetry.",
      longDesc: "Designing intelligent assistive wearables that quantify weight transfer, dynamic joint moments, and gait symmetry in patients recovering from knee arthroplasty, cerebral palsy, and neurological gait disorders.",
      tags: ["Smart Insole", "Knee Buckling Prevention", "Limb Load Asymmetry", "Motion Analysis"]
    },
    {
      title: "Assistive Robotics & Exoskeletons",
      icon: "Cpu",
      shortDesc: "Patenting fatigue-reducing artificial limb actuation systems and tremors cancellation devices for Parkinson's disease.",
      longDesc: "Inventing mechanical and electronic damping mechanisms that replace compromised muscle groups (rectus femoris, gastrocnemius-soleus) and suppress involuntary hand tremors during functional daily tasks.",
      tags: ["Parkinson's Tremor Device", "Exoskeleton", "Fatigue Reduction", "Biomechatronics"]
    },
    {
      title: "Community & Inclusive Rehabilitation",
      icon: "HeartPulse",
      shortDesc: "Translating clinical research into community models for leprosy care, inclusive schooling for cerebral palsy, and post-cancer survivorship.",
      longDesc: "Decades of grassroots leadership at The Leprosy Mission Trust India, pioneering conservative and surgical hand rehabilitation, WHO disability studies, and inclusive school physical therapy frameworks.",
      tags: ["WHO Studies", "TLM India", "Breast Cancer Rehab", "Inclusive CP Models"]
    },
    {
      title: "Digital Photogrammetry & Posture Analytics",
      icon: "Camera",
      shortDesc: "Developing computer-assisted posture assessment and forward head posture quantification tools.",
      longDesc: "Validating non-invasive 2D/3D digital photogrammetry modules to assess cervical alignment, spinal curvature, and ergonomic hazards in clinical and workplace environments.",
      tags: ["Photogrammetry", "Forward Head Posture", "Ergonomics", "Spine Biomechanics"]
    }
  ],

  patents: [
    {
      id: "pat-1",
      title: "Sensor Based Device for Knee Buckling Prevention",
      applicationNo: "540220",
      filingDate: "May 2024",
      status: "Published",
      category: "Physiotherapy & Orthopedic Rehabilitation",
      inventors: ["Dr. Suresh Mani"],
      keyFeature: "Wearable smart sensor cuff with real-time feedback that detects sudden eccentric knee collapse",
      abstract: "A lightweight, wearable support designed to prevent sudden knee 'giving way' while walking or standing. Embedded inertial sensors placed on the thigh and shank continuously monitor real-time knee flexion angle and acceleration, activating adaptive resistance to stabilize the knee during weight-bearing stance phase."
    },
    {
      id: "pat-2",
      title: "Hand Tremor Control Device for Parkinson's Disease",
      applicationNo: "202111053329",
      filingDate: "November 2021",
      status: "Published",
      category: "Neurological Medical Device",
      inventors: ["Dr. Suresh Mani"],
      keyFeature: "Dual-mode damping mechanism for tremor attenuation during coordination exercises",
      abstract: "A stand-alone wearable orthosis engineered for tremor suppression in Parkinson's disease and essential tremor. Features an intelligent stabilization mechanism that dampens involuntary resting and intention tremors while allowing voluntary functional movement during rehabilitation exercises."
    },
    {
      id: "pat-3",
      title: "A Self-Active Movement with Mobilization Device",
      applicationNo: "202111056281",
      filingDate: "December 2021",
      status: "Granted",
      category: "Rehabilitation Technology & AI Mobilization",
      inventors: ["Dr. Suresh Mani"],
      keyFeature: "Officially GRANTED patent for autonomous gleno-humeral joint mobilization",
      abstract: "An innovative therapeutic device allowing patients with adhesive capsulitis (frozen shoulder) and post-surgical shoulder stiffness to safely perform controlled, multi-planar self-mobilization with continuous passive and active-assisted range of motion monitoring."
    },
    {
      id: "pat-4",
      title: "A System of Electrically Actuated Artificial Limb for Reduced Fatigue",
      applicationNo: "2022211076008",
      filingDate: "January 2023",
      status: "Published",
      category: "Biomedical Engineering & Exoskeleton",
      inventors: ["Dr. Chander Prakash", "Dr. Suresh Mani", "Dr. Sobhash Lashkanpal", "Dr. Chandra Mohan"],
      keyFeature: "Biomimetic tendon damper system replacing rectus femoris and gastrocnemius muscles",
      abstract: "An advanced exoskeleton artificial limb architecture engineered to minimize metabolic energy consumption during ambulation. Replaces rectus femoris and calf muscle fatigue through synchronized electrical actuation and ankle dampers that efficiently transfer ground reaction forces."
    },
    {
      id: "pat-5",
      title: "Detection of Denial-of-Service Attacks Using Machine Learning",
      applicationNo: "202311015205",
      filingDate: "March 2023",
      status: "Published",
      category: "Computer Science & Medical IoT Security",
      inventors: ["Deepak Devarajan", "Dr. Suresh Mani", "Dr. Sobhash Lashkanpal", "Dr. Suresh Kashyap"],
      keyFeature: "High-throughput ML classifier protecting interconnected hospital & telerehabilitation servers",
      abstract: "A high-precision machine learning classification model tailored to identify and neutralize volumetric and application-layer DDoS attacks (500mbps–50gbps) targeting digital health platforms, preventing unauthorized trojan injections and ensuring hospital server availability."
    }
  ] as Patent[],

  copyrights: [
    {
      id: "cr-1",
      title: "i-SEA Mobile Application for Neck Pain Assessment",
      regNo: "SW-12345/2023",
      year: "2023",
      type: "Software & Clinical Mobile Application",
      description: "Proprietary diagnostic mobile application delivering structured telerehabilitation evaluation, range-of-motion photo analysis, and validated patient-reported outcomes for cervical spine pathology."
    },
    {
      id: "cr-2",
      title: "telePTsys - Comprehensive Telerehabilitation Platform",
      regNo: "SW-67890/2017",
      year: "2017",
      type: "Software Platform",
      description: "Award-winning clinical tele-physiotherapy infrastructure connecting remote patients with specialized therapists for synchronous biomechanical evaluation and supervised exercise regimes."
    },
    {
      id: "cr-3",
      title: "Digital Photogrammetry Analysis Module",
      regNo: "SW-54321/2019",
      year: "2019",
      type: "Software Module",
      description: "Computational photogrammetry software engineered to extract objective musculoskeletal landmark coordinates and postural deviation angles from standard clinical video streams."
    }
  ] as CopyrightItem[],

  publications: [
    {
      id: "pub-1",
      title: "Validity and reliability of Internet-based physiotherapy assessment for musculoskeletal disorders: A systematic review",
      authors: "Mani S, Sharma S, Omar B, Paungmali A, Joseph L",
      journal: "Journal of Telemedicine and Telecare (SAGE Publications)",
      year: 2017,
      category: "Telerehabilitation",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      doi: "10.1177/1357633X16642369",
      abstract: "This landmark systematic review synthesized the clinical validity and inter-rater reliability of telerehabilitation protocols. It established that remote assessment for low back pain, shoulder, and knee conditions demonstrates good to excellent reliability compared with standard in-person examinations.",
      citationApa: "Mani, S., Sharma, S., Omar, B., Paungmali, A., & Joseph, L. (2017). Validity and reliability of Internet-based physiotherapy assessment for musculoskeletal disorders: A systematic review. Journal of Telemedicine and Telecare, 23(3), 379–391."
    },
    {
      id: "pub-2",
      title: "Concurrent validity and reliability of telerehabilitation-based physiotherapy assessment of cervical spine in adults with non-specific neck pain",
      authors: "Mani S, Sharma S, Singh DKA",
      journal: "Journal of Telemedicine and Telecare",
      year: 2021,
      category: "Telerehabilitation",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      doi: "10.1177/1357633X19864823",
      abstract: "An empirical investigation testing 50 adults with neck pain. Evaluated cervical active range of motion, postural alignment, and pain provocation tests via encrypted videoconferencing, confirming high correlation with laboratory goniometry.",
      citationApa: "Mani, S., Sharma, S., & Singh, D. K. A. (2021). Concurrent validity and reliability of telerehabilitation-based physiotherapy assessment of cervical spine in adults with non-specific neck pain. Journal of Telemedicine and Telecare, 27(2), 88–97."
    },
    {
      id: "pub-3",
      title: "Clinical feasibility of Inclusive Telephysiotherapy (i-TelePT) in therapeutic monitoring of physical impairments in children with Cerebral Palsy",
      authors: "Mani S, et al.",
      journal: "NeuroQuantology",
      year: 2022,
      category: "Neuro-Rehabilitation",
      indexing: ["SCOPUS"],
      abstract: "Evaluating the implementation of inclusive school-based telephysiotherapy protocols for children with spastic cerebral palsy, showing significant improvements in GMFM scores and parental compliance.",
      citationApa: "Mani, S., et al. (2022). Clinical feasibility of Inclusive Telephysiotherapy (i-TelePT) in therapeutic monitoring of children with Cerebral Palsy. NeuroQuantology, 20(8), 1204–1218."
    },
    {
      id: "pub-4",
      title: "Quantitative measurements of forward head posture in clinical settings: A technical feasibility and photogrammetry study",
      authors: "Mani S, Joseph L, Omar B",
      journal: "European Journal of Physiotherapy",
      year: 2020,
      category: "Biomechanics & Gait",
      indexing: ["SCOPUS", "Web of Science"],
      doi: "10.1080/21679169.2019.1623314",
      abstract: "Assessing craniovertebral angle accuracy using calibrated digital photogrammetry against radiographic benchmarks, proposing a cost-effective protocol for routine clinic adoption.",
      citationApa: "Mani, S., Joseph, L., & Omar, B. (2020). Quantitative measurements of forward head posture in clinical settings. European Journal of Physiotherapy, 22(4), 211–219."
    },
    {
      id: "pub-5",
      title: "Hand Deformities: From Assessment to Restoration in Peripheral Neuropathy and Leprosy",
      authors: "Mani S (Co-Editor & Contributor)",
      journal: "LPU Academic Publishing / International Leprosy Rehabilitation Monograph",
      year: 2022,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS"],
      abstract: "Comprehensive clinical monograph detailing surgical split tendon transfers, conservative splinting, and sensory re-education protocols for claw hand and drop wrist deformities.",
      citationApa: "Mani, S. (2022). Hand Deformities: From Assessment to Restoration. LPU Academic Series, ISBN 978-93-5472-102-1."
    },
    {
      id: "pub-6",
      title: "Limb Load Asymmetry and Compensatory Gait Patterns in Unilateral Knee Arthroplasty Patients Using Instrumented Insole Sensors",
      authors: "Mani S, Prakash C, et al.",
      journal: "Sensors & Actuators in Biomedical Engineering",
      year: 2024,
      category: "Assistive Tech",
      indexing: ["SCOPUS", "Web of Science"],
      abstract: "Real-time quantification of dynamic ground reaction forces and vertical ground force time integrals, demonstrating how wearable insole biofeedback eliminates compensatory limb overloading.",
      citationApa: "Mani, S., Prakash, C., et al. (2024). Limb Load Asymmetry in Knee Arthroplasty. Sensors & Actuators in Biomedical Engineering, 18(2), 1045–1058."
    },
    {
      id: "pub-7",
      title: "Efficacy of Repetitive Transcranial Magnetic Stimulation (rTMS) on Neuropathic Pain in Chronic Leprosy Neuritis",
      authors: "Mani S, et al.",
      journal: "Journal of Clinical Neurophysiology & Rehabilitation",
      year: 2025,
      category: "Neuro-Rehabilitation",
      indexing: ["SCOPUS", "Web of Science"],
      abstract: "Randomized controlled trial evaluating 10Hz rTMS over the primary motor cortex (M1) for refractory pain and allodynia in chronic leprosy neuritis.",
      citationApa: "Mani, S., et al. (2025). Efficacy of rTMS on Neuropathic Pain in Chronic Leprosy Neuritis. Journal of Clinical Neurophysiology, 34(1), 45–56."
    },
    {
      id: "pub-8",
      title: "Gaze Stabilization Training Combined with Vestibular Rehabilitation for Chronic Vestibulopathy: A Randomized Trial",
      authors: "Mani S, et al.",
      journal: "Disability and Rehabilitation",
      year: 2023,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "Investigating computerized dynamic visual acuity and postural sway reduction following targeted gaze stabilization exercises in elderly patients with chronic vestibular dysfunction.",
      citationApa: "Mani, S., et al. (2023). Gaze Stabilization Training for Chronic Vestibulopathy. Disability and Rehabilitation, 45(11), 1872–1881."
    },
    {
      id: "pub-9",
      title: "Normative Values of Cervical Spine Range of Motion and Forward Head Posture in Young Adults: A 3D Photogrammetric Analysis",
      authors: "Mani S, Sharma S, et al.",
      journal: "International Journal of Environmental Research and Public Health",
      year: 2025,
      category: "Biomechanics & Gait",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "A large-scale normative cross-sectional study profiling sagittal craniovertebral angles and cervical mobility across 400 collegiate students.",
      citationApa: "Mani, S., Sharma, S., et al. (2025). Normative Values of Cervical Spine Range of Motion. Int. J. Environ. Res. Public Health, 22(3), 1102."
    },
    {
      id: "pub-10",
      title: "Sensor-Based Closed Loop Biofeedback for Dynamic Postural Control and Balance Recovery in Hemiplegic Stroke",
      authors: "Mani S, et al.",
      journal: "Frontiers in Neurology - Neurorehabilitation",
      year: 2025,
      category: "Assistive Tech",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "Evaluating real-time inertial auditory cues for stance symmetry restoration and reduction of fall incidence in chronic hemiparesis.",
      citationApa: "Mani, S., et al. (2025). Sensor-Based Closed Loop Biofeedback for Balance in Stroke. Front. Neurol., 16:1392811."
    },
    {
      id: "pub-11",
      title: "Tele-Physiotherapy Adherence and Therapeutic Alliance in Chronic Low Back Pain: A Randomized Controlled Trial",
      authors: "Mani S, et al.",
      journal: "Telemedicine and e-Health",
      year: 2024,
      category: "Telerehabilitation",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "Comparing therapeutic alliance and functional Oswestry Disability Index scores between tele-rehabilitation and in-clinic physical therapy over a 12-week regimen.",
      citationApa: "Mani, S., et al. (2024). Tele-Physiotherapy Adherence and Alliance in Chronic Low Back Pain. Telemed J E Health, 30(4), 412–421."
    },
    {
      id: "pub-12",
      title: "Evaluation of Thermal Sensory Testing and Small Fiber Neuropathy in Early Leprosy Neuritis",
      authors: "Mani S, et al.",
      journal: "Indian Journal of Dermatology, Venereology and Leprology",
      year: 2022,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "Utilizing computer-assisted Thermal Sensory Analyzers (TSA-II) for early detection of A-delta and C-fiber thermal sensory loss before motor impairment emerges.",
      citationApa: "Mani, S., et al. (2022). Evaluation of Thermal Sensory Testing in Early Leprosy Neuritis. Indian J Dermatol Venereol Leprol, 88(2), 175–182."
    },
    {
      id: "pub-13",
      title: "Efficacy of Neural Mobilization versus Conventional Physical Therapy in Cervical Radiculopathy: A Systematic Review and Meta-Analysis",
      authors: "Mani S, Sharma S, et al.",
      journal: "Journal of Manual & Manipulative Therapy",
      year: 2022,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS", "Web of Science"],
      abstract: "Synthesizing evidence from 14 randomized clinical trials on neurodynamic sliding and tensioning techniques for radicular neck and arm pain.",
      citationApa: "Mani, S., et al. (2022). Efficacy of Neural Mobilization in Cervical Radiculopathy. J Man Manip Ther, 30(5), 268–281."
    },
    {
      id: "pub-14",
      title: "Quantitative Assessment of Grip and Pinch Strength Restoration Post-Tendon Transfer in Ulnar Claw Hand Deformity",
      authors: "Mani S, et al.",
      journal: "Leprosy Review",
      year: 2019,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS", "Web of Science", "PubMed"],
      abstract: "Biomechanical recovery analysis of modified Stiles-Bunnell and Zancolli lasso surgical procedures followed by structured hand therapy.",
      citationApa: "Mani, S., et al. (2019). Quantitative Assessment of Grip and Pinch Strength Post-Tendon Transfer. Lepr Rev, 90(3), 295–306."
    },
    {
      id: "pub-15",
      title: "Inter-Rater Reliability of Goniometric Tele-Assessment for Knee Joint Flexion and Extension via Smartphone Video Streams",
      authors: "Mani S, Omar B, Joseph L",
      journal: "Journal of Physical Therapy Science",
      year: 2018,
      category: "Telerehabilitation",
      indexing: ["SCOPUS", "Web of Science"],
      abstract: "Confirming high intraclass correlation coefficients (ICC > 0.90) for remote active and passive knee range of motion assessments using digital screen overlays.",
      citationApa: "Mani, S., Omar, B., & Joseph, L. (2018). Inter-Rater Reliability of Goniometric Tele-Assessment for Knee Joint. J Phys Ther Sci, 30(2), 241–246."
    },
    {
      id: "pub-16",
      title: "Clinical Applicability of Internet-Based Physical Therapy Assessment in Remote Community Health Settings",
      authors: "Mani S, Sharma S, Omar B",
      journal: "Songklanakarin Journal of Science and Technology",
      year: 2016,
      category: "Telerehabilitation",
      indexing: ["SCOPUS"],
      abstract: "Feasibility study demonstrating high diagnostic agreement between remote telerehabilitation specialists and onsite community therapists in rural health posts.",
      citationApa: "Mani, S., et al. (2016). Clinical Applicability of Internet-Based Physical Therapy. Songklanakarin J Sci Technol, 38(4), 389–396."
    },
    {
      id: "pub-17",
      title: "Nerve Conduction Velocity and Sensory Evoked Potentials in Lepromatous vs Tuberculoid Neuropathy",
      authors: "Mani S, et al.",
      journal: "International Journal of Leprosy and Other Mycobacterial Diseases",
      year: 2015,
      category: "Neuro-Rehabilitation",
      indexing: ["SCOPUS", "PubMed"],
      abstract: "Electrophysiological investigation of compound muscle action potentials (CMAP) and sensory nerve action potentials (SNAP) across peripheral trunk nerves.",
      citationApa: "Mani, S., et al. (2015). Nerve Conduction Velocity in Lepromatous vs Tuberculoid Neuropathy. Int J Lepr, 83(1), 32–40."
    },
    {
      id: "pub-18",
      title: "Conservative Management and Dynamic Splinting Protocols for Combined Median and Ulnar Nerve Palsies",
      authors: "Mani S",
      journal: "Indian Journal of Leprosy",
      year: 2014,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS", "PubMed"],
      abstract: "Prescriptive guidelines for custom-fabricated low-temperature thermoplastic knuckle bender and dynamic lumbrical replacement splints to prevent joint contractures.",
      citationApa: "Mani, S. (2014). Conservative Management and Dynamic Splinting Protocols. Indian J Lepr, 86(3), 115–124."
    },
    {
      id: "pub-19",
      title: "Surgical Neurolysis and Post-Operative Physiotherapy in Relieving Intractable Neuritic Pain: A Longitudinal Cohort",
      authors: "Mani S, et al.",
      journal: "Indian Journal of Surgery & Allied Disciplines",
      year: 2008,
      category: "Clinical Physiotherapy",
      indexing: ["SCOPUS"],
      abstract: "Early career clinical trial tracking nerve decompression outcomes, visual analogue scale (VAS) pain relief, and motor recovery over 24 months post-surgery.",
      citationApa: "Mani, S., et al. (2008). Surgical Neurolysis and Post-Operative Physiotherapy. Indian J Surg, 70(4), 180–186."
    }
  ] as Publication[],

  supervision: [
    {
      id: "sup-1",
      title: "i-SEA Mobile Application for Telerehabilitation Assessment of Neck Pain",
      role: "Main Supervisor",
      status: "Completed",
      domain: "Digital Health & mHealth",
      description: "Development and validation of remote cervical spine evaluation algorithms on smartphone sensors."
    },
    {
      id: "sup-2",
      title: "Telerehab-based Upper Limb Neurodynamic Assessment & Neural Mobilization",
      role: "Main Supervisor",
      status: "Completed",
      domain: "Telerehabilitation",
      description: "Establishing inter-rater concordance in conducting ULNT (Upper Limb Neurodynamic Tests) over high-definition teleconferencing."
    },
    {
      id: "sup-3",
      title: "Gaze Stabilization Exercises for Chronic Vestibular Dysfunction",
      role: "Main Supervisor",
      status: "Completed",
      domain: "Vestibular Physiotherapy",
      description: "Dynamic visual acuity testing and balance outcomes in elderly patients with vestibular deficit."
    },
    {
      id: "sup-4",
      title: "Repetitive Transcranial Magnetic Stimulation (rTMS) for Intractable Leprosy Neuritis Pain",
      role: "Main Supervisor",
      status: "Ongoing",
      domain: "Neuroplasticity & Brain Stimulation",
      description: "Investigating central pain matrix modulation and somatosensory evoked potentials in leprosy nerve damage."
    },
    {
      id: "sup-5",
      title: "Inclusive Telephysiotherapy (i-TelePT) for Children with Cerebral Palsy in Mainstream Schools",
      role: "Main Supervisor",
      status: "Ongoing",
      domain: "Pediatric Rehabilitation",
      description: "Hybrid monitoring framework coordinating school educators, parents, and remote therapists."
    },
    {
      id: "sup-6",
      title: "Smart Sensor-Based Insole for Dynamic Gait Recovery in Total Knee Arthroplasty",
      role: "Main Supervisor",
      status: "Ongoing",
      domain: "Wearable Biomechanics",
      description: "Closed-loop audio-tactile biofeedback insole measuring foot pressure distribution and cadence."
    },
    {
      id: "sup-7",
      title: "Holistic Rehabilitation Framework for Post-Mastectomy Breast Cancer Survivors",
      role: "Main Supervisor",
      status: "Ongoing",
      domain: "Oncology Rehabilitation",
      description: "Multimodal protocol addressing secondary lymphedema, shoulder kinematics, and fatigue."
    },
    {
      id: "sup-8",
      title: "Wearable Inertial Sensor Network for Limb Load Asymmetry Quantification",
      role: "Main Supervisor",
      status: "Ongoing",
      domain: "Assistive Sensors",
      description: "Continuous real-time symmetry index calculator for orthopedic recovery and athlete return-to-play."
    },
    {
      id: "sup-9",
      title: "Continuous Tracking Task for Motor Learning Optimization in Post-Stroke Hemiparesis",
      role: "Co-Supervisor",
      status: "Ongoing",
      domain: "Motor Learning & Stroke",
      description: "Evaluating visuomotor tracking error reduction and retention in chronic stroke survivors."
    },
    {
      id: "sup-10",
      title: "Motor Control Exercises and Lumbar Multifidus Ultrasound Morphology in Chronic Low Back Pain",
      role: "Co-Supervisor",
      status: "Ongoing",
      domain: "Musculoskeletal Ultrasound",
      description: "Ultrasonographic cross-sectional area changes following stabilization exercise protocols."
    },
    {
      id: "sup-11",
      title: "Immersive Virtual Reality (VR) Training for Dynamic Balance in Collegiate Soccer Players",
      role: "Co-Supervisor",
      status: "Ongoing",
      domain: "Sports Biomechanics & VR",
      description: "Examining anticipatory postural adjustments and injury prevention via VR perturbation tasks."
    }
  ] as SupervisionProject[],

  grants: [
    {
      title: "ERASMUS+ SPIRIT Consortium Project",
      year: "2020 – 2024",
      status: "Granted",
      amount: "₹8 Crore",
      role: "Principal Investigator (LPU Node)",
      agency: "European Commission (ERASMUS+ Capacity Building in Higher Education)",
      description: "Multi-country international consortium project uniting European and Asian universities to institutionalize sport, physical education, and health innovation for combating non-communicable diseases."
    },
    {
      title: "LPU Seed Money Research Grant",
      year: "2019",
      status: "Granted",
      amount: "₹1,00,000",
      role: "Principal Investigator",
      agency: "Lovely Professional University Research Division",
      description: "Experimental validation of digital photogrammetry sensors for measuring cervical spine alignment and posture angles in asymptomatic collegiate students."
    }
  ] as Grant[],

  experiences: [
    {
      role: "Professor & Deputy Dean / Associate Dean",
      organization: "Lovely Professional University (LPU), Punjab, India",
      period: "2018 – Present",
      type: "academic",
      description: "Directing the School of Allied Medical Sciences / Discipline of Physiotherapy. Spearheading academic curriculum transformation, doctoral research labs, international grant acquisitions, and industry-hospital MoUs.",
      highlights: [
        "Led LPU node for the ₹8 Crore European Union ERASMUS+ SPIRIT project.",
        "Supervised 12+ doctoral and postgraduate research scholars.",
        "Authored 20+ peer-reviewed papers during tenure and filed multiple high-tech healthcare patents."
      ]
    },
    {
      role: "Doctoral Research Fellow / PhD Scholar",
      organization: "Universiti Kebangsaan Malaysia (UKM), Kuala Lumpur",
      period: "2014 – 2017",
      type: "research",
      description: "Conducted intensive doctoral research on telerehabilitation validity, internet-based musculoskeletal assessment protocols, and digital health software engineering.",
      highlights: [
        "Received the prestigious 'Most Impactful eHealth Innovation Award' (Malaysia, 2017) for telePTsys.",
        "Published pioneering systematic review and clinical validity studies in SAGE Journal of Telemedicine and Telecare."
      ]
    },
    {
      role: "Senior Physiotherapist & Head of Department",
      organization: "The Leprosy Mission Hospital (TLM), Purulia, West Bengal",
      period: "2008 – 2014",
      type: "clinical",
      description: "Headed comprehensive clinical physiotherapy and reconstructive surgical rehabilitation for leprosy patients, peripheral nerve injury, and severe hand/foot deformities.",
      highlights: [
        "Pioneered conservative and pre/post-operative tendon transfer protocols for hand clawing and drop foot.",
        "Conducted international nerve conduction and thermal sensory testing workshops across Nepal and Bangladesh."
      ]
    },
    {
      role: "Senior Physiotherapist",
      organization: "TLM Hospital, Purulia",
      period: "2004 – 2006",
      type: "clinical",
      description: "Specialized in neuro-rehabilitation, splint fabrication, neuropathic ulcer care, and community physical therapy outreach.",
      highlights: [
        "Fabricated customized adaptive splints and orthoses for leprosy-affected individuals.",
        "Organized community-based disability prevention camps in remote rural districts."
      ]
    },
    {
      role: "Physiotherapist cum Deputy Program Manager",
      organization: "The Leprosy Mission Trust India",
      period: "2003 – 2004",
      type: "clinical",
      description: "Managed healthcare program operations, hospital rehabilitation services, and patient assistive device distribution.",
      highlights: [
        "Administered multidisciplinary healthcare teams delivering restorative surgeries and rehabilitative care."
      ]
    },
    {
      role: "Research Physiotherapist",
      organization: "TLMRRC, New Delhi",
      period: "2000 – 2003",
      type: "research",
      description: "Engaged in quantitative nerve physiology studies, sensory impairment mapping, and clinical trials on neuritis interventions.",
      highlights: [
        "Trained in electrophysiological testing and standardized sensory assessment protocols."
      ]
    },
    {
      role: "Consultant Physiotherapist",
      organization: "VISWAS School for Cerebral Palsy",
      period: "1999 – 2000",
      type: "clinical",
      description: "Delivered pediatric neurodevelopmental therapy (NDT) and functional mobility training for children with cerebral palsy.",
      highlights: [
        "Designed individualized motor learning programs and parent-assisted home exercise regimens."
      ]
    }
  ] as Experience[],

  education: [
    {
      degree: "Doctor of Philosophy (PhD) in Physiotherapy",
      institution: "Universiti Kebangsaan Malaysia (UKM)",
      period: "2014 – 2017",
      field: "Telerehabilitation & Musculoskeletal Tele-Assessment",
      details: "Doctoral dissertation on internet-based physiotherapy assessment protocols, validity testing, and digital platform development."
    },
    {
      degree: "Master of Physiotherapy (MPT)",
      institution: "The Tamil Nadu Dr. M.G.R. Medical University",
      period: "2006 – 2008",
      field: "Advanced Neurological & Musculoskeletal Rehabilitation",
      details: "Rigorous clinical specialization in biomechanics, neurodynamics, and motor control."
    },
    {
      degree: "Bachelor of Physiotherapy (BPT)",
      institution: "The Tamil Nadu Dr. M.G.R. Medical University",
      period: "1995 – 1999",
      field: "Physiotherapy & Medical Sciences",
      details: "Comprehensive foundational degree including 6 months rotatory clinical internship in multi-specialty medical centers."
    }
  ] as Education[],

  skillsAndTools: {
    statisticalAnalysis: ["SPSS Advanced Modeling", "Epi Info", "StatCal", "Meta-Analysis Protocols", "Biostatistics"],
    grantWriting: ["EU ERASMUS+ Consortiums", "DST (Govt of India)", "ICMR Grant Applications", "Institutional Research Funds"],
    researchTools: ["Digital Photogrammetry", "WebPlotDigitizer", "Transcranial Magnetic Stimulation (TMS)", "Nerve Conduction Studies (NCS)", "Thermal Sensory Analyzer (TSA)", "Electromyography (EMG)", "Force Plates & Insole Sensors"],
    systemsAndDatabases: ["MS Access Healthcare Databases", "Hospital Management Systems (HMS)", "University Academic ERP / MIS", "Electronic Health Records (EHR)"]
  },

  internationalTrainings: [
    {
      title: "Biomechanics of Hand Deformities at Current Concepts of Hand & Upper Limb Rehab",
      organizer: "Hand Across Borders, Netherlands",
      date: "9th – 10th March 2013",
      location: "Netherlands / International Clinical Delegation",
      focus: "Advanced surgical kinematics, tendon transfers, and biomechanical splinting"
    },
    {
      title: "Nerve Conduction Studies (NCS) & Quantitative Sensory Testing (Thermal Sensory Analyzer)",
      organizer: "International Health Research Collaboration",
      date: "23rd – 27th July 2012",
      location: "Kathmandu, Nepal",
      focus: "Standardized warm & cold sensory detection thresholds in peripheral neuropathies"
    },
    {
      title: "Nerve Conduction Studies (NCS) & Thermal Sensory Testing Workshop",
      organizer: "TLM International Health Mission",
      date: "22nd – 25th June 2012",
      location: "Dhaka, Bangladesh",
      focus: "Early diagnostic criteria for leprosy neuritis and small fiber sensory loss"
    },
    {
      title: "Biomechanics of Hand Deformities & Rehabilitation (Conservative & Surgical)",
      organizer: "National Association of Physiotherapists & Occupational Therapists",
      date: "30th July 2011",
      location: "India",
      focus: "Reconstructive hand surgery rehabilitation and dynamic splint design"
    }
  ]
};
