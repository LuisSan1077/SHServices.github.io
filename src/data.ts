// Site content, ported verbatim from the previous version of the site.
// Icons: Lucide (lucide.dev, ISC license).

export type Service = {
  id: string;
  group: string;
  name: string;
  short: string;
  tag?: string;
  sub?: string;
  body?: string[];
  lbl?: string;
  items?: string[];
  note?: string;
  progression?: boolean;
  link?: string;
};

export const SERVICES: Service[] = [
 {id:"osha",group:"Compliance & Risk",name:"OSHA Compliance",short:"Identify compliance gaps and develop practical solutions.",
  sub:"Understand the Requirements. Reduce Exposure. Improve Compliance.",
  body:["OSHA requirements can be complex. S&H Safety Solutions Inc. assists organizations with identifying potential compliance gaps and developing practical solutions."],
  lbl:"Services may include",
  items:["OSHA compliance assessments","General Industry compliance","Construction safety compliance","OSHA recordkeeping guidance|29 CFR 1904","OSHA 300, 301 and 300A support","Hazard Communication|1910.1200","Personal Protective Equipment|1910.132","Lockout/Tagout|1910.147","Machine Guarding|1910.212","Walking-Working Surfaces","Bloodborne Pathogens|1910.1030","Respiratory Protection|1910.134","Hearing Conservation|1910.95","Forklift Safety|1910.178","Electrical Safety","Fall Protection","Emergency Action Plans|1910.38","Written program review","Compliance gap assessments"],
  note:"Our objective is to help organizations identify and correct potential problems before they result in injuries, citations, or operational disruptions."},
 {id:"risk",group:"Compliance & Risk",name:"Risk Assessment & Risk Management",short:"Systematic hazard identification and risk evaluation.",
  sub:"Identify. Evaluate. Control.",
  body:["Organizations cannot effectively manage risks they have not identified. S&H Safety Solutions Inc. assists organizations with systematic hazard identification and risk evaluation."],
  lbl:"Services may include",
  items:["Workplace Risk Assessments","Job Hazard Analysis","Job Safety Analysis","Task-Specific Risk Assessments","Hazard Identification","Risk Matrices","Risk Prioritization","Hierarchy of Controls Evaluation","Corrective Action Planning","Operational Risk Reviews","Management of Change Support"],
  note:"Our objective is to help organizations prioritize the hazards presenting the greatest potential for injury, illness, property damage, or operational disruption."},
 {id:"audits",group:"Compliance & Risk",name:"Safety Audits & Assessments",short:"Find hazards before they become injuries.",
  sub:"Find Hazards Before They Become Injuries",
  body:["Safety audits help organizations identify unsafe conditions, unsafe work practices, compliance concerns, and opportunities for improvement."],
  lbl:"Assessments may include",
  items:["Facility Safety Audits","Manufacturing Assessments","Warehouse Inspections","Construction-Site Inspections","OSHA Compliance Assessments","PPE Evaluations","Machine Guarding Reviews","Chemical Storage Reviews","Electrical Safety Observations","Forklift & Pedestrian Safety","Emergency Preparedness","Housekeeping","Equipment Safety","Corrective Action Reviews"],
  note:"Clients can receive documented findings and recommended corrective actions."},
 {id:"ih",group:"Compliance & Risk",name:"Industrial Hygiene",short:"Evaluate chemical, physical, and biological exposures.",
  sub:"Identifying Workplace Exposure Hazards",
  body:["Some workplace hazards cannot be easily seen. Employees may be exposed to chemical, physical, biological, or environmental hazards that require evaluation."],
  lbl:"Areas of review may include",
  items:["Chemical Exposure","Noise","Heat Stress","Dust","Indoor Air Quality","Respiratory Hazards","Workplace Ventilation","Hazardous Substances","Safety Data Sheets","Chemical Handling","Exposure Controls"],
  note:"Where specialized testing, sampling, or laboratory analysis is required, qualified professionals may be coordinated as appropriate."},
 {id:"ergo",group:"Compliance & Risk",name:"Ergonomic Evaluations",short:"Reduce strain and improve work design.",
  sub:"Reduce Strain. Improve Work Design.",
  body:["Ergonomic hazards can contribute to fatigue, discomfort, musculoskeletal injuries, and lost productivity."],
  lbl:"Evaluations may address",
  items:["Repetitive Motion","Awkward Postures","Forceful Exertion","Lifting","Material Handling","Reaching","Bending","Prolonged Standing","Computer Workstations","Repetitive Production Work","Workstation Design"],
  note:"Recommendations may include work-practice changes, training, equipment modifications, administrative controls, or workstation improvements."},
 {id:"ohsms",group:"Programs & Systems",name:"Safety Management Systems",short:"Build a system, not just a safety program.",
  tag:"Occupational Health & Safety Management Systems",
  sub:"Build a System, Not Just a Safety Program",
  body:["A strong safety program requires more than inspections, training, and written policies. It requires a structured management system connecting leadership, employees, risk management, compliance, operational controls, training, incident prevention, corrective actions, performance measurement, and continuous improvement.","S&H Safety Solutions Inc. assists organizations with developing and strengthening Occupational Health & Safety Management Systems."],
  lbl:"Services may include",
  items:["Safety Management System Development","Safety Gap Assessments","Leadership Roles & Responsibilities","Employee Participation","Safety Committees","Inspection Programs","Incident Reporting Systems","Corrective Action Tracking","Contractor Safety Programs","Training Management","Performance Indicators","Management Reviews","Continuous Improvement Strategies"]},
 {id:"iso",group:"Programs & Systems",name:"ISO 45001 Support",short:"Systems aligned with ISO 45001 principles.",
  sub:"Strengthening Occupational Health & Safety Management",
  body:["ISO 45001 provides organizations with a structured framework for managing occupational health and safety risk. S&H Safety Solutions Inc. can assist organizations seeking to develop or strengthen systems aligned with ISO 45001 principles."],
  lbl:"Support may include",
  items:["Gap Assessments","Hazard Identification","Risk & Opportunity Evaluation","Leadership Participation","Worker Consultation","Safety Objectives","Documentation Development","Operational Controls","Internal Audit Preparation","Corrective Actions","Management Review","Continual Improvement"],
  note:"Organizations do not necessarily need to pursue formal certification to benefit from ISO 45001 management-system principles."},
 {id:"manual",group:"Programs & Systems",name:"Safety Manual Development",short:"Customized written safety programs.",
  sub:"Customized Safety Programs",
  body:["Generic manuals often fail because they do not reflect the actual workplace. S&H Safety Solutions Inc. develops customized written safety programs based on the organization’s operations, workforce, hazards, and regulatory responsibilities."],
  lbl:"Programs may include",
  items:["Corporate Safety Manuals","Hazard Communication","Lockout/Tagout","Personal Protective Equipment","Emergency Action Plans","Fire Prevention","Bloodborne Pathogens","Respiratory Protection","Hearing Conservation","Forklift Safety","Electrical Safety","Fall Protection","Confined Space","Machine Guarding","Heat Illness Prevention","Contractor Safety","Driver Safety","Workplace Violence Prevention","Incident Reporting","Chemical Safety","Ergonomics","Housekeeping","Safety Committee Procedures"]},
 {id:"sop",group:"Programs & Systems",name:"Standard Operating Procedures",short:"Clear procedures create consistent safety.",
  sub:"Clear Procedures Create Consistent Safety",
  body:["S&H Safety Solutions Inc. develops Standard Operating Procedures, Safe Work Practices, and Safety Protocols for workplace activities."],
  lbl:"Procedures may address",
  items:["Equipment Operation","Machine Safety","Lockout/Tagout","Chemical Handling","Forklift Operation","Maintenance Activities","Material Handling","Cleaning Operations","PPE Requirements","Hazardous Tasks","Emergency Procedures","Production Processes","Warehouse Operations"],
  note:"Our objective is to convert safety requirements into clear and practical instructions employees can follow."},
 {id:"emergency",group:"Programs & Systems",name:"Emergency Action & Evacuation Planning",short:"Prepare before an emergency happens.",
  sub:"Prepare Before an Emergency Happens",
  body:["Emergencies rarely provide time to develop a plan. S&H Safety Solutions Inc. assists organizations with developing practical emergency procedures tailored to their operations."],
  lbl:"Services may include",
  items:["Emergency Action Plans","Evacuation Procedures","Evacuation Routes","Assembly Areas","Employee Accountability","Fire Emergency Procedures","Severe Weather","Workplace Violence Response","Chemical Emergencies","Medical Emergencies","Emergency Rescue Planning","Emergency Communication","Supervisor Responsibilities","Emergency Drills","After-Action Evaluations"]},
 {id:"incident",group:"Investigation & Oversight",name:"Incident & Near-Miss Investigations",short:"Find the root cause. Prevent recurrence.",
  sub:"Find the Root Cause. Prevent Recurrence.",
  body:["A good investigation should determine more than what happened. It should determine <strong>why it happened</strong>.","S&H Safety Solutions Inc. assists organizations with investigations involving workplace injuries, near misses, property damage, equipment incidents, vehicle incidents, chemical releases, safety-rule violations, and high-potential events."],
  lbl:"Investigation services may include",
  items:["Scene Evaluation","Employee Interviews","Witness Interviews","Document Review","Photographic Documentation","Timeline Development","Root Cause Analysis","Contributing-Factor Analysis","Corrective Action Recommendations","Follow-Up Reviews"],
  note:"Our focus is identifying underlying causes and helping organizations prevent recurrence."},
 {id:"citation",group:"Investigation & Oversight",name:"OSHA Citation & Inspection Support",short:"Navigate inspections, citations, and abatement.",
  sub:"Navigate Regulatory Challenges",
  body:["An OSHA inspection, investigation, or citation can create operational and financial concerns."],
  lbl:"We can assist with",
  items:["OSHA Inspection Preparation","Citation Review","Documentation Organization","Hazard Evaluation","Corrective Action Planning","Abatement Assistance","Informal Conference Preparation","Safety Program Review","Post-Inspection Improvement"],
  note:"When legal representation or legal interpretation is required, we can work alongside qualified legal counsel while focusing on the occupational safety and technical aspects of the matter."},
 {id:"competent",group:"Investigation & Oversight",name:"Competent Person Services",short:"Jobsite oversight and hazard recognition.",
  sub:"Qualified Oversight for Hazardous Work",
  body:["Certain workplace activities require oversight by individuals capable of identifying existing and predictable hazards and taking prompt corrective action.","S&H Safety Solutions Inc. can provide Competent Person support for applicable projects based on the specific work activity, regulatory requirements, and technical qualifications involved."],
  lbl:"Services may include",
  items:["Jobsite Safety Oversight","Hazard Recognition","Site Inspections","Contractor Safety Monitoring","Safety Meetings","Corrective Action","Documentation Review","Project-Specific Safety Support"]},
 {id:"culture",group:"People & Culture",name:"Safety Culture Development",short:"Compliance is the minimum. Culture is the goal.",
  sub:"Compliance Is the Minimum. Culture Is the Goal.",
  body:["A strong safety culture cannot be created by the Safety Department alone. S&H Safety Solutions Inc. helps organizations strengthen these elements and integrate safety into everyday operational decision-making."],
  lbl:"It requires",
  items:["Leadership Commitment","Supervisor Accountability","Employee Participation","Open Communication","Hazard Reporting","Effective Training","Timely Corrective Action","Thorough Incident Investigation","Performance Measurement","Continuous Improvement"],
  progression:true},
 {id:"training",group:"People & Culture",name:"Training, First Aid & CPR",short:"Employee and supervisor training in English or Spanish.",link:"training"},
 {id:"firstaid",group:"People & Culture",name:"First Aid & CPR Instruction",short:"Prepare employees to respond.",link:"training"}
];

