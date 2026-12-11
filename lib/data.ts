export type Dom = "tech" | "sci" | "design" | "biz" | "health" | "social";
export const DOMS: { id: Dom; label: string }[] = [
  { id: "tech", label: "Technology" }, { id: "sci", label: "Science" }, { id: "design", label: "Design" },
  { id: "biz", label: "Business" }, { id: "health", label: "Healthcare" }, { id: "social", label: "Social sciences" },
];
export const DOMLABEL = Object.fromEntries(DOMS.map((d) => [d.id, d.label])) as Record<Dom, string>;

export type Cat = {
  id: string; name: string; color: string; icon: string; grp: "stem" | "people" | "creative";
  blurb: string; dom: Partial<Record<Dom, number>>; links: string[]; skills: string[]; further: string;
};
export const CATS: Cat[] = [
  { id: "tech", name: "Technology & Computing", color: "#21D4FD", icon: "Cpu", grp: "stem", blurb: "Build, analyze and secure the software and data systems that run modern life.", dom: { tech: 1, sci: 0.3, biz: 0.1 }, links: ["eng", "nat", "biz"], skills: ["Logical thinking", "Programming", "Abstraction", "Patience when debugging"], further: "Master's or PhD in a specialty such as AI or security, or industry certifications alongside work." },
  { id: "eng", name: "Engineering & Innovation", color: "#7657FF", icon: "Cog", grp: "stem", blurb: "Apply math and physics to design machines, structures, circuits and systems.", dom: { tech: 0.5, sci: 0.6, design: 0.2 }, links: ["tech", "nat", "design", "env"], skills: ["Applied mathematics", "Systems thinking", "Technical modeling", "Teamwork on projects"], further: "Master's degrees, professional engineering registration, or a PhD for research and R&D roles." },
  { id: "nat", name: "Natural Sciences", color: "#60A5FA", icon: "FlaskConical", grp: "stem", blurb: "Investigate how matter, life and the universe work, through theory and experiment.", dom: { sci: 1, tech: 0.2 }, links: ["eng", "health", "env", "tech"], skills: ["Abstract reasoning", "Experimental method", "Quantitative analysis", "Scientific writing"], further: "Most research careers continue to a master's and PhD." },
  { id: "health", name: "Health & Life Sciences", color: "#FB7185", icon: "HeartPulse", grp: "people", blurb: "Care for people and understand the human body, from clinical practice to nutrition.", dom: { health: 1, sci: 0.5, social: 0.3 }, links: ["nat", "soc", "eng"], skills: ["Empathy", "Retaining large amounts of detail", "Manual precision", "Composure under pressure"], further: "Specialization (residency, clinical master's) is common after the first degree." },
  { id: "design", name: "Design & Architecture", color: "#F59E0B", icon: "PenTool", grp: "creative", blurb: "Shape spaces, products and visuals with form, function and craft.", dom: { design: 1, tech: 0.2, social: 0.2 }, links: ["eng", "arts", "env"], skills: ["Visual thinking", "Sketching & prototyping", "Taking critique", "Spatial reasoning"], further: "Master's degrees, studio experience or professional registration depending on the field." },
  { id: "biz", name: "Business & Economics", color: "#FACC15", icon: "TrendingUp", grp: "people", blurb: "Understand markets, organizations and money, and learn to decide with them.", dom: { biz: 1, social: 0.3, tech: 0.2 }, links: ["tech", "soc", "law", "eng"], skills: ["Quantitative reasoning", "Communication", "Strategic thinking", "Negotiation"], further: "MBA, a master's in finance or economics, or certifications such as CFA." },
  { id: "soc", name: "Psychology & Social Sciences", color: "#C084FC", icon: "Brain", grp: "people", blurb: "Study human behavior, societies and the institutions that connect them.", dom: { social: 1, biz: 0.2, health: 0.2 }, links: ["health", "law", "arts", "biz"], skills: ["Critical reading", "Research methods", "Empathy", "Argumentation"], further: "Master's or PhD for research or clinical practice; some paths need licensure." },
  { id: "arts", name: "Arts & Communication", color: "#F472B6", icon: "Clapperboard", grp: "creative", blurb: "Tell stories and shape culture through image, sound, media and words.", dom: { design: 0.6, social: 0.5, tech: 0.15 }, links: ["design", "soc", "tech"], skills: ["Storytelling", "Creative production", "Audience awareness", "Building a portfolio"], further: "Master's, conservatory training or professional practice; portfolios often matter as much as degrees." },
  { id: "law", name: "Law & Public Affairs", color: "#94A3B8", icon: "Scale", grp: "people", blurb: "Work with rules, institutions and public decisions.", dom: { social: 0.8, biz: 0.3 }, links: ["soc", "biz"], skills: ["Close reading", "Logical argument", "Precise writing", "Ethical judgment"], further: "Bar or public-service exams, master's in law or public policy." },
  { id: "env", name: "Environment & Sustainability", color: "#2DD4BF", icon: "Leaf", grp: "stem", blurb: "Tackle food, land, water and climate challenges with science and engineering.", dom: { sci: 0.6, tech: 0.2, social: 0.3 }, links: ["eng", "nat"], skills: ["Field & lab methods", "Systems thinking", "Data analysis", "Policy awareness"], further: "Specialized master's programs, or research in agriculture, climate and resource management." },
];
export const catOf = (id: string) => CATS.find((c) => c.id === id)!;

