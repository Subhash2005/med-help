export const MOCK_MEDICINES = [
  {
    id: '1',
    name: 'Paracetamol',
    student: {
      mechanismOfAction: 'Inhibits cyclooxygenase (COX) primarily in the CNS, leading to decreased prostaglandin synthesis.',
      pharmacokinetics: 'Rapidly absorbed, metabolized by liver (CYP450), excreted in urine.',
      pharmacodynamics: 'Analgesic and antipyretic properties, weak anti-inflammatory effect.',
      interactions: 'Warfarin (enhances anticoagulant effect), Isoniazid (increased hepatotoxicity risk).',
    },
    normal: {
      usedFor: 'Pain relief and reducing fever.',
      howToUse: 'Take with or without food. Do not exceed 4000mg per day. Usually taken every 4-6 hours.',
      sideEffects: 'Rare when taken correctly. Nausea, stomach pain, or allergic reactions (rash) in some cases.',
    },
    doctor: {
      prescribingGuidelines: 'First-line therapy for mild to moderate pain. Use cautiously in hepatic impairment.',
      dosageAdjustments: 'Max 2g/day in patients with severe hepatic impairment or chronic alcoholism.',
      contraindications: 'Severe active liver disease, hypersensitivity to paracetamol.',
      clinicalTrials: 'Proven efficacy in osteoarthritis pain management compared to placebo.',
    }
  },
  {
    id: '2',
    name: 'Amoxicillin',
    student: {
      mechanismOfAction: 'Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins (PBPs).',
      pharmacokinetics: 'Well absorbed orally, distributes widely, primarily excreted unchanged in urine.',
      pharmacodynamics: 'Bactericidal against susceptible organisms (Gram-positive and some Gram-negative).',
      interactions: 'Allopurinol (increased rash risk), Oral contraceptives (may decrease efficacy).',
    },
    normal: {
      usedFor: 'Bacterial infections like ear infections, pneumonia, and strep throat.',
      howToUse: 'Take exactly as prescribed, usually every 8 or 12 hours. Finish the entire course even if you feel better.',
      sideEffects: 'Nausea, vomiting, diarrhea, rash. Seek help if you have severe diarrhea or allergic reactions.',
    },
    doctor: {
      prescribingGuidelines: 'Commonly prescribed for otitis media, sinusitis, and susceptible respiratory tract infections.',
      dosageAdjustments: 'Requires adjustment in severe renal impairment (CrCl < 30 mL/min).',
      contraindications: 'History of hypersensitivity to penicillins or cephalosporins.',
      clinicalTrials: 'High efficacy rate in acute otitis media, but increasing resistance noted in some regions.',
    }
  },
  {
    id: '3',
    name: 'Metformin',
    student: {
      mechanismOfAction: 'Decreases hepatic glucose production, decreases intestinal absorption of glucose, and improves insulin sensitivity.',
      pharmacokinetics: 'Slowly and incompletely absorbed, not metabolized, excreted unchanged in urine.',
      pharmacodynamics: 'Lowers both basal and postprandial plasma glucose.',
      interactions: 'Cimetidine (decreases clearance), Iodinated contrast media (risk of lactic acidosis).',
    },
    normal: {
      usedFor: 'Managing type 2 diabetes to help control blood sugar levels.',
      howToUse: 'Take with meals to reduce stomach upset. Usually taken 1-3 times a day.',
      sideEffects: 'Nausea, diarrhea, stomach pain, metallic taste. Very rarely, it can cause lactic acidosis.',
    },
    doctor: {
      prescribingGuidelines: 'First-line oral agent for type 2 diabetes. Start low and titrate up to minimize GI side effects.',
      dosageAdjustments: 'Contraindicated if eGFR < 30 mL/min/1.73 m2. Monitor renal function regularly.',
      contraindications: 'Severe renal dysfunction, acute or chronic metabolic acidosis (including diabetic ketoacidosis).',
      clinicalTrials: 'UKPDS showed reduced cardiovascular risk and mortality in overweight patients with type 2 diabetes.',
    }
  }
];
