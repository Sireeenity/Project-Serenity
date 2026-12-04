/* Public content only. Full member articles belong on a protected server.
   ARCHIVE: three volumes. Each chapter is [id, title, summary].
   JOURNAL_TOPICS: [id, title, summary].
   TERMS: [short form, German, English, category, example sentence].
   CHAPTER_OUTLINES: bullet lists keyed by chapter id. STUDY_MATERIALS: shop items. */
window.ARCHIVE = [
  {
    "id": "germany",
    "no": "01",
    "title": "The Germany Guide",
    "question": "Moving to Germany and building a life abroad.",
    "description": "My journey from the Philippines to Germany, becoming a recognized nurse, finding a home and exploring life abroad.",
    "tone": "sand",
    "icon": "compass",
    "chapters": [
      [
        "philippines-icu",
        "Before Germany: my life as an ICU nurse in the Philippines",
        "My nursing background, ICU and NICU experience, hospital life and lessons from my first years."
      ],
      [
        "philippines-earnings",
        "What I earned as a nurse in the Philippines",
        "My starting salary, shift allowances, everyday expenses, savings and why I considered working abroad."
      ],
      [
        "journey",
        "My journey from the Philippines to Germany",
        "Recruitment, language learning and the road to recognition."
      ],
      [
        "packing",
        "Before you pack your life away",
        "Things I wish I bought in the Philippines, documents and packing."
      ],
      [
        "arrival",
        "Your first weeks in Germany",
        "Anmeldung, bank accounts, insurance and paperwork."
      ],
      [
        "recognition",
        "The road to Anerkennung",
        "Kenntnisprüfung, B2 Pflege and receiving your Urkunde."
      ],
      [
        "red-flags",
        "Aufpassen! Before signing anything",
        "Recruitment red flags, contracts and avoiding scams."
      ],
      [
        "apartment",
        "How I found an apartment in Berlin",
        "SCHUFA, rental applications, Kaution and red flags."
      ],
      [
        "alone",
        "The strange luxury of living alone",
        "Independence, routines, homesickness and solitude."
      ],
      [
        "winter",
        "Worth the splurge: winter edition",
        "Warm clothing, boots and practical winter essentials."
      ],
      [
        "adulting",
        "Adulting in Germany",
        "Utilities, letters, transport, groceries and everyday bureaucracy."
      ],
      [
        "shopping",
        "Where I save and where I splurge",
        "Everyday purchases, secondhand finds and quality essentials."
      ],
      [
        "monthly",
        "How I travel around my shifts",
        "Dienstplan, Wunschfrei, Urlaub and recovery days."
      ],
      [
        "planning",
        "My travel planning system",
        "Budgeting, flight research, packing and itineraries."
      ],
      [
        "itineraries",
        "The destination collection",
        "Day-by-day routes, expenses, food and photos."
      ],
      [
        "usa",
        "28 days in the USA",
        "How I combined vacation days and regular days off."
      ],
      [
        "passport",
        "Traveling with a Philippine passport",
        "Documents, entry rules and practical travel checks."
      ]
    ]
  },
  {
    "id": "pflege",
    "no": "02",
    "title": "The Pflege Library",
    "question": "I want to learn nursing and medical German.",
    "description": "A growing collection of everyday clinical knowledge, from words to devices.",
    "tone": "sage",
    "icon": "cross",
    "chapters": [
      [
        "words",
        "Pflege words I use on the Station",
        "German vocabulary, real usage and practice phrases."
      ],
      [
        "abbreviations",
        "Medical abbreviations A–Z",
        "A searchable reference for everyday hospital language."
      ],
      [
        "borders",
        "Nursing across borders",
        "BSN vs. Ausbildung; Philippines, Germany and the USA."
      ],
      [
        "station",
        "Working on the Station",
        "Übergabe, documentation, shifts and teamwork."
      ],
      [
        "icu",
        "Intensive care fundamentals",
        "Monitoring, assessments and clinical learning."
      ],
      [
        "devices",
        "Understanding hospital devices",
        "Perfusor, Infusomat, EKG, suction and more."
      ],
      [
        "stroke",
        "The Stroke Unit",
        "Neurology, aphasia, assessments and terminology."
      ],
      [
        "meds",
        "The medication library",
        "Indications, safety and nursing considerations."
      ]
    ]
  },
  {
    "id": "money",
    "no": "03",
    "title": "Money Talks",
    "question": "Understand your payslip and make sense of money.",
    "description": "Nurse math, financial literacy and the reality of being an eldest daughter abroad.",
    "tone": "gold",
    "icon": "coins",
    "chapters": [
      [
        "salary",
        "Nurse Math: Understanding your Gehaltsabrechnung",
        "A beginner-friendly guide to base pay, shift differentials, weekend pay and Einspringzulage."
      ],
      [
        "budget",
        "Where my money goes",
        "Budgeting, emergency funds and separate accounts."
      ],
      [
        "invest",
        "Learning to invest",
        "ETFs, stocks, savings, diversification and risk."
      ],
      [
        "eldest",
        "Dear eldest daughter",
        "Family support, boundaries and making room for your dreams."
      ],
      [
        "independence",
        "My financial independence journey",
        "Personal goals, lessons and progress over time."
      ]
    ]
  }
];