export const STEPS: [string, string][] =[["Identify","Understand the organization, workforce, equipment, hazards, and regulatory requirements."],["Assess","Evaluate risks, compliance gaps, current procedures, and workplace practices."],["Control","Develop practical controls using the Hierarchy of Controls."],["Train","Give employees and leaders the knowledge to perform their responsibilities safely."],["Implement","Develop policies, procedures, programs, and management systems that integrate safety into everyday operations."],["Measure","Use inspections, investigations, corrective actions, observations, and performance indicators to evaluate results."],["Improve","Continuously strengthen the organization’s Occupational Health & Safety Management System."]];

export const WHY: [string, string][] =[["More Than 25 Years of Experience","Practical experience in occupational health and safety, risk management, leadership, training, compliance, and incident prevention."],["Practical Solutions","Recommendations organizations can realistically implement and maintain."],["Customized Programs","Tailored to your actual hazards, operations, equipment, and workforce needs."],["Regulatory Knowledge","We translate workplace safety requirements into practical programs."],["Prevention Focus","Identifying and controlling hazards before injuries occur."],["Leadership Accountability","Helping supervisors and managers understand their responsibility for safety."],["Employee Engagement","Employees play an important role in identifying hazards and improving conditions."],["Continuous Improvement","Effective safety management requires ongoing evaluation and improvement."]];

