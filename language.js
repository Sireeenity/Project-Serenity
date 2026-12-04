/* Serenity language switch: local, no external translation services. */
(() => {
'use strict';
const dictionary = {
  "NURSING ACROSS BORDERS · GERMANY EDITION": "PFLEGE ÜBER GRENZEN HINWEG · DEUTSCHLAND-AUSGABE",
  "For Nurses": "Für Pflegekräfte",
  "For Employers": "Für Arbeitgeber",
  "YOUR CAREER IN GERMANY": "DEINE KARRIERE IN DEUTSCHLAND",
  "Understand your path to recognition.": "Deinen Anerkennungsweg verstehen.",
  "Track your personal milestones.": "Deine Meilensteine verfolgen.",
  "Medical German and clinical learning.": "Pflegedeutsch und Fachwissen.",
  "Study Series": "Lernmaterialien",
  "Explore digital books and reviewers.": "Digitale Bücher und Lernskripte entdecken.",
  "HEALTHCARE PARTNERSHIPS": "PARTNERSCHAFTEN IM GESUNDHEITSWESEN",
  "Employer solutions": "Lösungen für Arbeitgeber",
  "Discover our partnership concept.": "Unser Partnerschaftskonzept entdecken.",
  "Recruitment & integration": "Personalgewinnung & Integration",
  "Prepare international nursing talent.": "Internationale Pflegekräfte vorbereiten.",
  "Pilot & partnership inquiry": "Pilotprojekt & Kooperationsanfrage",
  "Explore a potential collaboration.": "Eine mögliche Zusammenarbeit entdecken.",
  "EXPLORE SERENITY": "SERENITY ENTDECKEN",
  "FOR HEALTHCARE EMPLOYERS": "FÜR ARBEITGEBER IM GESUNDHEITSWESEN",
  "Support talent beyond borders.": "Pflegekräfte über Grenzen hinweg fördern.",
  "A proposed partnership platform to help hospitals prepare and integrate international nurses — from their first steps to their first months on the ward.": "Ein geplantes Partnerschaftsangebot für Kliniken zur Vorbereitung und Integration internationaler Pflegekräfte – von den ersten Schritten bis zur Einarbeitung.",
  "Recruitment visibility": "Sichtbarkeit für Arbeitgeber",
  "Introduce your hospital and career opportunities to an international nursing audience.": "Stellen Sie Ihre Klinik und Karrierechancen internationalen Pflegekräften vor.",
  "Pre-arrival learning": "Vorbereitung vor der Anreise",
  "Support medical German, recognition guidance and practical preparation before arrival.": "Unterstützen Sie Pflegedeutsch, Orientierung zur Anerkennung und praktische Vorbereitung vor der Anreise.",
  "Structured onboarding": "Strukturierte Einarbeitung",
  "Explore a future employer version of the Passport for relevant, authorized learning progress.": "Entdecken Sie eine künftige Arbeitgeberversion des Passport für relevante, autorisierte Lernfortschritte.",
  "PARTNERSHIP CONCEPT": "PARTNERSCHAFTSKONZEPT",
  "Start with a pilot.": "Mit einem Pilotprojekt starten.",
  "Discuss a tailored learning and integration pilot for your incoming nurses.": "Besprechen Sie ein passendes Lern- und Integrationspilotprojekt für neue internationale Pflegekräfte.",
  "Concept preview only. Employer accounts, reporting and a contact service are not connected yet.": "Nur Konzeptvorschau. Arbeitgeberkonten, Berichte und ein Kontaktservice sind noch nicht verfügbar.",
  "Prepare an inquiry ↗": "Anfrage vorbereiten ↗",
  "Partnership inquiry": "Kooperationsanfrage",
  "Copy this draft to discuss a potential collaboration. Nothing is sent from this website.": "Kopieren Sie diesen Entwurf für eine mögliche Zusammenarbeit. Von dieser Website wird nichts versendet.",
  "Inquiry draft": "Anfrageentwurf",
  "Copy draft": "Entwurf kopieren",
  "Copied.": "Kopiert.",
  "Select and copy the draft manually.": "Bitte den Entwurf manuell kopieren.",
  "Close": "Schließen",
  "Small steps. A new beginning.": "Kleine Schritte. Ein neuer Anfang.",
  "YOUR PROGRESS": "DEIN FORTSCHRITT",
  "Personal checklist, not an official qualification or clinical assessment. Requirements vary.": "Persönliche Checkliste, kein amtlicher Qualifikations- oder Kompetenznachweis. Anforderungen variieren.",
  "N/A": "Entfällt",
  "Undo skip": "Wieder aufnehmen",
  "THE FUTURE OF NURSING / 2030–2049": "DIE ZUKUNFT DER PFLEGE / 2030–2049",
  "Technology evolves. The world still needs nurses.": "Technologie entwickelt sich weiter. Die Welt braucht Pflegekräfte.",
  "Germany’s ageing population and the global shortage of nursing professionals make skilled, compassionate care essential for the decades ahead.": "Deutschlands alternde Bevölkerung und der weltweite Pflegekräftemangel machen qualifizierte und menschliche Pflege auch in den kommenden Jahrzehnten unverzichtbar.",
  "GERMANY / 2034": "DEUTSCHLAND / 2034",
  "WORLDWIDE / 2030": "WELTWEIT / 2030",
  "GERMANY / 2049": "DEUTSCHLAND / 2049",
  "90–350k": "90–350 Tsd.",
  "4.1M": "4,1 Mio.",
  "280–690k": "280–690 Tsd.",
  "Projected shortage of nursing and care workers.": "Prognostizierter Mangel an Pflegekräften.",
  "Projected global nursing shortage.": "Prognostizierter weltweiter Pflegekräftemangel.",
  "Projected increase in demand for nursing and care workers compared with 2019.": "Prognostizierter Anstieg des Pflegekräftebedarfs gegenüber 2019.",
  "HUMAN CARE IN THE AGE OF AI": "MENSCHLICHE PFLEGE IM ZEITALTER DER KI",
  "Human at heart. Future-ready by design.": "Menschlich im Kern. Bereit für die Zukunft.",
  "AI can support documentation, information processing and clinical decision-making. But bedside care, professional accountability, physical assistance and human relationships remain central to nursing. The future calls for nurses who can combine clinical expertise, compassion and digital skills.": "KI kann die Dokumentation, Informationsverarbeitung und klinische Entscheidungsfindung unterstützen. Doch die direkte Patientenversorgung, die berufliche Verantwortung, körperliche Unterstützung und zwischenmenschliche Beziehungen bleiben zentrale Bestandteile der Pflege. Die Zukunft braucht Pflegekräfte, die Fachwissen, Empathie und digitale Kompetenzen verbinden.",
  "No profession is entirely immune to automation, and workforce shortages do not guarantee individual employment.": "Kein Beruf ist vollständig vor Automatisierung geschützt, und Personalmangel garantiert keine individuelle Beschäftigung.",
  "Prepare for your future ↗": "Bereite dich auf deine Zukunft vor ↗",
  "THE HUMAN ELEMENT": "DER MENSCH IM MITTELPUNKT",
  "Research & methodology": "Quellen & Methodik",
  "German estimates are scenarios from the 2024 Destatis workforce projection (2019 baseline), covering nursing and care workers across relevant care settings, not registered nurses alone. The 2034 horizon is ten years from that model’s publication, not from today. WHO’s 2030 estimate is from its 2025 global nursing report. These projections are not actual vacancies.": "Die deutschen Zahlen sind Szenarien der Pflegekräftevorausberechnung 2024 des Statistischen Bundesamts (Basisjahr 2019) und umfassen Pflegekräfte in den betrachteten Versorgungsbereichen, nicht nur examinierte Pflegefachkräfte. Das Jahr 2034 liegt zehn Jahre nach Veröffentlichung des Modells, nicht zehn Jahre ab heute. Die WHO-Schätzung für 2030 stammt aus ihrem weltweiten Pflegebericht 2025. Die Vorausberechnungen entsprechen keinen tatsächlichen offenen Stellen.",
  "Destatis · 2024 ↗": "Destatis · 2024 ↗",
  "WHO · 2025 report ↗": "WHO · Bericht 2025 ↗",
  "ILO · AI in German nursing, 2026 ↗": "ILO · KI in der deutschen Pflege, 2026 ↗",
  "NURSING WITHOUT BORDERS · GERMANY EDITION": "PFLEGE OHNE GRENZEN · DEUTSCHLAND-AUSGABE",
  "Build your nursing career beyond borders.": "Starte deine Pflegekarriere über Grenzen hinweg.",
  "Master medical German, navigate professional recognition and prepare for your nursing career in Germany — all in one place.": "Lerne Pflegedeutsch, finde deinen Weg zur Anerkennung und bereite dich auf deine Pflegekarriere in Deutschland vor – alles an einem Ort.",
  "Start your journey": "Starte deinen Weg",
  "Explore Serenity": "Serenity entdecken",
  "Serenity Passport": "Serenity Passport",
  "Track your nursing journey": "Verfolge deinen Weg in die Pflege",
  "Start your Serenity Passport ↗": "Starte deinen Serenity Passport ↗",
  "Track your progress ↗": "Verfolge deinen Fortschritt ↗",
  "SERENITY / MY NURSING JOURNEY": "SERENITY / MEIN WEG IN DIE PFLEGE",
  "My Serenity Passport.": "Mein Serenity Passport.",
  "Your journey from international nurse to life on the German ward. Track your own milestones, one step at a time.": "Dein Weg als internationale Pflegefachkraft auf die deutsche Station. Verfolge deine persönlichen Meilensteine, Schritt für Schritt.",
  "MY JOURNEY": "MEIN WEG",
  "Your preparation progress": "Dein Vorbereitungsfortschritt",
  "completed": "abgeschlossen",
  "remaining": "offen",
  "not applicable": "nicht zutreffend",
  "Suggested next step:": "Empfohlener nächster Schritt:",
  "Open guide ↗": "Ratgeber öffnen ↗",
  "Overall progress": "Gesamtfortschritt",
  "Stage progress": "Etappenfortschritt",
  "This is a personal, self-reported preparation tracker, not an official passport, qualification assessment or proof of clinical competence. Requirements and the order of steps vary. Mark a task not applicable only if it does not apply to your individual pathway.": "Dies ist eine persönliche Selbsteinschätzung zur Vorbereitung, kein amtlicher Pass, keine Qualifikationsprüfung und kein Nachweis klinischer Kompetenz. Anforderungen und Reihenfolge können variieren. Markiere Aufgaben nur dann als nicht zutreffend, wenn sie für deinen individuellen Weg nicht gelten.",
  "German language": "Deutschkenntnisse",
  "Build the language foundation for nursing in Germany.": "Schaffe die sprachliche Grundlage für die Pflege in Deutschland.",
  "Explore language preparation ↗": "Sprachvorbereitung entdecken ↗",
  "Complete A1–A2 German": "Deutsch A1–A2 abschließen",
  "Complete B1 German": "Deutsch B1 abschließen",
  "Obtain the required B2 certificate": "Erforderliches B2-Zertifikat erwerben",
  "Recognition & documents": "Anerkennung & Unterlagen",
  "Prepare your individual Anerkennung pathway.": "Bereite deinen individuellen Anerkennungsweg vor.",
  "Explore the recognition roadmap ↗": "Anerkennungsfahrplan entdecken ↗",
  "Identify the responsible recognition authority": "Zuständige Anerkennungsbehörde ermitteln",
  "Prepare the documents required by the authority": "Von der Behörde geforderte Unterlagen vorbereiten",
  "Submit your recognition application": "Anerkennungsantrag einreichen",
  "Review the recognition decision": "Anerkennungsbescheid prüfen",
  "Clinical German & preparation": "Pflegedeutsch & fachliche Vorbereitung",
  "Practise communication for everyday nursing work.": "Übe die Kommunikation im Pflegealltag.",
  "Open the Pflege Library ↗": "Pflegebibliothek öffnen ↗",
  "Practise common nursing terminology": "Häufige Pflegefachbegriffe üben",
  "Practise a structured Patientenübergabe": "Strukturierte Patientenübergabe üben",
  "Practise nursing documentation": "Pflegedokumentation üben",
  "Review hospital equipment and local safety procedures": "Medizinische Geräte und lokale Sicherheitsabläufe kennenlernen",
  "Professional authorisation": "Berufszulassung",
  "Follow the pathway specified by your recognition authority.": "Folge dem von der Anerkennungsbehörde festgelegten Weg.",
  "Explore qualification pathways ↗": "Qualifizierungswege entdecken ↗",
  "Confirm whether a compensation measure is required": "Klären, ob eine Ausgleichsmaßnahme erforderlich ist",
  "Complete the required exam or adaptation course, if applicable": "Falls erforderlich, Kenntnisprüfung oder Anpassungslehrgang abschließen",
  "Receive professional authorisation (Urkunde)": "Berufsurkunde erhalten",
  "Moving & settling in": "Umzug & Ankommen",
  "Prepare the practical steps of working and living in Germany.": "Bereite die praktischen Schritte für Arbeit und Leben in Deutschland vor.",
  "Explore the arrival guide ↗": "Ratgeber zum Ankommen entdecken ↗",
  "Review your employment contract": "Arbeitsvertrag prüfen",
  "Confirm residence and work permission, if applicable": "Falls erforderlich, Aufenthalts- und Arbeitserlaubnis klären",
  "Arrange accommodation": "Unterkunft organisieren",
  "Complete local registration and insurance arrangements": "Anmeldung und Versicherungsangelegenheiten erledigen",
  "Hospital integration": "Integration im Krankenhaus",
  "Build confidence during your first months on the ward.": "Gewinne Sicherheit in deinen ersten Monaten auf der Station.",
  "Explore ward routines ↗": "Stationsabläufe entdecken ↗",
  "Complete your employer’s orientation": "Einarbeitung beim Arbeitgeber abschließen",
  "Identify your mentor or onboarding contact": "Mentor oder Ansprechperson für die Einarbeitung kennenlernen",
  "Discuss learning goals and feedback with your team": "Lernziele und Feedback mit dem Team besprechen",
  "To do": "Offen",
  "Completed": "Abgeschlossen",
  "Not applicable": "Nicht zutreffend",
  "No remaining applicable milestones.": "Keine zutreffenden offenen Meilensteine.",
  "Progress is saved in this browser only.": "Der Fortschritt wird nur in diesem Browser gespeichert.",
  "Browser storage is unavailable. Progress may be lost when you reload.": "Der Browserspeicher ist nicht verfügbar. Beim Neuladen kann der Fortschritt verloren gehen.",
  "No account, identity documents or hospital access. Clearing browser data removes saved progress.": "Kein Konto, keine Ausweisdokumente und kein Krankenhauszugriff. Beim Löschen der Browserdaten geht der gespeicherte Fortschritt verloren.",
  "Reset progress": "Fortschritt zurücksetzen",
  "Skip to content": "Zum Inhalt springen",
  "Menu": "Menü",
  "Main navigation": "Hauptnavigation",
  "Pflege Library": "Pflegebibliothek",
  "The Pflege Library": "Die Pflegebibliothek",
  "Explore the library": "Bibliothek entdecken",
  "All eight nursing chapters": "Alle acht Pflegekapitel",
  "Medical German": "Deutsch für Pflegekräfte",
  "Everyday language on the Station": "Alltagssprache auf der Station",
  "Abbreviations A–Z": "Abkürzungen A–Z",
  "Search the nursing dictionary": "Pflegewörterbuch durchsuchen",
  "ICU & clinical learning": "Intensivpflege & Fachwissen",
  "Monitoring and assessment": "Überwachung und Einschätzung",
  "Übergabe & documentation": "Übergabe & Dokumentation",
  "Speak and write with confidence": "Sicher sprechen und dokumentieren",
  "Study Shop": "Lernmaterialien",
  "The Study Shop": "Der Lernmaterial-Shop",
  "All study materials": "Alle Lernmaterialien",
  "Printable reviewers and workbooks": "Lernskripte und Arbeitshefte zum Ausdrucken",
  "Free PDF sample": "Kostenlose PDF-Leseprobe",
  "Try medical German offline": "Pflegedeutsch offline lernen",
  "Exam preparation": "Prüfungsvorbereitung",
  "Kenntnisprüfung reviewer": "Lernskript zur Kenntnisprüfung",
  "Printable flashcards": "Lernkarten zum Ausdrucken",
  "Resources": "Ressourcen",
  "Germany Guide": "Deutschland-Ratgeber",
  "The Germany Guide": "Der Deutschland-Ratgeber",
  "From the Philippines to Germany": "Von den Philippinen nach Deutschland",
  "Payslips, budgeting and more": "Gehaltsabrechnung, Budgetplanung und mehr",
  "Personal journal": "Persönliches Journal",
  "My personal journal": "Mein persönliches Journal",
  "Life, travel and Food for Thought": "Leben, Reisen und Gedanken",
  "About Serenity": "Über Serenity",
  "Meet the author": "Die Autorin kennenlernen",
  "Docs": "Dokumentation",
  "Nursing documentation": "Pflegedokumentation",
  "Übergabe and documentation": "Übergabe und Dokumentation",
  "Hospital devices": "Medizinische Geräte",
  "Learning guides and equipment": "Lernhilfen und Geräte",
  "Quick reference": "Schnellübersicht",
  "German nursing terminology": "Deutsche Pflegefachsprache",
  "Website information": "Website-Informationen",
  "Privacy and prototype notes": "Datenschutz und Hinweise zum Prototyp",
  "Pricing": "Preise",
  "Log in": "Anmelden",
  "Get started": "Jetzt starten",
  "Explore": "Entdecken",
  "Pflege corner": "Pflege-Ecke",
  "Journal": "Journal",
  "Membership": "Mitgliedschaft",
  "Information": "Informationen",
  "About the archive": "Über das Archiv",
  "Privacy & launch notes": "Datenschutz & Hinweise zum Start",
  "© sireeenity. · Local prototype": "© sireeenity. · Lokaler Prototyp",
  "Everything I've learned,": "Alles, was ich gelernt habe,",
  "everything I'm still learning.": "und noch lernen werde.",
  "Germany edition · Est. 2023": "Deutschland-Ausgabe · Seit 2023",
  "Beyond B2.": "Über B2 hinaus.",
  "Beyond the textbooks.": "Mehr als Lehrbuchwissen.",
  "Practical medical German, clinical learning and printable study reviewers — created from the perspective of an international nurse in Germany.": "Pflegedeutsch für den Alltag, klinisches Wissen und Lernskripte zum Ausdrucken – aus der Perspektive einer internationalen Pflegefachkraft in Deutschland.",
  "Explore the Pflege Library ↗": "Pflegebibliothek entdecken ↗",
  "Browse digital reviewers": "Digitale Lernskripte ansehen",
  "01 / THE PFLEGE LIBRARY": "01 / DIE PFLEGEBIBLIOTHEK",
  "Learn beyond the classroom.": "Lernen über den Unterricht hinaus.",
  "Practical nursing knowledge, one chapter at a time. Browse the learning roadmap and preview each topic.": "Praktisches Pflegewissen, Kapitel für Kapitel. Entdecke die Lernübersicht und die einzelnen Themen.",
  "Search chapters": "Kapitel suchen",
  "Find a topic: Übergabe, ICU, Perfusor…": "Thema suchen: Übergabe, Intensivpflege, Perfusor…",
  "Sample lesson": "Beispiellektüre",
  "Planned chapter": "Geplantes Kapitel",
  "Preview chapter": "Kapitel ansehen",
  "Working on the Station": "Arbeiten auf der Station",
  "Intensive Care": "Intensivpflege",
  "Stroke Unit": "Stroke Unit",
  "Medication library": "Medikamentenbibliothek",
  "Nursing across borders": "Pflege über Grenzen hinweg",
  "German vocabulary, real usage and practice phrases.": "Deutscher Wortschatz, Anwendung im Alltag und Übungssätze.",
  "A searchable reference for everyday hospital language.": "Ein durchsuchbares Nachschlagewerk für den Klinikalltag.",
  "BSN vs. Ausbildung; Philippines, Germany and the USA.": "BSN und Ausbildung im Vergleich: Philippinen, Deutschland und USA.",
  "Übergabe, documentation, shifts and teamwork.": "Übergabe, Dokumentation, Schichtdienst und Teamarbeit.",
  "Monitoring, assessments and clinical learning.": "Monitoring, Einschätzung und klinisches Fachwissen.",
  "Perfusor, Infusomat, EKG, suction and more.": "Perfusor, Infusomat, EKG, Absaugen und mehr.",
  "Neurology, aphasia, assessments and terminology.": "Neurologie, Aphasie, Einschätzungen und Fachbegriffe.",
  "Indications, safety and nursing considerations.": "Indikationen, Sicherheit und pflegerische Aspekte.",
  "View the full nursing library ↗": "Zur gesamten Pflegebibliothek ↗",
  "Discover membership ↗": "Mitgliedschaft entdecken ↗",
  "02 / THE SERENITY STUDY SERIES": "02 / DIE SERENITY-LERNREIHE",
  "Make it your own.": "Lerne auf deine Art.",
  "A few of the planned digital editions.": "Eine Auswahl der geplanten digitalen Ausgaben.",
  "All six reviewers ↗": "Alle sechs Lernskripte ↗",
  "STUDY NOTES · PDF": "LERNUNTERLAGEN · PDF",
  "Medical German Reviewer": "Lernskript Pflegedeutsch",
  "Kenntnisprüfung Reviewer": "Lernskript zur Kenntnisprüfung",
  "Printable Nursing Flashcards": "Pflege-Lernkarten zum Ausdrucken",
  "Intensive Care Notebook": "Lernheft Intensivpflege",
  "Stroke Unit Reviewer": "Lernskript Stroke Unit",
  "Übergabe & Documentation Workbook": "Arbeitsheft Übergabe & Dokumentation",
  "Everyday nursing vocabulary, useful phrases and example sentences for the Station.": "Pflegewortschatz, nützliche Formulierungen und Beispielsätze für die Station.",
  "A structured companion for preparing for the nursing recognition examination.": "Ein strukturierter Begleiter zur Vorbereitung auf die Kenntnisprüfung.",
  "Small printable cards for practicing medical German away from the screen.": "Kleine Lernkarten zum Ausdrucken und Üben ohne Bildschirm.",
  "A visual notebook for reviewing intensive care concepts and terminology.": "Ein visuelles Lernheft für Konzepte und Fachbegriffe der Intensivpflege.",
  "A study companion for neurological nursing and Stroke Unit terminology.": "Ein Lernbegleiter zur neurologischen Pflege und Fachsprache der Stroke Unit.",
  "Practice structured handovers and clear nursing documentation in German.": "Strukturierte Übergaben und klare Pflegedokumentation auf Deutsch üben.",
  "Proposed one-time price": "Vorgeschlagener Einmalpreis",
  "Preview ↗": "Vorschau ↗",
  "Try before you decide.": "Erst ausprobieren, dann entscheiden.",
  "Five useful nursing words, with practical German sentences.": "Fünf nützliche Pflegewörter mit praktischen deutschen Beispielsätzen.",
  "Download free PDF ↓": "Kostenloses PDF herunterladen ↓",
  "03 / THE SERENITY LEARNING COLLECTION": "03 / DIE SERENITY-LERNSAMMLUNG",
  "Two ways to learn.": "Zwei Wege zum Lernen.",
  "Choose ongoing online learning or build your own collection of printable study notes.": "Lerne fortlaufend online oder erstelle deine eigene Sammlung von Lernunterlagen zum Ausdrucken.",
  "DIGITAL SUBSCRIPTION": "DIGITALES ABO",
  "The Pflege Membership": "Die Pflege-Mitgliedschaft",
  "The Pflege membership.": "Die Pflege-Mitgliedschaft.",
  "/ month": "/ Monat",
  "For international nurses who want to feel more confident on the Station.": "Für internationale Pflegekräfte, die sich auf der Station sicherer fühlen möchten.",
  "Medical German and abbreviations": "Pflegedeutsch und Abkürzungen",
  "ICU, Stroke Unit and hospital devices": "Intensivpflege, Stroke Unit und medizinische Geräte",
  "Übergabe and documentation examples": "Beispiele für Übergabe und Dokumentation",
  "Interactive learning and planned research updates": "Interaktives Lernen und geplante Forschungsupdates",
  "Bonus: Nurse Math financial guide": "Bonus: Finanzratgeber Nurse Math",
  "Explore the membership": "Mitgliedschaft entdecken",
  "Online library access. Premium printable reviewers sold separately.": "Zugang zur Online-Bibliothek. Premium-Lernskripte zum Ausdrucken sind separat erhältlich.",
  "DIGITAL DOWNLOADS": "DIGITALE DOWNLOADS",
  "from · one-time": "ab · einmalig",
  "For nurses who love to highlight, print, annotate and study at their own pace.": "Für Pflegekräfte, die gerne markieren, ausdrucken, Notizen machen und im eigenen Tempo lernen.",
  "Printable PDFs, flashcards and reviewers": "PDFs, Lernkarten und Lernskripte zum Ausdrucken",
  "Study offline on paper or your tablet": "Offline auf Papier oder Tablet lernen",
  "No membership required for individual purchases": "Keine Mitgliedschaft für Einzelkäufe erforderlich",
  "Explore digital study materials": "Digitale Lernmaterialien entdecken",
  "One-time purchases, yours to keep when available.": "Einmalkäufe, die du nach Veröffentlichung dauerhaft behalten kannst.",
  "Launch preview · €5.99 monthly membership is the planned price. Digital product prices are proposed. Checkout is not yet active.": "Startvorschau · 5,99 € pro Monat sind als Mitgliedspreis vorgesehen. Produktpreise sind Vorschläge. Der Bezahlvorgang ist noch nicht aktiv.",
  "04 / A LITTLE LEARNING EVERY DAY": "04 / JEDEN TAG ETWAS LERNEN",
  "Always learning.": "Immer weiterlernen.",
  "Do you know what this means on the Station?": "Weißt du, was das auf der Station bedeutet?",
  "Example usage in everyday nursing.": "Beispiel aus dem Pflegealltag.",
  "a little lesson for today…": "eine kleine Lektion für heute …",
  "Hide meaning": "Bedeutung verbergen",
  "Reveal meaning": "Bedeutung anzeigen",
  "Another word →": "Nächstes Wort →",
  "Browse all words ↗": "Alle Wörter ansehen ↗",
  "Food for Thought": "Denkanstöße",
  "“There has to be more to life than simply surviving.”": "„Das Leben muss mehr sein als bloßes Überleben.“",
  "a note to carry with you.": "ein Gedanke zum Mitnehmen.",
  "Open a small reminder": "Eine kleine Erinnerung öffnen",
  "Rest, curiosity and the things you enjoy also deserve a place in your life.": "Ruhe, Neugier und die Dinge, die dir Freude machen, verdienen ebenfalls einen Platz in deinem Leben.",
  "Read the journal preview ↗": "Journal-Vorschau lesen ↗",
  "05 / BEYOND THE SCRUBS": "05 / AUSSERHALB DER KLINIK",
  "Life outside the hospital.": "Das Leben außerhalb der Klinik.",
  "Personal stories and practical guides for life abroad.": "Persönliche Geschichten und praktische Ratgeber für das Leben im Ausland.",
  "Moving abroad, Anerkennung, apartments and travel.": "Auswandern, Anerkennung, Wohnungssuche und Reisen.",
  "Payslips, budgeting, investing and financial independence.": "Gehaltsabrechnung, Budgetplanung, Geldanlage und finanzielle Unabhängigkeit.",
  "Vlogs, photography, hobbies and Food for Thought.": "Vlogs, Fotografie, Hobbys und Denkanstöße.",
  "THE GERMANY GUIDE / ANERKENNUNG": "DEUTSCHLAND-RATGEBER / ANERKENNUNG",
  "Your road to Germany.": "Dein Weg nach Deutschland.",
  "From qualification to recognition.": "Vom Abschluss zur Anerkennung.",
  "Five steps to understand the process of becoming a recognized nurse in Germany. Start where you are.": "Fünf Schritte zur Anerkennung als Pflegefachkraft in Deutschland. Beginne dort, wo du gerade stehst.",
  "YOUR MILESTONE": "DEIN MEILENSTEIN",
  "Language preparation": "Sprachvorbereitung",
  "Build your German foundation.": "Baue deine Deutschkenntnisse auf.",
  "Work towards B2 German and practise the language you will use on the ward.": "Lerne Deutsch bis B2 und übe die Sprache, die du auf der Station brauchst.",
  "Learn everyday and medical German": "Alltagsdeutsch und Pflegedeutsch lernen",
  "Check accepted B2 certificates": "Anerkannte B2-Zertifikate prüfen",
  "Prepare for clinical communication": "Auf die Kommunikation im Klinikalltag vorbereitet sein",
  "Prepare your German": "Deutsch vorbereiten",
  "Start language training alongside your document preparation. In Berlin, the B2 certificate can be submitted after the initial application.": "Beginne parallel zur Dokumentenvorbereitung mit dem Sprachkurs. In Berlin kann das B2-Zertifikat nach der Antragstellung nachgereicht werden.",
  "Explore Medical German ↗": "Pflegedeutsch entdecken ↗",
  "Prepare your application.": "Bereite deinen Antrag vor.",
  "Gather your qualifications and apply to the competent authority for your intended place of work.": "Sammle deine Qualifikationsnachweise und stelle den Antrag bei der für deinen geplanten Arbeitsort zuständigen Behörde.",
  "Diploma, transcript, ID and CV": "Abschluss, Fächerübersicht, Ausweis und Lebenslauf",
  "Translations and evidence of experience": "Übersetzungen und Berufserfahrungsnachweise",
  "Recognition application submitted": "Anerkennungsantrag gestellt",
  "Check the documents": "Unterlagen prüfen",
  "Use the authority’s current checklist rather than a generic document list. Ask which copies, translations and additional evidence are required before paying for them.": "Nutze die aktuelle Checkliste der zuständigen Behörde. Kläre vorab, welche Kopien, Übersetzungen und weiteren Nachweise verlangt werden.",
  "Explore the Germany Guide ↗": "Deutschland-Ratgeber entdecken ↗",
  "Understand your decision.": "Verstehe deinen Bescheid.",
  "The authority assesses your qualifications and relevant experience, unless you choose an available waiver route.": "Die Behörde prüft deine Qualifikation und relevante Berufserfahrung, sofern du nicht auf eine mögliche Gleichwertigkeitsprüfung verzichtest.",
  "Read the official Bescheid": "Offiziellen Bescheid lesen",
  "Check any substantial differences": "Wesentliche Unterschiede prüfen",
  "Know your recognition pathway": "Deinen Anerkennungsweg kennen",
  "Understand the Bescheid": "Bescheid verstehen",
  "An equivalent qualification may proceed directly towards authorisation if the remaining requirements are met. Where differences remain, a compensation measure may be needed. Seek advice before waiving an equivalence assessment, as that decision cannot be reversed.": "Bei gleichwertiger Qualifikation kann die Berufserlaubnis erteilt werden, wenn die übrigen Voraussetzungen erfüllt sind. Bestehen Unterschiede, kann eine Ausgleichsmaßnahme nötig sein. Lass dich vor einem Verzicht auf die Gleichwertigkeitsprüfung beraten, da diese Entscheidung nicht rückgängig gemacht werden kann.",
  "Preview the recognition chapter ↗": "Kapitel zur Anerkennung ansehen ↗",
  "Close the knowledge gap.": "Gleiche Unterschiede aus.",
  "If required, demonstrate your nursing knowledge through an exam or an adaptation course.": "Falls erforderlich, weise deine Pflegekenntnisse durch eine Prüfung oder einen Anpassungslehrgang nach.",
  "Evidence of equivalent knowledge": "Nachweis gleichwertiger Kenntnisse",
  "Explore your options": "Möglichkeiten ansehen",
  "Choose the applicable pathway with the authority. The knowledge exam and adaptation course are alternatives, not two compulsory stages. Confirm the requirements before enrolling in a preparation programme.": "Wähle mit der Behörde den passenden Weg. Kenntnisprüfung und Anpassungslehrgang sind Alternativen, keine zwei Pflichtschritte. Kläre die Voraussetzungen vor der Anmeldung zu einem Vorbereitungskurs.",
  "Preview the exam reviewer ↗": "Lernskript zur Prüfung ansehen ↗",
  "Become a recognized nurse.": "Werde anerkannte Pflegefachkraft.",
  "Complete the remaining requirements and obtain authorisation to use the protected nursing title.": "Erfülle die übrigen Voraussetzungen und erhalte die Erlaubnis zum Führen der geschützten Berufsbezeichnung.",
  "B2, medical fitness and reliability": "B2, gesundheitliche Eignung und Zuverlässigkeit",
  "Permission to use the professional title": "Erlaubnis zum Führen der Berufsbezeichnung",
  "Authorised Pflegefachperson": "Anerkannte Pflegefachperson",
  "Complete recognition": "Anerkennung abschließen",
  "The authority issues the professional authorisation once all conditions have been fulfilled. Separately, confirm that your residence and work permission allow the employment you plan to take up.": "Die Behörde erteilt die Berufserlaubnis, sobald alle Voraussetzungen erfüllt sind. Prüfe separat, ob dein Aufenthalts- und Arbeitsrecht die geplante Beschäftigung erlaubt.",
  "Continue learning in the Pflege Library ↗": "In der Pflegebibliothek weiterlernen ↗",
  "General pathway for qualifications from outside the EU/EEA/Switzerland. Steps can overlap or be skipped; visa requirements and timing vary. Verified 1 December 2026.": "Allgemeiner Weg für Abschlüsse außerhalb der EU, des EWR und der Schweiz. Schritte können sich überschneiden oder entfallen; Visavoraussetzungen und Dauer variieren. Geprüft am 1. Dezember 2026.",
  "Official recognition portal ↗": "Offizielles Anerkennungsportal ↗",
  "Berlin requirements ↗": "Voraussetzungen in Berlin ↗",
  "Free guide · For international nurses": "Kostenloser Ratgeber · Für internationale Pflegekräfte",
  "Back to homepage ↗": "Zur Startseite ↗",
  "View the full roadmap ↗": "Den gesamten Ablauf ansehen ↗",
  "Anerkennung roadmap": "Ablauf der Anerkennung",
  "Anerkennung roadmap ↗": "Ablauf der Anerkennung ↗",
  "What to do": "Was zu tun ist",
  "Your milestone": "Dein Meilenstein",
  "All five steps": "Alle fünf Schritte",
  "Next step ↗": "Nächster Schritt ↗",
  "THE SERENITY STUDY SERIES": "DIE SERENITY-LERNREIHE",
  "Downloadable study companions for international nurses. Learn online with the membership, or buy individual PDFs to study offline when the shop launches.": "Digitale Lernbegleiter für internationale Pflegekräfte. Lerne online mit der Mitgliedschaft oder kaufe nach dem Shop-Start einzelne PDFs zum Offline-Lernen.",
  "PDF reviewers · Print or annotate digitally": "PDF-Lernskripte · Ausdrucken oder digital kommentieren",
  "Online library · €5.99/month ↗": "Online-Bibliothek · 5,99 €/Monat ↗",
  "Search study materials": "Lernmaterialien suchen",
  "Find a reviewer…": "Lernskript suchen …",
  "Category": "Kategorie",
  "All topics": "Alle Themen",
  "All categories": "Alle Kategorien",
  "Language": "Sprache",
  "Exam prep": "Prüfungsvorbereitung",
  "Clinical": "Klinisches Wissen",
  "Catalog preview: no paid reviewer files, purchases or checkout are enabled yet. The free sample is an original draft PDF.": "Katalogvorschau: Kostenpflichtige Lernskripte und Käufe sind noch nicht verfügbar. Die kostenlose Leseprobe ist ein eigener PDF-Entwurf.",
  "Downloadable study material · Planned": "Digitales Lernmaterial · Geplant",
  "one-time · proposed": "einmalig · Preisvorschlag",
  "Planned contents": "Geplante Inhalte",
  "Download free PDF sample ↓": "Kostenlose PDF-Leseprobe herunterladen ↓",
  "A sample will be added when this reviewer is ready.": "Eine Leseprobe wird ergänzt, sobald dieses Lernskript fertig ist.",
  "Full reviewer coming soon. This is a product preview; payments are not connected.": "Das vollständige Lernskript folgt. Dies ist eine Produktvorschau; Zahlungen sind noch nicht möglich.",
  "← Back to study materials": "← Zurück zu den Lernmaterialien",
  "The membership": "Die Mitgliedschaft",
  "A growing learning library for international nurses. Learn medical German and explore practical nursing topics, at your own pace.": "Eine wachsende Lernbibliothek für internationale Pflegekräfte. Lerne Pflegedeutsch und praktische Pflegethemen im eigenen Tempo.",
  "Proposed membership": "Geplante Mitgliedschaft",
  "Medical German and nursing abbreviations": "Pflegedeutsch und Pflegeabkürzungen",
  "Station routines, documentation and Übergabe": "Stationsabläufe, Dokumentation und Übergabe",
  "Intensive care, Stroke Unit, devices and medications": "Intensivpflege, Stroke Unit, Geräte und Medikamente",
  "Planned flashcards, quizzes and study resources": "Geplante Lernkarten, Quiz und Lernmaterialien",
  "Bonus: Nurse Math payslip lesson": "Bonus: Nurse Math – Gehaltsabrechnung",
  "Downloadable reviewers are separate one-time purchases.": "Lernskripte zum Download sind separate Einmalkäufe.",
  "Visit the Study Shop ↗": "Zum Lernmaterial-Shop ↗",
  "Proposed membership. Only sample lessons are implemented; the full curriculum is planned. No checkout or payments are enabled.": "Geplante Mitgliedschaft. Bisher sind nur Beispiellektionen umgesetzt; der vollständige Lernplan ist in Vorbereitung. Zahlungen sind noch nicht möglich.",
  "Local developer preview": "Lokale Entwicklungsvorschau",
  "Log in to the demo": "Bei der Demo anmelden",
  "Open the project through the local Node server to test the protected sample. Static preview has no login.": "Öffne das Projekt über den lokalen Node-Server, um die geschützte Leseprobe zu testen. In der statischen Vorschau ist keine Anmeldung möglich.",
  "Local access code": "Lokaler Zugangscode",
  "Enter demo archive": "Demo-Archiv öffnen",
  "The local access code is in the project README.": "Der lokale Zugangscode steht in der README-Datei des Projekts.",
  "Welcome back.": "Willkommen zurück.",
  "Sign in to your learning space.": "Melde dich in deinem Lernbereich an.",
  "Member access": "Mitgliederzugang",
  "View membership pricing ↗": "Mitgliedspreise ansehen ↗",
  "The Pflege corner": "Die Pflege-Ecke",
  "A small sample of German nursing words and abbreviations, with English meanings and example sentences.": "Eine kleine Auswahl deutscher Pflegewörter und Abkürzungen mit englischen Bedeutungen und Beispielsätzen.",
  "Educational examples only. Abbreviations can vary across hospitals and contexts; always follow local clinical guidance.": "Nur Lernbeispiele. Abkürzungen können je nach Klinik und Kontext variieren; beachte immer die örtlichen klinischen Vorgaben.",
  "Search nursing terms": "Pflegebegriffe suchen",
  "Search RR, Blutdruck, handover…": "RR, Blutdruck, Übergabe suchen …",
  "Dark": "Dunkel",
  "Light": "Hell",
  "Switch to dark mode": "Zum dunklen Design wechseln",
  "Switch to light mode": "Zum hellen Design wechseln",
  "Monitoring": "Überwachung",
  "Diagnostics": "Diagnostik",
  "Devices": "Geräte",
  "Neurology": "Neurologie",
  "Daily work": "Pflegealltag",
  "Assessment": "Einschätzung",
  "No matching terms.": "Keine passenden Begriffe.",
  "No nursing chapters match this search. Try another word.": "Keine passenden Pflegekapitel. Versuche einen anderen Suchbegriff.",
  "No study materials match your search.": "Keine passenden Lernmaterialien gefunden.",
  "Nursing Across Borders — Germany Edition": "Nursing Across Borders — Deutschland-Ausgabe",
  "THE PERSONAL JOURNAL": "DAS PERSÖNLICHE JOURNAL",
  "Life beyond nursing.": "Das Leben neben der Pflege.",
  "One little story at a time.": "Eine kleine Geschichte nach der anderen.",
  "The personal journal": "Das persönliche Journal",
  "The complete archives": "Das gesamte Archiv",
  "The archives": "Das Archiv",
  "Archives": "Archiv",
  "Table of contents": "Inhaltsverzeichnis",
  "Browse the library": "Bibliothek durchsuchen",
  "Study materials ↗": "Lernmaterialien ↗",
  "Preview / planned": "Vorschau / geplant",
  "Chapter preview · Draft outline": "Kapitelvorschau · Entwurf",
  "Inside this chapter": "In diesem Kapitel",
  "Continue with the Pflege membership.": "Mit der Pflege-Mitgliedschaft weiterlernen.",
  "Explore the member resource.": "Mitgliederinhalte entdecken.",
  "More from the Germany Guide.": "Mehr aus dem Deutschland-Ratgeber.",
  "This guide is a planned public article. Full text has not been published yet.": "Dieser Ratgeber ist als öffentlicher Artikel geplant. Der vollständige Text wurde noch nicht veröffentlicht.",
  "Explore the membership preview. Full lessons are not published yet.": "Entdecke die Mitgliedschaftsvorschau. Die vollständigen Lektionen sind noch nicht veröffentlicht.",
  "Explore membership ↗": "Mitgliedschaft entdecken ↗",
  "Browse the Germany Guide ↗": "Deutschland-Ratgeber ansehen ↗",
  "Try the public Pflege dictionary ↗": "Das öffentliche Pflegewörterbuch ausprobieren ↗",
  "← Previous chapter": "← Vorheriges Kapitel",
  "Next chapter →": "Nächstes Kapitel →",
  "The Pflege membership": "Die Pflege-Mitgliedschaft",
  "Grow your nursing knowledge.": "Erweitere dein Pflegewissen.",
  "One lesson at a time.": "Lektion für Lektion.",
  "Explore the planned nursing learning library, with Nurse Math as an additional member resource.": "Entdecke die geplante Pflegebibliothek mit Nurse Math als zusätzlichem Mitgliederangebot.",
  "Moving to Germany and building a life abroad.": "Nach Deutschland ziehen und ein Leben im Ausland aufbauen.",
  "My journey from the Philippines to Germany, becoming a recognized nurse, finding a home and exploring life abroad.": "Mein Weg von den Philippinen nach Deutschland, zur Anerkennung, zur eigenen Wohnung und zum Leben im Ausland.",
  "I want to learn nursing and medical German.": "Ich möchte Pflegewissen und Pflegedeutsch lernen.",
  "A growing collection of everyday clinical knowledge, from words to devices.": "Eine wachsende Sammlung klinischen Alltagswissens – von Fachbegriffen bis zu Geräten.",
  "Understand your payslip and make sense of money.": "Die Gehaltsabrechnung verstehen und Finanzen im Griff behalten.",
  "Nurse math, financial literacy and the reality of being an eldest daughter abroad.": "Nurse Math, Finanzwissen und das Leben als älteste Tochter im Ausland.",
  "Pflege words I use on the Station": "Pflegewörter, die ich auf der Station verwende",
  "Medical abbreviations A–Z": "Medizinische Abkürzungen A–Z",
  "Intensive care fundamentals": "Grundlagen der Intensivpflege",
  "Understanding hospital devices": "Medizinische Geräte verstehen",
  "The Stroke Unit": "Die Stroke Unit",
  "The medication library": "Die Medikamentenbibliothek",
  "Nurse Math: Understanding your Gehaltsabrechnung": "Nurse Math: Deine Gehaltsabrechnung verstehen",
  "A beginner-friendly guide to base pay, shift differentials, weekend pay and Einspringzulage.": "Ein einfacher Ratgeber zu Grundgehalt, Schichtzuschlägen, Wochenendzuschlägen und Einspringzulage.",
  "Daily vocabulary and abbreviations": "Alltagswortschatz und Abkürzungen",
  "Practical example sentences": "Praktische Beispielsätze",
  "Printable review exercises": "Übungen zum Ausdrucken",
  "Revision roadmap": "Lernplan zur Wiederholung",
  "Fictional practice scenarios": "Fiktive Übungsfälle",
  "Self-assessment exercises": "Übungen zur Selbsteinschätzung",
  "Monitoring concepts": "Grundlagen des Monitorings",
  "Common ICU vocabulary": "Häufige Begriffe der Intensivpflege",
  "Safety and learning checks": "Sicherheits- und Lernfragen",
  "Neurological vocabulary": "Neurologischer Wortschatz",
  "Stroke care concepts": "Grundlagen der Schlaganfallpflege",
  "Fictional learning scenarios": "Fiktive Lernfälle",
  "German and English terms": "Deutsche und englische Begriffe",
  "Example phrases": "Beispielformulierungen",
  "Print-and-cut layout": "Zum Ausdrucken und Ausschneiden",
  "Fictional handover examples": "Fiktive Übergabebeispiele",
  "Documentation language": "Sprache der Dokumentation",
  "Writing exercises": "Schreibübungen"
};
// Replaces exact English strings already on the page. It does not call a translation service.
let language = 'en';
try {
  if (localStorage.getItem('serenity-language') === 'de') language = 'de';
} catch {}

const root = document.documentElement;
const originals = new WeakMap();
const attrOriginals = new WeakMap();

const t = text => {
  const key = text.trim();
  if (Object.hasOwn(dictionary, key)) return text.replace(key, dictionary[key]);

  let out = key;
  out = out
    .replace(/^([0-9]+) planned study materials$/, '$1 geplante Lernmaterialien')
    .replace(/^([0-9]+) terms found$/, '$1 Begriffe gefunden')
    .replace(/^([0-9]+) nursing chapters found$/, '$1 Pflegekapitel gefunden')
    .replace(/^([0-9]+) chapters found$/, '$1 Kapitel gefunden')
    .replace(/^([0-9]+) chapters planned$/, '$1 geplante Kapitel')
    .replace(/^\/ Step ([0-9]+) of 5$/, '/ Schritt $1 von 5')
    .replace(/^STEP (\d+) · /, 'SCHRITT $1 · ')
    .replace(/^SERENITY STUDY SERIES \//, 'SERENITY-LERNREIHE /');

  if (key.endsWith(' · Digital PDF')) {
    const category = key.split(' · ')[0];
    out = (dictionary[category] || category) + ' · Digitales PDF';
  }
  if (key.startsWith('Pflegewort des Tages · ')) {
    const category = key.split(' · ')[1];
    out = 'Pflegewort des Tages · ' + (dictionary[category] || category);
  }
  if (/^€\d+\.\d{2}$/.test(key)) out = key.slice(1).replace('.', ',') + ' €';
  return text.replace(key, out);
};
window.serenityTranslate = t;

function textNode(node) {
  const prior = originals.get(node);
  const original = prior && node.nodeValue === prior.translated ? prior.original : node.nodeValue;
  if (!original.trim()) return;
  const translated = t(original);
  if (language === 'de' && original !== translated) {
    originals.set(node, { original, translated });
    if (node.nodeValue !== translated) node.nodeValue = translated;
  } else {
    if (node.nodeValue !== original) node.nodeValue = original;
    originals.delete(node);
  }
}

function scan(element) {
  if (!element) return;
  element.querySelectorAll('option:not([value])').forEach(option => {
    option.value = option.textContent;
  });

  const skip = 'script,style,svg,.language-switch,code,pre,.word-answer strong,.term p:not(.eyebrow)';
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  let node;
  while (node = walker.nextNode()) textNode(node);

  element.querySelectorAll('[placeholder],[aria-label]').forEach(el => {
    if (el.closest('.language-switch')) return;
    const records = attrOriginals.get(el) || {};
    for (const attr of ['placeholder', 'aria-label']) {
      if (!el.hasAttribute(attr)) continue;
      const current = el.getAttribute(attr);
      const prev = records[attr];
      const original = prev && current === prev.translated ? prev.original : current;
      const translated = t(original);
      if (language === 'de' && translated !== original) {
        records[attr] = { original, translated };
        if (current !== translated) el.setAttribute(attr, translated);
      } else {
        if (current !== original) el.setAttribute(attr, original);
        delete records[attr];
      }
    }
    attrOriginals.set(el, records);
  });
}

let queued = false;
const observer = new MutationObserver(() => {
  if (queued) return;
  queued = true;
  queueMicrotask(() => {
    queued = false;
    applyText();
  });
});

function applyText() {
  observer.disconnect();
  scan(document.body);
  // The public prototype has not been fully translated; keep that visible.
  const note = document.querySelector('#language-note');
  if (note) note.hidden = language !== 'de';
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-label', 'placeholder']
  });
}

function setLanguage(next) {
  language = next;
  root.lang = next;
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === next));
  }
  try { localStorage.setItem('serenity-language', next); } catch {}
  applyText();
}

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
}
setLanguage(language);
})();