// Separate personal journal topics, not additional library volumes.
window.JOURNAL_TOPICS = [
  [
    "vlogs",
    "Life lately",
    "Daily vlogs, days off and ordinary moments."
  ],
  [
    "thoughts",
    "Food for Thought",
    "Personal essays on ambition, identity and growing up."
  ],
  [
    "photo",
    "Through my lens",
    "Photography, Fujifilm, visual diaries and creative lessons."
  ],
  [
    "hobbies",
    "Outside my scrubs",
    "Running, bouldering, hobbies and finding balance."
  ],
  [
    "letters",
    "The Sunday letters",
    "Reflections, small victories and what I am still learning."
  ]
];
window.TERMS = [
 ['RR','Blutdruck','Blood pressure','Monitoring','Wie hoch ist der Blutdruck?'],['HF','Herzfrequenz','Heart rate','Monitoring','Die Herzfrequenz ist erhöht.'],['AF','Atemfrequenz','Respiratory rate','Monitoring','Die Atemfrequenz wurde kontrolliert.'],['BZ','Blutzucker','Blood glucose','Monitoring','Der Blutzucker wurde gemessen.'],['BGA','Blutgasanalyse','Blood gas analysis','Diagnostics','Eine BGA wurde abgenommen.'],['PVK','Peripherer Venenkatheter','Peripheral intravenous catheter','Devices','Der PVK wurde entfernt.'],['DK','Dauerkatheter','Indwelling urinary catheter','Devices','Der DK ist in situ.'],['TIA','Transitorische ischämische Attacke','Transient ischemic attack','Neurology','Verdacht auf eine TIA.'],['Übergabe','Übergabe','Handover','Daily work','Die Übergabe findet im Dienstzimmer statt.'],['Ausscheidung','Ausscheidung','Elimination / excretion','Daily work','Wie war die Ausscheidung heute?']
];

// Public chapter outlines, not private personal salary figures.
window.CHAPTER_OUTLINES = {
 'salary': ['Brutto vs. Netto: what you earn and what reaches your account','Tabellenentgelt and regular allowances','Night, Saturday, Sunday and holiday Zuschläge','Einspringzulage / Springerzulage (Flexi)','How to calculate extra pay using fictional numbers','Deductions and delayed payments from earlier months'],
 'philippines-icu': ['My journey through nursing school and into hospital work','My experience in adult intensive care and neonatal intensive care','Working during the pandemic: challenges and lessons','What my experience taught me about being a nurse','What prepared me for working in Germany'],
 'philippines-earnings': ['My first nursing salary in Philippine pesos','Basic pay, shift differentials and any additional earnings','Monthly living expenses and how much I could save','Financial challenges and my reasons for exploring opportunities abroad','Comparing my own earnings in the Philippines and Germany, with dates and living costs'],
 'journey': ['Why I chose Germany','Finding a recruitment agency and checking the requirements','Learning German from A1 to B2','Preparing documents and leaving the Philippines','The steps towards Anerkennung']
};