export const TRAINING: [string, string[] | null][] =[["OSHA & Regulatory Training",["OSHA 10-Hour","OSHA 30-Hour","General Industry Safety","Construction Safety","Hazard Recognition"]],["Forklift & Equipment Safety",["Forklift Operation","Powered Industrial Trucks","Pre-Use Inspections","Pedestrian Safety","Loading & Unloading","Equipment Hazard Recognition"]],["Personal Protective Equipment",["PPE Selection","PPE Use","PPE Inspection","PPE Limitations","PPE Hazard Assessments"]],["Hazard Communication",["OSHA Hazard Communication","Safety Data Sheets","Chemical Labels","Secondary Containers","Chemical Handling","Employee Right-to-Know"]],["Manufacturing & Warehouse Safety",["Machine Guarding","Lockout/Tagout","Electrical Safety","Material Handling","Warehouse Safety","Slips, Trips & Falls","Hand & Power Tools","Housekeeping"]],["Healthcare & Environmental Services",["Bloodborne Pathogens","Terminal Cleaning","Infection-Control Safety","Chemical Safety","Sharps Awareness","PPE","Exposure Prevention"]],["Supervisor & Leadership Training",["Supervisor Safety Responsibilities","Incident Response","Hazard Recognition","Accident Reporting","Employee Accountability","Emergency Response","Corrective Actions","Safety Leadership","Safety Culture"]],["Customized Training",null]];