export const VERBS = [
  { id: "b", key: "build", label: "I Like Building", icon: "Hammer", blurb: "You want to make things that work, from code to machines to structures.", why: "building working things" },
  { id: "d", key: "discover", label: "I Like Discovering", icon: "Telescope", blurb: "You chase open questions and want to know how things really work.", why: "investigating open questions" },
  { id: "s", key: "solve", label: "I Like Solving", icon: "Puzzle", blurb: "You enjoy puzzles, optimization and cracking hard problems.", why: "solving hard problems" },
  { id: "c", key: "create", label: "I Like Creating", icon: "Palette", blurb: "You like inventing, designing and giving shape to new ideas.", why: "creating original work" },
  { id: "h", key: "help", label: "I Like Helping", icon: "HeartHandshake", blurb: "You get energy from supporting, caring for and understanding people.", why: "helping people" },
  { id: "l", key: "lead", label: "I Like Leading", icon: "Flag", blurb: "You like organizing, deciding and moving groups toward a goal.", why: "organizing and leading" },
];
export const VERBNAME = Object.fromEntries(VERBS.map((v) => [v.id, v.key])) as Record<string, string>;
export const SUBJECTS = [
  { id: "m", label: "Mathematics" }, { id: "p", label: "Physics" }, { id: "c", label: "Chemistry" }, { id: "b", label: "Biology" },
  { id: "i", label: "Computer Science" }, { id: "e", label: "Economics" }, { id: "h", label: "History & Literature" },
  { id: "l", label: "Languages" }, { id: "a", label: "Art & Design" },
];
export const SUBNAME = Object.fromEntries(SUBJECTS.map((s) => [s.id, s.label])) as Record<string, string>;