// Public vocabulary samples; full learning materials can be added as protected chapters.
window.TERMS.push(
 ['Schluckstörung','Schluckstörung','Difficulty swallowing (dysphagia)','Neurology','Bei der Übergabe wurde eine Schluckstörung erwähnt.'],
 ['Atemnot','Atemnot','Shortness of breath','Assessment','Der Patient berichtet über Atemnot.'],
 ['Lagerung','Lagerung','Positioning','Daily work','Die Lagerung wurde dokumentiert.'],
 ['Bedarf','Bedarf','Need / as-needed context','Daily work','Das Medikament ist bei Bedarf angeordnet.'],
 ['Aufnahme','Aufnahme','Admission','Daily work','Die Aufnahme ist für heute geplant.'],
 ['Verlegung','Verlegung','Transfer to another ward or facility','Daily work','Die Verlegung wurde angekündigt.'],
 ['Wortfindungsstörung','Wortfindungsstörung','Word-finding difficulty','Neurology','In der Übergabe wurde eine Wortfindungsstörung beschrieben.'],
 ['Flüssigkeitsbilanz','Flüssigkeitsbilanz','Fluid balance','Monitoring','Die Flüssigkeitsbilanz wurde dokumentiert.']
);

// Public product catalog. Prices are proposed; no paid files are published here.
window.STUDY_MATERIALS = [
 {id:'german',number:'01',title:'German Beyond B2',subtitle:'Medical German Reviewer',category:'Language',price:'9.99',tone:'sage',icon:'book',desc:'Everyday nursing vocabulary, useful phrases and example sentences for the Station.',topics:['Daily vocabulary and abbreviations','Practical example sentences','Printable review exercises'],sample:true},
 {id:'recognition',number:'02',title:'The Road to Anerkennung',subtitle:'Kenntnisprüfung Reviewer',category:'Exam prep',price:'24.99',tone:'peach',icon:'clipboard',desc:'A structured companion for preparing for the nursing recognition examination.',topics:['Revision roadmap','Fictional practice scenarios','Self-assessment exercises']},
 {id:'icu',number:'03',title:'Inside the ICU',subtitle:'Intensive Care Notebook',category:'Clinical',price:'19.99',tone:'blue',icon:'monitor',desc:'A visual notebook for reviewing intensive care concepts and terminology.',topics:['Monitoring concepts','Common ICU vocabulary','Safety and learning checks']},
 {id:'stroke',number:'04',title:'The Stroke Notebook',subtitle:'Stroke Unit Reviewer',category:'Clinical',price:'14.99',tone:'sand',icon:'brain',desc:'A study companion for neurological nursing and Stroke Unit terminology.',topics:['Neurological vocabulary','Stroke care concepts','Fictional learning scenarios']},
 {id:'flashcards',number:'05',title:'Pocket Pflege',subtitle:'Printable Nursing Flashcards',category:'Language',price:'4.99',tone:'sage',icon:'cards',desc:'Small printable cards for practicing medical German away from the screen.',topics:['German and English terms','Example phrases','Print-and-cut layout']},
 {id:'handover',number:'06',title:'Words on the Ward',subtitle:'Übergabe & Documentation Workbook',category:'Language',price:'9.99',tone:'peach',icon:'clipboard',desc:'Practice structured handovers and clear nursing documentation in German.',topics:['Fictional handover examples','Documentation language','Writing exercises']}
];