// Icons: Lucide (lucide.dev, ISC license)
export const ICONS: Record<string, string> = {
 factory:'<path d="M12 16h.01"/><path d="M16 16h.01"/><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M8 16h.01"/>',
 crane:'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
 box:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',
 cross:'<path d="M12 7v4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M14 9h-4"/><path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"/>',
 anchor:'<path d="M12 2v2"/><path d="M12 9.189V13"/><path d="M19 12V6a2 2 0 00-2-2H7a2 2 0 00-2 2v6"/><path d="M19.38 19A11.6 11.6 0 0021 13l-8.188-3.639a2 2 0 00-1.624 0L3 13.001a11.6 11.6 0 002.81 7.76"/><path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
 spray:'<path d="M3 3h.01"/><path d="M7 5h.01"/><path d="M11 7h.01"/><path d="M3 7h.01"/><path d="M7 9h.01"/><path d="M3 11h.01"/><rect width="4" height="4" x="15" y="5"/><path d="m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"/><path d="m13 14 8-2"/><path d="m13 19 8-2"/>',
 bag:'<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
 bed:'<path d="M10 22v-6.57"/><path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M14 15.43V22"/><path d="M15 16a5 5 0 0 0-6 0"/><path d="M16 11h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M8 7h.01"/><rect x="4" y="2" width="16" height="20" rx="2"/>'
};
export const INDUSTRIES: [string, string, string][] =[["Manufacturing","factory","Machine guarding, Lockout/Tagout, ergonomics, PPE, chemical safety, production equipment, and employee training."],["Construction","crane","Fall protection, jobsite hazards, equipment safety, competent-person responsibilities, PPE, contractor oversight, and OSHA compliance."],["Warehousing & Distribution","box","Forklifts, pedestrian traffic, material handling, loading operations, racking, housekeeping, ergonomics, and logistics safety."],["Healthcare","cross","Bloodborne Pathogens, PPE, terminal cleaning, chemical exposure, emergency response, infection-control safety, and occupational health."],["Maritime","anchor","Operational risk, equipment hazards, emergency preparedness, workplace safety, and hazard recognition."],["Janitorial & Environmental Services","spray","Hazard Communication, chemical safety, Bloodborne Pathogens, terminal cleaning, slips and falls, PPE, equipment safety, and training."],["Retail","bag","Employee safety, ergonomics, slips and falls, material handling, emergency planning, and workplace violence awareness."],["Hospitality","bed","Hotels, housekeeping, kitchens, maintenance operations, chemical safety, ergonomics, employee training, and emergency preparedness."]];