export type Major = {
  id: string; name: string; cats: string[]; cat: string; verbs: string; subs: string;
  a: number; p: number; w: number; desc: string; courses: string[]; careers: string[];
};
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// name|categories|verbs(b,d,s,c,h,l)|subjects|analytical 1-10|practical 1-10|workload 1-5|description|courses|careers
const RAW = [
"Computer Science|tech|bs|mi|8|6|4|Study how computation works: algorithms, systems and the theory behind software.|Algorithms;Data Structures;Operating Systems;Discrete Mathematics|Software developer;Researcher;Systems architect",
"Software Engineering|tech|bsl|mi|6|9|4|Design, build and maintain large software systems, usually in teams.|Software Design;Testing & Quality;Databases;Project Management|Software engineer;QA lead;Product engineer",
"Artificial Intelligence|tech|dsb|mi|9|6|5|Build systems that learn, reason and perceive using math and code.|Machine Learning;Linear Algebra;Probability;Neural Networks|ML engineer;AI researcher;Data scientist",
"Data Science|tech|ds|mie|9|6|4|Extract insight from data with statistics, programming and visualization.|Statistics;Databases;Data Visualization;Machine Learning|Data analyst;Data scientist;BI developer",
"Cybersecurity|tech|sb|i|7|8|4|Protect systems, networks and data from attackers.|Computer Networks;Cryptography;Secure Coding;Digital Forensics|Security analyst;Penetration tester;Security engineer",
"Information Systems|tech|slb|ie|5|8|3|Connect technology to the needs of organizations.|Systems Analysis;Databases;Enterprise Software;Process Design|Business analyst;IT consultant;Product manager",
"Mechanical Engineering|eng|bs|mp|8|8|5|Design machines, engines, materials and energy systems.|Statics & Dynamics;Thermodynamics;Fluid Mechanics;Machine Design|Design engineer;Automotive engineer;Energy engineer",
"Electrical and Electronics Engineering|eng|bs|mp|9|7|5|Circuits, signals, power and communication systems.|Circuit Theory;Signals and Systems;Electromagnetics;Microprocessors|Electronics engineer;Telecom engineer;Power systems engineer",
"Mechatronics Engineering|eng|bsc|mpi|8|9|5|Combine mechanics, electronics and software into smart machines.|Control Systems;Robotics;Sensors & Actuators;Embedded Systems|Robotics engineer;Automation engineer;R&D engineer",
"Aerospace Engineering|eng|bds|mp|9|7|5|Aircraft, spacecraft, propulsion and flight systems.|Aerodynamics;Flight Mechanics;Propulsion;Aerospace Structures|Aerospace engineer;Flight test engineer;Space systems engineer",
"Industrial Engineering|eng|sl|me|8|7|4|Optimize processes, supply chains and operations.|Operations Research;Production Planning;Statistics;Ergonomics|Operations analyst;Supply chain planner;Quality manager",
"Civil Engineering|eng|bl|mp|7|9|4|Design and build buildings, bridges, water systems and transport.|Structural Analysis;Geotechnics;Hydraulics;Construction Management|Structural engineer;Site engineer;Project manager",
"Biomedical Engineering|eng,health|bsh|pcb|8|7|5|Apply engineering to medicine, from devices to imaging.|Biomechanics;Medical Imaging;Biomaterials;Human Physiology|Medical device engineer;Clinical engineer;Biotech R&D specialist",
"Physics|nat|ds|mp|10|3|5|The fundamental laws of matter, energy, space and time.|Classical Mechanics;Quantum Mechanics;Electromagnetism;Thermodynamics|Researcher;Data analyst;Engineer in industry",
"Chemistry|nat|ds|c|8|6|4|The structure, properties and transformations of matter.|Organic Chemistry;Physical Chemistry;Analytical Chemistry;Laboratory Methods|Chemist;Materials scientist;Quality specialist",
"Biology|nat|dh|b|7|6|3|Life from molecules and cells to whole ecosystems.|Cell Biology;Genetics;Ecology;Physiology|Researcher;Lab specialist;Conservation biologist",
"Mathematics|nat|ds|m|10|2|5|Abstract structures, proof and mathematical modeling.|Calculus;Linear Algebra;Real Analysis;Probability|Actuary;Quantitative analyst;Researcher",
"Astronomy|nat|d|mp|9|3|5|Stars, galaxies and the large-scale structure of the universe.|Astrophysics;Observational Methods;Celestial Mechanics;Scientific Computing|Astronomer;Data scientist;Space-sector analyst",
"Molecular Biology and Genetics|nat|dsh|bc|8|7|4|DNA, proteins and heredity at the molecular level.|Molecular Biology;Genetics;Biochemistry;Bioinformatics|Geneticist;Biotech researcher;Clinical lab scientist",
"Medicine|health|hs|bc|7|8|5|Diagnose and treat illness; very long and demanding training.|Anatomy;Physiology;Pathology;Clinical Rotations|Physician;Surgeon;Medical researcher",
"Dentistry|health|hb|bc|6|9|4|Oral health, combining clinical judgment with manual precision.|Dental Anatomy;Oral Pathology;Restorative Dentistry;Periodontology|Dentist;Orthodontist;Oral surgeon",
"Pharmacy|health|hs|cb|7|7|4|How medicines work, are made and are used safely.|Pharmacology;Pharmaceutical Chemistry;Pharmacokinetics;Clinical Pharmacy|Pharmacist;Pharma researcher;Regulatory specialist",
"Nursing|health|hl|b|4|10|4|Hands-on patient care, monitoring and coordination.|Fundamentals of Nursing;Anatomy;Pharmacology;Clinical Practice|Hospital nurse;Community health nurse;Nurse educator",
"Physiotherapy|health|hb|b|5|10|3|Restore movement and function through exercise and manual therapy.|Kinesiology;Biomechanics;Rehabilitation Methods;Neurology|Physiotherapist;Sports rehabilitation specialist;Clinic owner",
"Nutrition and Dietetics|health|hd|bc|6|8|3|Food, metabolism and how diet shapes health.|Nutrition Science;Biochemistry;Clinical Dietetics;Food Safety|Dietitian;Clinical nutritionist;Public health nutritionist",
"Architecture|design|bc|am|5|8|5|Design buildings and spaces, balancing art, engineering and people.|Design Studio;Structures;Architectural History;Building Technology|Architect;Urban designer;Restoration specialist",
"Industrial Design|design|bc|a|4|9|4|Design products people use, from form to manufacturing.|Product Design Studio;Materials;Ergonomics;Prototyping|Product designer;Design engineer;UX hardware designer",
"Graphic Design|design|c|a|2|9|3|Communicate through typography, image and layout.|Typography;Visual Communication;Branding;Digital Media|Graphic designer;Art director;Brand designer",
"Interior Architecture|design|ch|a|3|9|3|Design interior spaces for how people live and work.|Interior Design Studio;Furniture Design;Lighting;Materials|Interior architect;Space planner;Exhibition designer",
"Urban Planning|design|sl|he|6|7|3|Plan cities, land use and transport for communities.|Urban Theory;GIS;Transport Planning;Planning Law|Urban planner;Transport planner;Municipal specialist",
"Economics|biz|dsl|me|9|4|4|How people, firms and governments make choices with limited resources.|Microeconomics;Macroeconomics;Econometrics;Game Theory|Economist;Policy analyst;Data analyst",
"Business Administration|biz|l|e|5|7|3|How organizations are managed: strategy, marketing, people and operations.|Management;Marketing;Accounting;Organizational Behavior|Manager;Marketing specialist;Entrepreneur",
"Finance|biz|sl|me|9|7|4|Markets, investment, risk and corporate money decisions.|Corporate Finance;Investments;Financial Modeling;Risk Management|Financial analyst;Risk analyst;Investment associate",
"International Trade|biz|l|el|6|7|3|Cross-border commerce, logistics and trade policy.|International Trade Law;Logistics;Foreign Trade Finance;Global Marketing|Foreign trade specialist;Logistics manager;Export manager",
"Management Information Systems|biz|sl|ie|6|8|3|Use information technology to run and improve businesses.|Systems Analysis;Databases;ERP Systems;Business Analytics|Business analyst;ERP consultant;IT project manager",
"Psychology|soc|dh|bh|6|5|4|The science of behavior, thinking and emotion.|Introduction to Psychology;Research Methods & Statistics;Cognitive Psychology;Clinical Psychology|Psychologist (after further training);UX researcher;HR specialist",
"Sociology|soc|dh|h|6|4|3|How societies are structured and how groups shape behavior.|Social Theory;Research Methods;Social Inequality;Urban Sociology|Researcher;Policy analyst;NGO specialist",
"Political Science|soc,law|dl|h|6|4|3|Power, government and political systems.|Political Theory;Comparative Politics;Public Policy;Research Methods|Policy analyst;Diplomat (after exams);Political consultant",
"International Relations|soc,law|dl|hl|5|5|3|How states and organizations interact on the global stage.|International Politics;Diplomatic History;International Law;Global Economy|Diplomat (after exams);Analyst;International organization staff",
"Anthropology|soc|d|h|5|3|3|Human cultures and their development, through fieldwork and theory.|Cultural Anthropology;Archaeology;Ethnographic Methods;Linguistic Anthropology|Researcher;Museum specialist;Cultural consultant",
"Cinema and Television|arts|cl|a|2|9|4|Storytelling for screen: directing, writing, production and editing.|Film Language;Screenwriting;Cinematography;Editing|Director;Producer;Editor",
"Music|arts|c|a|2|8|4|Performance, composition and music theory.|Music Theory;Performance;Composition;Music History|Performer;Composer;Music teacher",
"Communication|arts|cl|hl|3|7|3|How messages shape audiences, brands and public opinion.|Communication Theory;Public Relations;Media Studies;Advertising|PR specialist;Content strategist;Brand communicator",
"Journalism|arts|dc|hl|3|9|3|Find, verify and tell stories in the public interest.|News Writing;Media Ethics;Investigative Reporting;Multimedia Journalism|Reporter;Editor;Data journalist",
"Visual Arts|arts|c|a|1|8|3|Make art in painting, sculpture, print and mixed media.|Drawing;Painting;Sculpture;Art History|Artist;Illustrator;Gallery professional",
"New Media|arts|cb|ai|3|8|3|Digital storytelling, interactive media and creative technology.|Interactive Design;Motion Graphics;Game Design;Web Technologies|Interaction designer;Motion designer;Creative technologist",
"Law|law|sl|h|7|5|5|The rules that govern society and how to apply and argue them.|Constitutional Law;Civil Law;Criminal Law;Legal Methodology|Lawyer;Judge or prosecutor (after exams);Legal counsel",
"Public Administration|law|lh|he|5|6|3|How governments and public organizations are managed.|Public Policy;Administrative Law;Public Finance;Organizational Theory|Civil servant;Policy specialist;Municipal manager",
"Local Government|law|lh|h|4|7|3|Run and improve services at the city and regional level.|Local Government Systems;Urban Services;Public Budgeting;Community Engagement|Municipal officer;Planning officer;Community coordinator",
"Environmental Engineering|env|sbh|cb|8|7|4|Design systems that clean water, treat waste and protect air quality.|Water Treatment;Environmental Chemistry;Air Pollution Control;Environmental Impact Assessment|Environmental engineer;Water specialist;Sustainability consultant",
"Agricultural Engineering|env|bs|cb|7|8|4|Technology for farming, irrigation, machinery and food production.|Soil & Water Engineering;Farm Machinery;Irrigation;Precision Agriculture|Agricultural engineer;Irrigation specialist;Agritech specialist",
"Food Engineering|env|bs|cb|7|8|4|Process, preserve and safely produce food at scale.|Food Chemistry;Food Processing;Food Microbiology;Quality Control|Food engineer;Quality manager;Product developer",
"Forestry|env|dh|b|5|8|3|Manage forests, ecosystems and natural resources.|Forest Ecology;Silviculture;Forest Management;Remote Sensing|Forest engineer;Conservation specialist;Park manager",
"Sustainability Studies|env|sl|be|6|5|3|Interdisciplinary study of climate, resources, policy and society.|Environmental Science;Sustainable Development;Energy Systems;Environmental Policy|Sustainability analyst;Policy advisor;ESG specialist",
];
export const MAJORS: Major[] = RAW.map((r) => {
  const [name, cats, verbs, subs, a, p, w, desc, courses, careers] = r.split("|");
  const cs = cats.split(",");
  return { id: slug(name), name, cats: cs, cat: cs[0], verbs, subs, a: +a, p: +p, w: +w, desc, courses: courses.split(";"), careers: careers.split(";") };
});
export const majorOf = (id: string) => MAJORS.find((m) => m.id === id);
export const WORKLOAD = ["", "Light", "Moderate", "Moderate", "Demanding", "Very demanding"];

export function related(m: Major, n = 4): Major[] {
  const c = catOf(m.cat);
  return MAJORS.filter((x) => x.id !== m.id)
    .map((x) => ({
      x,
      s: (x.cats.some((k) => m.cats.includes(k)) ? 3 : 0) + (x.cats.some((k) => c.links.includes(k)) ? 1.5 : 0) +
        [...x.verbs].filter((v) => m.verbs.includes(v)).length + [...x.subs].filter((v) => m.subs.includes(v)).length * 0.7 - Math.abs(x.a - m.a) * 0.1,
    }))
    .sort((a, b) => b.s - a.s).slice(0, n).map((o) => o.x);
}
