(function () {
  window.PflegeData = window.PflegeData || {};
  window.PflegeData.grammar = {
    topics: [
      {
        id: "gr-01",
        title: "Konjunktiv II",
        badge: "Höflichkeit & Hypothesen",
        level: "B1–B2+",
        summary: "Im Vorstellungsgespräch hilft der Konjunktiv II bei höflichen Fragen, beruflichen Wünschen und typischen „Was würden Sie tun, wenn …?“-Situationsfragen aus dem Pflegealltag.",
        ruleBox: [
          {
            pattern: "würde + Infinitiv",
            explanation: "Standardform für fast alle Verben im gesprochenen Deutsch und bei hypothetischen Handlungen.",
            example: "In einer Notfallsituation würde ich zuerst ruhig bleiben und sofort Hilfe rufen."
          },
          {
            pattern: "wäre / hätte / könnte / sollte / dürfte / müsste",
            explanation: "Diese zentralen Verben nutzen im Konjunktiv II direkt ihre eigene Form (nicht „würde sein“ oder „würde können“).",
            example: "Wenn ich unsicher wäre, könnte ich jederzeit meine Praxisanleiterin fragen."
          },
          {
            pattern: "würde gern / hätte gern + Nomen",
            explanation: "Drückt Wünsche, Ziele und höfliche Bitten im Gespräch besonders respektvoll aus.",
            example: "Ich würde gern mehr über den Ablauf der Rotation zwischen den Stationen erfahren."
          },
          {
            pattern: "Wenn + Konjunktiv II, würde/könnte …",
            explanation: "Zweiteilige Hypothese für Fallbeispiele: Das Verb steht im wenn-Satz am Ende, im Hauptsatz direkt nach dem Komma.",
            example: "Wenn ein Patient die Pflege ablehnen würde, hätte ich zuerst ein ruhiges Gespräch mit ihm."
          }
        ],
        interviewExamples: [
          {
            de: "Wenn mir ein Fehler passieren würde, würde ich ihn sofort transparent melden, damit der Patient sicher bleibt.",
            en: "If a mistake happened to me, I would report it transparently right away so that the patient stays safe.",
            note: "Zeigt Verantwortungsbewusstsein und sichere Satzstellung im hypothetischen Fallbeispiel."
          },
          {
            de: "Könnten Sie mir bitte erklären, wie die Praxisanleitung im ersten Ausbildungsjahr organisiert ist?",
            en: "Could you please explain to me how clinical mentoring is organized in the first year of training?",
            note: "Viel professioneller und höflicher als die direkte Frage „Wie ist das organisiert?“."
          },
          {
            de: "Langfristig wäre es mein Wunsch, nach der Ausbildung Erfahrung auf einer Intensivstation zu sammeln.",
            en: "In the long term, it would be my wish to gain experience in an intensive care unit after training.",
            note: "„wäre es mein Wunsch“ klingt motiviert, realistisch und sprachlich sicher (B2+)."
          },
          {
            de: "An Ihrer Stelle würde ich zunächst die Bedürfnisse des Bewohners anhören, bevor ich eine Lösung anbiete.",
            en: "In your place, I would first listen to the resident’s needs before offering a solution.",
            note: "Typische Formulierung für Rollenspiele und Konfliktfragen im Interview."
          }
        ],
        commonMistake: {
          wrong: "Wenn ich eine Frage habe, ich würde die Praxisanleiterin fragen.",
          right: "Wenn ich eine Frage hätte, würde ich die Praxisanleiterin fragen.",
          why: "Bei hypothetischen Fragen stehen beide Satzteile im Konjunktiv II, und nach dem Nebensatz beginnt der Hauptsatz direkt mit dem Verb („würde ich“)."
        },
        exercises: [
          {
            type: "choice",
            prompt: "In einer Stresssituation ___ ich zuerst das Team informieren.",
            hint: "Konjunktiv II von werden",
            options: ["werde", "würde", "wäre", "hatte"],
            answer: 1,
            explain: "Für hypothetische Interviewfragen („Was würden Sie tun?“) nutzen wir „würde + Infinitiv“."
          },
          {
            type: "choice",
            prompt: "Wenn ich mir bei der Dosierung unsicher ___, würde ich sofort eine Pflegefachkraft fragen.",
            hint: "Eigene Konjunktiv-II-Form von sein",
            options: ["wäre", "bin", "war", "werde"],
            answer: 0,
            explain: "Bei „sein“ verwenden wir im Konjunktiv II immer die eigene Form „wäre“, nicht „bin“ oder „würde sein“."
          },
          {
            type: "fill",
            prompt: "Ich ___ gern mehr über den Ablauf der Praxisanleitung erfahren. (würde / werde)",
            hint: "Höfliche Bitte im Konjunktiv II",
            answer: "würde",
            explain: "„würde gern erfahren“ drückt Interesse höflich und professionell aus."
          }
        ]
      },
      {
        id: "gr-02",
        title: "Nebensätze",
        badge: "Kausal, konzessiv & final",
        level: "B1–B2",
        summary: "Gute Interviewantworten erklären nicht nur „was“, sondern auch „warum“, „trotz welcher Hürde“ und „mit welchem Ziel“. Mit klaren Nebensätzen wirken Ihre Antworten strukturiert und überzeugend.",
        ruleBox: [
          {
            pattern: "weil / da … Verb am Ende",
            explanation: "Nennt den Grund für Ihre Berufswahl, einen Wechsel oder eine Handlung. Das konjugierte Verb steht ganz am Ende.",
            example: "Ich möchte Pflegefachkraft werden, weil ich Menschen in schwierigen Lebensphasen direkt unterstützen kann."
          },
          {
            pattern: "obwohl … Verb am Ende",
            explanation: "Zeigt einen Gegensatz oder eine realistische Reflexion – ideal für Fragen zu Schichtdienst oder Belastbarkeit.",
            example: "Obwohl der Schichtdienst anspruchsvoll ist, schätze ich die Abwechslung im Klinikalltag."
          },
          {
            pattern: "dass / wenn / ob … Verb am Ende",
            explanation: "„dass“ leitet Aussagen ein, „wenn“ Bedingungen und „ob“ indirekte Ja/Nein-Fragen.",
            example: "Mir ist bewusst, dass zuverlässige Kommunikation Fehler verhindert."
          },
          {
            pattern: "damit (verschiedene Subjekte) vs. um … zu (gleiches Subjekt)",
            explanation: "Beide nennen ein Ziel. Hat der Nebensatz ein anderes Subjekt, nutzen wir „damit“; ist es dasselbe, reicht „um … zu“.",
            example: "Ich dokumentiere sorgfältig, damit die nächste Schicht informiert ist. / Ich übe Fachbegriffe, um sicher zu kommunizieren."
          }
        ],
        interviewExamples: [
          {
            de: "Ich habe mich für Ihre Einrichtung beworben, weil mir die Verknüpfung von Theorie und Praxis sehr wichtig ist.",
            en: "I applied to your facility because linking theory and practice is very important to me.",
            note: "Beantwortet „Warum bei uns?“ klar und mit korrekter Endstellung des Verbs."
          },
          {
            de: "Obwohl Deutsch nicht meine Muttersprache ist, habe ich mir bereits ein solides B2-Niveau erarbeitet.",
            en: "Although German is not my native language, I have already built up a solid B2 level.",
            note: "Ein starker Einstieg, um sprachliche Bedenken souverän zu entkräften."
          },
          {
            de: "Ich frage bei Unklarheiten lieber sofort nach, damit keine Missverständnisse bei der Versorgung entstehen.",
            en: "When something is unclear, I prefer to ask immediately so that no misunderstandings arise during care.",
            note: "Zwei verschiedene Subjekte („ich“ und „Missverständnisse“) verlangen „damit“."
          },
          {
            de: "Mir gefällt an diesem Beruf, dass man im Team arbeitet und jeden Tag etwas Sinnvolles beiträgt.",
            en: "What I like about this profession is that you work in a team and contribute something meaningful every day.",
            note: "Natürliche „dass“-Struktur für Motivationsfragen."
          }
        ],
        commonMistake: {
          wrong: "Ich lerne jeden Tag Deutsch, weil ich möchte sicher mit den Patienten sprechen.",
          right: "Ich lerne jeden Tag Deutsch, weil ich sicher mit den Patienten sprechen möchte.",
          why: "Nach „weil“ (wie auch nach „obwohl“, „dass“, „wenn“, „damit“) steht das konjugierte Verb am Ende des Nebensatzes."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Ich habe mich für Ihre Klinik entschieden, ___ hier eine strukturierte Praxisanleitung angeboten wird.",
            hint: "Kausale Konjunktion (Grund)",
            options: ["obwohl", "weil", "damit", "trotzdem"],
            answer: 1,
            explain: "„weil“ gibt den Grund für die Entscheidung an und stellt das Verb „wird“ ans Satzende."
          },
          {
            type: "choice",
            prompt: "Ich dokumentiere jede Maßnahme sofort, ___ meine Kolleginnen alle wichtigen Informationen haben.",
            hint: "Zweck mit zwei verschiedenen Subjekten (ich / Kolleginnen)",
            options: ["um", "weil", "damit", "ob"],
            answer: 2,
            explain: "Da Haupt- und Nebensatz unterschiedliche Subjekte haben („ich“ vs. „meine Kolleginnen“), brauchen wir „damit“."
          },
          {
            type: "fill",
            prompt: "___ die Arbeit manchmal körperlich anstrengend ist, macht mir der Pflegeberuf große Freude. (Obwohl / Weil)",
            hint: "Gegensatz / Einräumung am Satzanfang",
            answer: "Obwohl",
            explain: "„Obwohl“ verbindet die Anstrengung und die Freude als logischen Gegensatz."
          }
        ]
      },
      {
        id: "gr-03",
        title: "Relativsätze",
        badge: "Präzise Beschreibungen",
        level: "B1–B2+",
        summary: "Mit Relativsätzen beschreiben Sie Patienten, Aufgaben, Teams und Lernorte präzise in einem eleganten Satz – ohne ständig kurze Sätze aneinanderzureihen.",
        ruleBox: [
          {
            pattern: "Nominativ: der / die / das / die (Pl.)",
            explanation: "Das Relativpronomen ist das Subjekt im Relativsatz. Genus und Zahl richten sich nach dem Bezugswort.",
            example: "Ich schätze eine Pflegeschule, die mich individuell begleitet."
          },
          {
            pattern: "Akkusativ: den / die / das / die (Pl.)",
            explanation: "Wichtigste Änderung: Bei maskulinem Bezugswort wird aus „der“ im Akkusativ „den“.",
            example: "Der Dienstplan, den wir letzten Monat getestet haben, war sehr fair."
          },
          {
            pattern: "Dativ: dem / der / dem / denen (Pl.)",
            explanation: "Nach Dativverben (helfen, zuhören, danken, begegnen) oder Dativpräpositionen steht im Plural immer „denen“.",
            example: "Die Bewohnerinnen, denen ich täglich geholfen habe, fühlten sich sicher."
          },
          {
            pattern: "Präposition + Relativpronomen",
            explanation: "Die Präposition des Verbs steht direkt vor dem Relativpronomen und bestimmt dessen Fall.",
            example: "Die Station, auf der ich hospitiert habe, hatte eine sehr offene Lernkultur."
          }
        ],
        interviewExamples: [
          {
            de: "Das ist eine Tätigkeit, die sowohl Fachwissen als auch menschliche Wärme verlangt.",
            en: "This is a role that demands both specialist knowledge and human warmth.",
            note: "Typischer B2-Satz für „Warum Pflege?“ – Nominativ feminin „die“."
          },
          {
            de: "Den Patienten, dem wir bei der Mobilisation geholfen haben, konnten wir gut motivieren.",
            en: "We were able to motivate the patient whom we helped with mobilization.",
            note: "Zeigt sichere Kasusbeherrschung: „helfen + Dativ“ → „dem“."
          },
          {
            de: "Ich suche ein Team, auf das ich mich auch in stressigen Diensten verlassen kann.",
            en: "I am looking for a team that I can rely on even during stressful shifts.",
            note: "„sich verlassen auf + Akkusativ“ → neutral „auf das“."
          },
          {
            de: "Alle Erfahrungen, die ich im Praktikum gesammelt habe, bestärken mich in meinem Berufswunsch.",
            en: "All the experiences that I gained during my internship reinforce my career choice.",
            note: "Akkusativ Plural „die“ fasst praktische Vorerfahrung kompakt zusammen."
          }
        ],
        commonMistake: {
          wrong: "Das ist der Patient, der ich gestern geholfen habe.",
          right: "Das ist der Patient, dem ich gestern geholfen habe.",
          why: "Der Kasus richtet sich nach dem Verb im Relativsatz: „jemandem helfen“ verlangt den Dativ, also maskulin „dem“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Ich schätze ein Team, ___ offen kommuniziert und sich gegenseitig unterstützt.",
            hint: "Bezugswort: das Team (Nominativ)",
            options: ["der", "das", "den", "dem"],
            answer: 1,
            explain: "„Team“ ist neutral (das) und Subjekt im Relativsatz → Relativpronomen „das“."
          },
          {
            type: "choice",
            prompt: "Die Bewohnerinnen, ___ ich im Praktikum geholfen habe, waren sehr dankbar.",
            hint: "Plural + Dativ (helfen)",
            options: ["die", "der", "den", "denen"],
            answer: 3,
            explain: "Im Dativ Plural lautet das Relativpronomen immer „denen“ („jemandem helfen“)."
          },
          {
            type: "fill",
            prompt: "Das ist die Aufgabe, auf ___ ich mich besonders freue. (die / der)",
            hint: "„sich freuen auf“ + Akkusativ feminin",
            answer: "die",
            explain: "Nach „sich freuen auf“ folgt der Akkusativ; feminin bleibt es „die“."
          }
        ]
      },
      {
        id: "gr-04",
        title: "Passiv",
        badge: "Prozesse & Abläufe",
        level: "B1–B2+",
        summary: "In der Pflege stehen Abläufe, Standards und Patientensicherheit im Mittelpunkt – nicht nur die handelnde Person. Mit dem Vorgangspassiv beschreiben Sie Stationsroutinen und Regeln sachlich und fachsprachlich korrekt.",
        ruleBox: [
          {
            pattern: "Präsens: werden + Partizip II",
            explanation: "Beschreibt regelmäßige Abläufe, Standards und aktuelle Prozesse auf der Station.",
            example: "Vor jeder Pflegehandlung werden die Hände gründlich desinfiziert."
          },
          {
            pattern: "Präteritum: wurden + Partizip II",
            explanation: "Berichtet über abgeschlossene Abläufe in Praktika oder früheren Einsätzen.",
            example: "In meinem Praktikum wurden morgens zuerst die Vitalzeichen gemessen."
          },
          {
            pattern: "Perfekt: ist/sind + Partizip II + worden",
            explanation: "Wichtig: Im Passiv-Perfekt entfällt das „ge-“ → immer „worden“, niemals „geworden“!",
            example: "Die Übergabe ist bereits vollständig durchgeführt worden."
          },
          {
            pattern: "Modalverb + Partizip II + werden",
            explanation: "Drückt Vorschriften, Pflichten und Erlaubnisse professionell aus.",
            example: "Die ärztliche Schweigepflicht muss jederzeit streng eingehalten werden."
          }
        ],
        interviewExamples: [
          {
            de: "Beim Schichtwechsel werden alle wichtigen Beobachtungen strukturiert an das nächste Team übergeben.",
            en: "During the shift handover, all important observations are passed on to the next team in a structured way.",
            note: "Sachliche Beschreibung eines Kernprozesses in der Pflege."
          },
          {
            de: "Während meines Praktikums wurde ich von den Kolleginnen Schritt für Schritt in die Grundpflege eingearbeitet.",
            en: "During my internship, I was gradually trained in basic care by my colleagues.",
            note: "Natürliches Präteritum-Passiv mit „von + Dativ“ für die handelnde Gruppe."
          },
          {
            de: "Alle Hygieneregeln müssen im Umgang mit immungeschwächten Patienten konsequent beachtet werden.",
            en: "All hygiene rules must be strictly observed when caring for immunocompromised patients.",
            note: "Verbindet Modalverb und Passiv – typisches Niveau B2 für Fachfragen."
          },
          {
            de: "Mir wurde erklärt, dass die Theoriephasen und die Praxiseinsätze eng miteinander abgestimmt sind.",
            en: "It was explained to me that the theory blocks and practical placements are closely coordinated.",
            note: "Zeigt Vorbereitung auf das Ausbildungsgespräch."
          }
        ],
        commonMistake: {
          wrong: "Die Dokumentation ist von mir sofort gemacht geworden.",
          right: "Die Dokumentation ist von mir sofort gemacht worden.",
          why: "Im Perfekt des Vorgangspassivs verwenden wir die verkürzte Form „worden“ (ohne „ge-“)."
        },
        exercises: [
          {
            type: "choice",
            prompt: "In unserer Klinik ___ jeder neue Auszubildende jeden Morgen strukturiert eingearbeitet.",
            hint: "Vorgangspassiv Präsens (Singular)",
            options: ["ist", "wird", "hat", "kann"],
            answer: 1,
            explain: "Für einen regelmäßigen Ablauf im Vorgangspassiv Präsens brauchen wir „wird + Partizip II“."
          },
          {
            type: "choice",
            prompt: "Im Pflegealltag ___ die Schweigepflicht immer strikt eingehalten werden.",
            hint: "Notwendigkeit / gesetzliche Pflicht",
            options: ["hat", "wird", "muss", "ist"],
            answer: 2,
            explain: "„muss + Partizip II + werden“ drückt eine zwingende Pflicht im Passiv aus."
          },
          {
            type: "fill",
            prompt: "Der Medikamentenplan ist heute früh schon überprüft ___. (worden / geworden)",
            hint: "Partizip von werden im Vorgangspassiv Perfekt",
            answer: "worden",
            explain: "Im Passiv-Perfekt heißt es immer „worden“, nicht „geworden“."
          }
        ]
      },
      {
        id: "gr-05",
        title: "Infinitiv mit zu",
        badge: "Ziele, Pläne & Haltungen",
        level: "B1–B2",
        summary: "Die Infinitivkonstruktion mit „zu“ ist unverzichtbar, um Haltungen („Ich bin bereit, …“), Wichtigkeit („Es ist mir wichtig, …“) und Absichten („um … zu“) flüssig auszudrücken.",
        ruleBox: [
          {
            pattern: "Verb + …, + zu + Infinitiv",
            explanation: "Häufig nach planen, versuchen, lernen, beginnen, vorhaben, hoffen, sich vornehmen.",
            example: "Ich plane, meine Deutschkenntnisse parallel zur Ausbildung weiter auszubauen."
          },
          {
            pattern: "Nomen / Adjektiv + …, + zu + Infinitiv",
            explanation: "Besonders stark im Interview nach „Es ist wichtig / bereit / motiviert“ oder „die Möglichkeit / Bereitschaft / Fähigkeit“.",
            example: "Ich habe die Bereitschaft, auch am Wochenende und an Feiertagen zu arbeiten."
          },
          {
            pattern: "Trennbare Verben: Präfix + zu + Stamm",
            explanation: "Bei trennbaren Verben wird „zu“ als ein Wort zwischen Vorsilbe und Stamm gesetzt.",
            example: "Ich bin motiviert, aktiv an Fortbildungen teilzunehmen und Rückmeldungen anzunehmen."
          },
          {
            pattern: "um … zu / ohne … zu / anstatt … zu",
            explanation: "„um … zu“ = Ziel, „ohne … zu“ = etwas unterlassen, „anstatt … zu“ = Alternative wählen.",
            example: "Ich handle überlegt, ohne die Patienten unter Zeitdruck zu setzen."
          }
        ],
        interviewExamples: [
          {
            de: "Es ist mir sehr wichtig, den Bewohnern auf Augenhöhe zu begegnen und ihnen aufmerksam zuzuhören.",
            en: "It is very important to me to meet residents as equals and listen to them attentively.",
            note: "Perfektes Zusammenspiel von untrennbarem („zu begegnen“) und trennbarem Verb („zuzuhören“)."
          },
          {
            de: "Ich bin bereit, Verantwortung für meine Aufgaben zu übernehmen und mich im Team einzubringen.",
            en: "I am ready to take responsibility for my tasks and contribute to the team.",
            note: "Eine der stärksten Kernaussagen in jedem Arbeitgeber-Interview."
          },
          {
            de: "Anstatt bei Stress hektisch zu reagieren, versuche ich, meine Aufgaben klar zu priorisieren.",
            en: "Instead of reacting hectically under stress, I try to prioritize my tasks clearly.",
            note: "„Anstatt … zu“ zeigt reflektiertes Handeln und professionelle Selbststeuerung."
          },
          {
            de: "Ich freue mich auf die Möglichkeit, sowohl in der Klinik als auch im Pflegeheim praktische Erfahrungen zu sammeln.",
            en: "I look forward to the opportunity to gain practical experience in both hospitals and nursing homes.",
            note: "Nach „Möglichkeit“ folgt im Deutschen sehr natürlich ein Infinitivsatz mit „zu“."
          }
        ],
        commonMistake: {
          wrong: "Ich versuche immer, die Patienten ruhig zu aufklären.",
          right: "Ich versuche immer, die Patienten ruhig aufzuklären.",
          why: "Bei trennbaren Verben rutscht „zu“ in die Mitte zwischen Präfix und Verbstamm: „auf-zu-klären“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Ich bin motiviert, aktiv an Fortbildungen ___.",
            hint: "Trennbares Verb: teilnehmen",
            options: ["zu teilnehmen", "teilzunehmen", "teilnehmen zu", "zu nehmen teil"],
            answer: 1,
            explain: "Bei trennbaren Verben steht „zu“ direkt zwischen dem Präfix „teil-“ und dem Verbstamm „-nehmen“."
          },
          {
            type: "choice",
            prompt: "Ich dokumentiere sofort, ___ keine wichtigen Informationen zu vergessen.",
            hint: "Ziel / Zweck mit demselben Subjekt",
            options: ["damit", "um", "statt", "weil"],
            answer: 1,
            explain: "„um … zu + Infinitiv“ drückt einen Zweck aus, wenn beide Satzteile dasselbe Subjekt („ich“) haben."
          },
          {
            type: "fill",
            prompt: "Es ist mir wichtig, den Bewohnern aufmerksam ___. (zuzuhören / zu zuhören)",
            hint: "Zusammengeschriebene Infinitivform von zuhören",
            answer: "zuzuhören",
            explain: "Trennbare Verben mit „zu“ werden immer als ein einziges Wort geschrieben: „zuzuhören“."
          }
        ]
      },
      {
        id: "gr-06",
        title: "Präpositionen",
        badge: "Richtung, Fall & Verben",
        level: "B1–B2+",
        summary: "Präpositionen steuern Kasus und Bedeutung. Im Pflege-Interview machen besonders Wechselpräpositionen, Genitivpräpositionen („während des Praktikums“) und feste Verb-Präposition-Verbindungen den Unterschied zwischen B1 und B2+ aus.",
        ruleBox: [
          {
            pattern: "Dativ: aus, bei, mit, nach, seit, von, zu, gegenüber",
            explanation: "Diese Präpositionen verlangen immer den Dativ – besonders wichtig bei Zeitangaben und Personen.",
            example: "Seit zwei Jahren interessiere ich mich intensiv für die Arbeit mit älteren Menschen."
          },
          {
            pattern: "Akkusativ: durch, für, gegen, ohne, um",
            explanation: "Diese Präpositionen stehen immer mit dem Akkusativ.",
            example: "Ich engagiere mich gern für eine respektvolle Versorgung ohne Zeitdruck."
          },
          {
            pattern: "Wechselpräpositionen: Wo? → Dativ | Wohin? → Akkusativ",
            explanation: "Bei in, auf, an, neben, über, unter, vor, hinter, zwischen entscheidet Position (Dativ) vs. Richtung (Akkusativ).",
            example: "Ich arbeite auf der Station (Wo? Dativ). / Ich gehe auf die Station (Wohin? Akkusativ)."
          },
          {
            pattern: "Genitiv & feste Verbindungen",
            explanation: "„während“, „wegen“, „trotz“ nutzen schriftsprachlich den Genitiv. Verben wie „achten auf“, „teilnehmen an“, „stolz sein auf“ haben feste Präpositionen.",
            example: "Während der Ausbildung achte ich stets auf eine saubere Händehygiene."
          }
        ],
        interviewExamples: [
          {
            de: "Während meines Praktikums auf einer geriatrischen Station habe ich gelernt, geduldig und strukturiert zu arbeiten.",
            en: "During my internship on a geriatric ward, I learned to work patiently and in a structured way.",
            note: "Verbindet Genitiv („während meines Praktikums“) und Wechselpräposition („auf einer … Station“)."
          },
          {
            de: "Nach meiner Ausbildung möchte ich mich gern auf die Notfall- oder Intensivpflege spezialisieren.",
            en: "After my training, I would like to specialize in emergency or intensive care.",
            note: "Feste Verbindung „sich spezialisieren auf + Akkusativ“."
          },
          {
            de: "Ich gehe gern auf neue Kolleginnen und Kollegen zu, um schnell Teil des Teams zu werden.",
            en: "I like approaching new colleagues in order to quickly become part of the team.",
            note: "„zugehen auf + Akkusativ“ beschreibt proaktives Sozialverhalten."
          },
          {
            de: "Trotz des hohen Tempos im Klinikalltag bleibe ich gegenüber den Patienten stets freundlich.",
            en: "Despite the fast pace of everyday hospital life, I always stay friendly toward the patients.",
            note: "„trotz + Genitiv“ und „gegenüber + Dativ“ klingen sehr gewählt und souverän."
          }
        ],
        commonMistake: {
          wrong: "Ich habe ein Praktikum auf einer chirurgischen Station gemacht und möchte später in die Geriatrie arbeiten.",
          right: "Ich habe auf einer chirurgischen Station ein Praktikum gemacht und möchte später in der Geriatrie arbeiten.",
          why: "„arbeiten“ beschreibt einen Ort (Frage: Wo?), nicht eine Bewegung. Deshalb folgt bei „in“ der Dativ: „in der Geriatrie“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Während ___ Praktikums habe ich viel über die Grundpflege gelernt.",
            hint: "Genitiv neutral (das Praktikum)",
            options: ["dem", "den", "des", "der"],
            answer: 2,
            explain: "„während“ verlangt in korrekter Berufs- und Standardsprache den Genitiv: „während des Praktikums“."
          },
          {
            type: "choice",
            prompt: "Ich achte im Pflegealltag besonders ___ eine lückenlose Händehygiene.",
            hint: "Feste Präposition bei „achten“",
            options: ["für", "auf", "an", "über"],
            answer: 1,
            explain: "Die feste Verbverbindung lautet „achten auf + Akkusativ“."
          },
          {
            type: "fill",
            prompt: "Ich bin stolz ___ meine praktische Erfahrung im Seniorenheim. (auf / für)",
            hint: "Feste Präposition bei „stolz sein“",
            answer: "auf",
            explain: "„stolz sein auf + Akkusativ“ ist die einzig korrekte Präposition."
          }
        ]
      },
      {
        id: "gr-07",
        title: "Adjektivdeklination",
        badge: "Professionelle Wortwahl",
        level: "B1–B2+",
        summary: "Gute Adjektive wie „empathisch“, „zuverlässig“, „strukturiert“ oder „verantwortungsbewusst“ geben Ihren Antworten Tiefe. Die richtige Endung zeigt sprachliche Präzision auf B2-Niveau.",
        ruleBox: [
          {
            pattern: "Bestimmter Artikel (der / die / das)",
            explanation: "Fast immer „-e“ oder „-en“: Nominativ Sg. = -e, Akkusativ fem./neutr. = -e, sonst (inkl. Dativ, Genitiv & Plural) immer -en.",
            example: "Die praktische Ausbildung und der direkte Kontakt gefallen mir besonders gut."
          },
          {
            pattern: "Unbestimmter Artikel / Possessiv (ein / mein / kein)",
            explanation: "Im Nominativ Sg. zeigt das Adjektiv das Genus (-er/-e/-es). Im Akkusativ mask., Dativ, Genitiv und Plural steht -en.",
            example: "Ein ruhiger Ton hilft oft in einer belastenden Situation."
          },
          {
            pattern: "Nullartikel (ohne Artikel)",
            explanation: "Ohne Artikel übernimmt das Adjektiv die Endung des bestimmten Artikels (starke Deklination).",
            example: "Mit großem Respekt, hoher Geduld und echtem Engagement begegne ich allen Patienten."
          },
          {
            pattern: "Interview-Adjektive gezielt variieren",
            explanation: "Vermeiden Sie immer nur „gut“ oder „nett“. Nutzen Sie präzise Pflege-Adjektive.",
            example: "verantwortungsbewusste Arbeitsweise · kollegiales Team · fundierte Einarbeitung"
          }
        ],
        interviewExamples: [
          {
            de: "Mir ist eine fundierte theoretische Grundlage genauso wichtig wie eine praxisnahe Begleitung auf Station.",
            en: "A solid theoretical foundation is just as important to me as hands-on guidance on the ward.",
            note: "Beide Nominalphrasen stehen im Nominativ feminin mit unbestimmtem Artikel („eine … -e“)."
          },
          {
            de: "Durch meinen bisherigen Einsatz in der häuslichen Betreuung bringe ich schon gute Beobachtungsgabe mit.",
            en: "Through my previous work in home care, I already bring good observational skills.",
            note: "„meinen bisherigen Einsatz“ (Akk. mask. → -en) und „gute Beobachtungsgabe“ (Nullartikel fem. → -e)."
          },
          {
            de: "Ich begegne allen Bewohnerinnen und Bewohnern mit großem Respekt und offener Kommunikation.",
            en: "I treat all residents with great respect and open communication.",
            note: "Nullartikel im Dativ: mask. „großem“, fem. „offener“."
          },
          {
            de: "In einem interdisziplinären Team kann man die beste Lösung für jeden einzelnen Patienten finden.",
            en: "In an interdisciplinary team, you can find the best solution for each individual patient.",
            note: "Kombiniert Dativ neutral („einem interdisziplinären Team“) und Akkusativ mask. („jeden einzelnen Patienten“)."
          }
        ],
        commonMistake: {
          wrong: "Ich begegne allen Bewohnern mit großem Respekt und eine ruhige Stimme.",
          right: "Ich begegne allen Bewohnern mit großem Respekt und einer ruhigen Stimme.",
          why: "Die Präposition „mit“ regiert beide Nomen im Dativ. Feminin mit unbestimmtem Artikel lautet die Endung „einer ruhigen Stimme“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Ich suche eine ___ Ausbildung mit guter Praxisanleitung.",
            hint: "Akkusativ feminin mit unbestimmtem Artikel (eine)",
            options: ["fundierter", "fundierte", "fundierten", "fundiertes"],
            answer: 1,
            explain: "Nach „eine“ im Nominativ und Akkusativ feminin erhält das Adjektiv die Endung „-e“."
          },
          {
            type: "choice",
            prompt: "Mit ___ Geduld kann man auch schwierige Gespräche gut meistern.",
            hint: "Nullartikel im Dativ feminin (die Geduld)",
            options: ["großer", "große", "großen", "großem"],
            answer: 0,
            explain: "Ohne Artikel übernimmt das Adjektiv die Dativ-Endung von „der“ → „großer Geduld“."
          },
          {
            type: "fill",
            prompt: "In unserem Team legen wir Wert auf einen ___ Umgang. (respektvollen / respektvoller)",
            hint: "Akkusativ maskulin nach „einen“",
            answer: "respektvollen",
            explain: "Nach „einen“ (Akkusativ maskulin) steht am Adjektiv immer „-en“."
          }
        ]
      },
      {
        id: "gr-08",
        title: "Perfekt & Präteritum",
        badge: "Erfahrungen erzählen",
        level: "B1–B2",
        summary: "Im Bewerbungsgespräch sprechen Sie häufig über Ihren Lebenslauf, Praktika und gelöste Konflikte. Die natürliche Mischung aus Perfekt (für Aktionen) und Präteritum (für sein, haben, Modalverben) klingt absolut authentisch.",
        ruleBox: [
          {
            pattern: "Perfekt: haben / sein + Partizip II",
            explanation: "Standard für gesprochene Berichte über Erfahrungen. „sein“ nutzen wir bei Ortswechsel/Zustandswechsel (gehen, fahren, bleiben, werden).",
            example: "Im vergangenen Jahr habe ich ein Praktikum gemacht und bin jeden Morgen pünktlich erschienen."
          },
          {
            pattern: "Präteritum: sein, haben & Modalverben",
            explanation: "Im Gespräch klingen „war“, „hatte“, „konnte“, „musste“, „wollte“, „durfte“ viel flüssiger als deren Perfektformen.",
            example: "Der Anfang war herausfordernd, aber ich konnte mich schnell an den Rhythmus gewöhnen."
          },
          {
            pattern: "Partizip II ohne „ge-“",
            explanation: "Verben auf -ieren (dokumentieren → dokumentiert) und untrennbare Verben (unterstützen, verstehen, übernehmen) bilden das Partizip II ohne „ge-“.",
            example: "Ich habe die Pflegefachkräfte unterstützt und alle Beobachtungen genau dokumentiert."
          },
          {
            pattern: "Plusquamperfekt für Vorzeitigkeit (B2+)",
            explanation: "Mit „nachdem + hatte/war + Partizip II“ ordnen Sie zwei Ereignisse der Vergangenheit glasklar.",
            example: "Nachdem ich meinen B2-Kurs abgeschlossen hatte, habe ich meine Bewerbung abgeschickt."
          }
        ],
        interviewExamples: [
          {
            de: "Während meines Freiwilligendienstes habe ich Bewohner bei den Mahlzeiten begleitet und viele Gespräche geführt.",
            en: "During my voluntary service, I accompanied residents at meals and had many conversations.",
            note: "Sauberes Perfekt mit „haben“ für konkrete Aufgaben im Lebenslauf."
          },
          {
            de: "In einer Schicht hatten wir plötzlich zwei Notfälle gleichzeitig, aber wir konnten alles ruhig priorisieren.",
            en: "During one shift we suddenly had two emergencies at the same time, but we were able to prioritize everything calmly.",
            note: "Natürliches Präteritum bei „haben“ und „können“."
          },
          {
            de: "Nach meiner Ankunft in Deutschland bin ich zunächst in einen Intensivsprachkurs gegangen.",
            en: "After arriving in Germany, I first attended an intensive language course.",
            note: "Bewegungsverb „gehen“ verlangt das Hilfsverb „sein“."
          },
          {
            de: "Nachdem ich die Pflegehaut bei einem Patienten beobachtet hatte, meldete ich die Rötung sofort der Schichtleitung.",
            en: "After I had observed the skin condition on a patient, I immediately reported the redness to the shift lead.",
            note: "Plusquamperfekt + Präteritum zeigt souveräne Zeitfolge in Fachberichten."
          }
        ],
        commonMistake: {
          wrong: "Im Praktikum habe ich die Patienten unterstützt und ich bin sehr schnell gelernt.",
          right: "Im Praktikum habe ich die Patienten unterstützt und sehr schnell gelernt.",
          why: "„lernen“ beschreibt weder eine Bewegung noch einen Zustandswechsel und bildet das Perfekt immer mit „haben“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Im letzten Jahr ___ ich ein sechswöchiges Praktikum im Pflegeheim gemacht.",
            hint: "Hilfsverb für „machen“ im Perfekt",
            options: ["bin", "habe", "wurde", "hatte"],
            answer: 1,
            explain: "„machen“ bildet das Perfekt mit „haben“ → „habe … gemacht“."
          },
          {
            type: "choice",
            prompt: "In meiner Heimat ___ ich leider noch keine praktische Erfahrung auf einer Intensivstation sammeln.",
            hint: "Präteritum von können für vergangene Möglichkeit",
            options: ["konnte", "habe gekonnt", "werde können", "könnte"],
            answer: 0,
            explain: "Bei Modalverben nutzt man im gesprochenen Deutsch fast immer das Präteritum („konnte sammeln“)."
          },
          {
            type: "fill",
            prompt: "Nachdem ich mein Sprachzertifikat B2 erhalten ___, bewarb ich mich direkt bei Ihnen. (hatte / habe)",
            hint: "Plusquamperfekt vor einem Hauptsatz im Präteritum",
            answer: "hatte",
            explain: "Folgt der Hauptsatz im Präteritum („bewarb“), steht der „nachdem“-Satz im Plusquamperfekt („hatte erhalten“)."
          }
        ]
      },
      {
        id: "gr-09",
        title: "Modalverben",
        badge: "Regeln, Pflichten & Kompetenzen",
        level: "B1–B2",
        summary: "In der Pflege geht es ständig um Kompetenzen, Grenzen, Pflichten und Anordnungen. Der präzise Gebrauch von „dürfen“, „müssen“, „sollen“, „können“, „wollen“ und „möchten“ verhindert gefährliche Missverständnisse.",
        ruleBox: [
          {
            pattern: "können vs. dürfen",
            explanation: "„können“ = Fähigkeit/Möglichkeit; „dürfen“ = Erlaubnis oder rechtliche Befugnis (wichtig für Azubis!).",
            example: "Ich kann schon Puls messen, aber Medikamente darf ich noch nicht allein verteilen."
          },
          {
            pattern: "müssen vs. sollen",
            explanation: "„müssen“ = eigene/objektive Pflicht; „sollen“ = Auftrag, Empfehlung oder Weitergeben einer Anweisung.",
            example: "Alle Fachkräfte müssen dokumentieren. / Die Ärztin sagt, wir sollen den Blutdruck häufiger prüfen."
          },
          {
            pattern: "wollen vs. möchten",
            explanation: "„wollen“ klingt entschlossen/direkt; „möchten“ ist die höfliche und im Interview bevorzugte Form für Wünsche.",
            example: "Ich möchte mich fachlich weiterentwickeln und später Verantwortung übernehmen."
          },
          {
            pattern: "Achtung Negation: nicht müssen vs. nicht dürfen",
            explanation: "„nicht müssen“ = keine Pflicht (freiwillig). „nicht dürfen“ = striktes Verbot!",
            example: "Als Azubi darf ich Daten nicht weitergeben. / Am freien Tag muss ich nicht einspringen."
          }
        ],
        interviewExamples: [
          {
            de: "Als Auszubildende weiß ich genau, welche Tätigkeiten ich bereits allein übernehmen darf und wann ich nachfragen muss.",
            en: "As a trainee, I know exactly which tasks I am allowed to handle alone and when I must ask.",
            note: "Unterscheidet Befugnis („darf“) und Sicherheitspflicht („muss“) messerscharf."
          },
          {
            de: "Auch in hektischen Situationen kann ich Ruhe bewahren und meine Arbeitsschritte klar ordnen.",
            en: "Even in hectic situations, I can stay calm and organize my work steps clearly.",
            note: "Zeigt Belastbarkeit mit „können“."
          },
          {
            de: "Wenn mich die Stationsleitung bittet, eine Aufgabe anders zu erledigen, soll ich diese Rückmeldung ernst nehmen.",
            en: "If the ward manager asks me to perform a task differently, I am supposed to take that feedback seriously.",
            note: "Nutzt „sollen“ für Erwartung und Anweisung."
          },
          {
            de: "Nach erfolgreichem Abschluss möchte ich gern in Ihrem Haus bleiben und mich kontinuierlich fortbilden.",
            en: "After successfully completing my training, I would gladly like to stay at your facility and keep training.",
            note: "Höflicher und verbindlicher Ton mit „möchte gern“."
          }
        ],
        commonMistake: {
          wrong: "Als Auszubildende muss ich nicht allein über die Medikation entscheiden.",
          right: "Als Auszubildende darf ich nicht allein über die Medikation entscheiden.",
          why: "„nicht müssen“ heißt nur „es ist nicht nötig“. Ein rechtliches Verbot bzw. fehlende Kompetenz drückt man zwingend mit „nicht dürfen“ aus."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Ohne ärztliche Anordnung ___ Pflegekräfte bestimmte Medikamente nicht verabreichen.",
            hint: "Rechtliches Verbot / fehlende Erlaubnis",
            options: ["müssen", "dürfen", "wollen", "möchten"],
            answer: 1,
            explain: "Für ein klares Verbot verwenden wir im Deutschen „nicht dürfen“."
          },
          {
            type: "choice",
            prompt: "Wenn mich die Praxisanleiterin bittet, die Temperatur zu messen, weiß ich, was ich tun ___.",
            hint: "Auftrag / Anweisung einer anderen Person",
            options: ["soll", "darf", "möchte", "kann"],
            answer: 0,
            explain: "„sollen“ drückt einen Auftrag oder eine Anweisung von einer anderen Person aus."
          },
          {
            type: "fill",
            prompt: "Ich ___ mich langfristig zur Fachkraft für Intensivpflege weiterbilden. (möchte / muss)",
            hint: "Höflicher Berufswunsch",
            answer: "möchte",
            explain: "Berufliche Wünsche und Ziele formulieren wir im Interview höflich mit „möchte“."
          }
        ]
      },
      {
        id: "gr-10",
        title: "Konnektoren & komplexe Satzstrukturen",
        badge: "Flüssige B2-Argumentation",
        level: "B2–B2+",
        summary: "Zweiteilige Konnektoren und Adverbkonnektoren lassen Ihre Antworten reif, abwägend und gut strukturiert klingen – genau das, was Personaler und Pflegeschulen ab Niveau B2 erwarten.",
        ruleBox: [
          {
            pattern: "Position 1 + Verb auf Position 2: deshalb, trotzdem, außerdem, allerdings",
            explanation: "Nach diesen Konnektoren steht das konjugierte Verb direkt an zweiter Stelle (Inversion!), nicht das Subjekt.",
            example: "Der Pflegeberuf ist verantwortungsvoll; deshalb bereite ich mich jeden Tag intensiv vor."
          },
          {
            pattern: "zwar …, aber / einerseits …, andererseits",
            explanation: "Perfekt, um Vor- und Nachteile fair abzuwägen – zum Beispiel bei Schichtdienst oder Stärken/Schwächen.",
            example: "Zwar sind die Dienste manchmal lang, aber die Dankbarkeit der Patienten motiviert mich sehr."
          },
          {
            pattern: "sowohl … als auch / nicht nur …, sondern auch",
            explanation: "Verbindet zwei positive Eigenschaften, Fähigkeiten oder Gründe auf elegante Weise.",
            example: "Die Ausbildung verbindet nicht nur medizinisches Fachwissen, sondern auch tägliche Teamarbeit."
          },
          {
            pattern: "weder … noch / entweder … oder / je …, desto",
            explanation: "Doppelte Ablehnung, klare Alternative oder proportionale Steigerung.",
            example: "Je besser wir im Team kommunizieren, desto sicherer fühlen sich die Bewohner."
          }
        ],
        interviewExamples: [
          {
            de: "Einerseits erfordert die Pflege körperliche Belastbarkeit, andererseits gibt sie mir jeden Tag viel Sinn zurück.",
            en: "On one hand, nursing demands physical stamina; on the other hand, it gives me a strong sense of purpose every day.",
            note: "Ausgewogene Reflexion – ideal für „Was stellen Sie sich schwierig vor?“."
          },
          {
            de: "Ich bringe sowohl praktische Erfahrung aus dem Praktikum als auch große Lernbereitschaft mit.",
            en: "I bring both practical experience from my internship and a strong willingness to learn.",
            note: "Kompakter, überzeugender Satz für Ihre Selbstvorstellung."
          },
          {
            de: "Am Anfang hatte ich Respekt vor dem Nachtdienst; trotzdem habe ich mich bewusst dafür entschieden, ihn kennenzulernen.",
            en: "At first I felt cautious about night shifts; nevertheless, I consciously decided to get to know them.",
            note: "Korrekte Inversion nach „trotzdem“: „trotzdem habe ich“."
          },
          {
            de: "Je sorgfältiger man die Übergabe macht, desto reibungsloser startet die nächste Schicht.",
            en: "The more carefully you do the handover, the more smoothly the next shift starts.",
            note: "B2+-Struktur: „je … desto …“ mit Komparativ."
          }
        ],
        commonMistake: {
          wrong: "Der Schichtdienst ist manchmal anstrengend, trotzdem ich mache ihn sehr gern.",
          right: "Der Schichtdienst ist manchmal anstrengend, trotzdem mache ich ihn sehr gern.",
          why: "„trotzdem“ besetzt Position 1 des zweiten Hauptsatzes. Deshalb folgt das konjugierte Verb direkt danach: „trotzdem mache ich“."
        },
        exercises: [
          {
            type: "choice",
            prompt: "Die Pflege erfordert ___ Fachwissen ___ auch Einfühlungsvermögen.",
            hint: "Zwei Dinge zusammen (positiv)",
            options: ["weder … noch", "sowohl … als auch", "entweder … oder", "je … desto"],
            answer: 1,
            explain: "„sowohl … als auch“ verbindet zwei gleichwertige Eigenschaften oder Anforderungen."
          },
          {
            type: "choice",
            prompt: "Am Anfang war das Fachdeutsch schwer; ___ habe ich nicht aufgegeben und täglich geübt.",
            hint: "Gegensatz / Konzessiv (Verb auf Position 2)",
            options: ["deshalb", "außerdem", "trotzdem", "weil"],
            answer: 2,
            explain: "„trotzdem“ drückt aus, dass die Handlung entgegen der Erwartung (Schwierigkeit) stattfindet."
          },
          {
            type: "fill",
            prompt: "Der Nachtdienst ist ungewohnt, ___ ich bin bereit, ihn verantwortungsvoll zu übernehmen. (aber / obwohl)",
            hint: "Position-0-Konnektor vor „ich bin“",
            answer: "aber",
            explain: "Vor der normalen Hauptsatzstellung „ich bin“ steht „aber“ (Position 0). Nach „obwohl“ müsste „bin“ am Satzende stehen."
          }
        ]
      }
    ],
    verbverbindungen: [
      {
        id: "vv-01",
        expression: "Verantwortung übernehmen",
        kind: "Verbverbindung",
        prepOrCase: "für + Akkusativ",
        en: "to take responsibility",
        example: "Ich bin bereit, Verantwortung für meine Aufgaben zu übernehmen.",
        exampleEn: "I am ready to take responsibility for my tasks."
      },
      {
        id: "vv-02",
        expression: "eine Entscheidung treffen",
        kind: "Verbverbindung",
        prepOrCase: "Akkusativ / über + Akkusativ",
        en: "to make a decision",
        example: "Nach reiflicher Überlegung habe ich die Entscheidung getroffen, eine Ausbildung in Deutschland zu machen.",
        exampleEn: "After careful consideration, I made the decision to complete vocational training in Germany."
      },
      {
        id: "vv-03",
        expression: "Rücksicht nehmen",
        kind: "Verbverbindung",
        prepOrCase: "auf + Akkusativ",
        en: "to be considerate of / take into account",
        example: "Bei der Grundpflege nehme ich immer Rücksicht auf die Privatsphäre und die Wünsche der Bewohner.",
        exampleEn: "During basic care, I always show consideration for the privacy and wishes of the residents."
      },
      {
        id: "vv-04",
        expression: "Ruhe bewahren",
        kind: "Verbverbindung",
        prepOrCase: "in + Dativ",
        en: "to stay calm",
        example: "Auch in hektischen Situationen kann ich Ruhe bewahren und Schritt für Schritt handeln.",
        exampleEn: "Even in hectic situations, I can stay calm and act step by step."
      },
      {
        id: "vv-05",
        expression: "Vertrauen aufbauen",
        kind: "Verbverbindung",
        prepOrCase: "zu + Dativ",
        en: "to build trust",
        example: "Durch Freundlichkeit und Zuverlässigkeit baue ich schnell Vertrauen zu den Patienten auf.",
        exampleEn: "Through friendliness and reliability, I quickly build trust with patients."
      },
      {
        id: "vv-06",
        expression: "Wert legen",
        kind: "Verbverbindung",
        prepOrCase: "auf + Akkusativ",
        en: "to attach importance to / value",
        example: "Ich lege großen Wert auf eine lückenlose Händehygiene und eine klare Dokumentation.",
        exampleEn: "I place great value on thorough hand hygiene and clear documentation."
      },
      {
        id: "vv-07",
        expression: "einen Beitrag leisten",
        kind: "Verbverbindung",
        prepOrCase: "zu + Dativ",
        en: "to make a contribution",
        example: "Ich möchte einen positiven Beitrag zu einer wertschätzenden Pflegekultur leisten.",
        exampleEn: "I would like to make a positive contribution to an appreciative care culture."
      },
      {
        id: "vv-08",
        expression: "Maßnahmen ergreifen",
        kind: "Verbverbindung",
        prepOrCase: "bei + Dativ / gegen + Akkusativ",
        en: "to take measures / action",
        example: "Bei Anzeichen einer Infektion müssen sofort geeignete Hygienemaßnahmen ergriffen werden.",
        exampleEn: "At signs of an infection, suitable hygiene measures must be taken immediately."
      },
      {
        id: "vv-09",
        expression: "Erfahrungen sammeln",
        kind: "Verbverbindung",
        prepOrCase: "in + Dativ / auf + Dativ",
        en: "to gain experience",
        example: "Während meines Praktikums konnte ich wertvolle Erfahrungen auf einer geriatrischen Station sammeln.",
        exampleEn: "During my internship, I was able to gain valuable experience on a geriatric ward."
      },
      {
        id: "vv-10",
        expression: "in Kontakt treten",
        kind: "Verbverbindung",
        prepOrCase: "mit + Dativ",
        en: "to get in touch with / make contact with",
        example: "Wenn sich der Zustand eines Bewohners verändert, trete ich sofort mit der Schichtleitung in Kontakt.",
        exampleEn: "If a resident’s condition changes, I immediately contact the shift lead."
      },
      {
        id: "vv-11",
        expression: "ein Gespräch führen",
        kind: "Verbverbindung",
        prepOrCase: "mit + Dativ / über + Akkusativ",
        en: "to hold / have a conversation",
        example: "Ich führe gern ein offenes Gespräch mit Angehörigen, um ihre Sorgen besser zu verstehen.",
        exampleEn: "I like to have an open conversation with relatives to better understand their concerns."
      },
      {
        id: "vv-12",
        expression: "Bescheid geben",
        kind: "Verbverbindung",
        prepOrCase: "Dativ (jemandem)",
        en: "to let someone know / inform",
        example: "Falls mir bei einem Patienten etwas Ungewöhnliches auffällt, gebe ich der Pflegefachkraft sofort Bescheid.",
        exampleEn: "If I notice anything unusual with a patient, I let the registered nurse know right away."
      },
      {
        id: "vv-13",
        expression: "aufpassen",
        kind: "Trennbares Verb",
        prepOrCase: "auf + Akkusativ",
        en: "to watch out for / pay close attention to",
        example: "Beim Transfer aus dem Bett passe ich besonders auf die Sturzgefahr des Patienten auf.",
        exampleEn: "During the transfer out of bed, I pay special attention to the patient’s risk of falling."
      },
      {
        id: "vv-14",
        expression: "zuhören",
        kind: "Trennbares Verb",
        prepOrCase: "Dativ (jemandem)",
        en: "to listen attentively to",
        example: "In der Pflege höre ich den Bewohnern geduldig zu, auch wenn wenig Zeit ist.",
        exampleEn: "In nursing, I listen patiently to the residents, even when time is short."
      },
      {
        id: "vv-15",
        expression: "teilnehmen",
        kind: "Trennbares Verb",
        prepOrCase: "an + Dativ",
        en: "to participate in / attend",
        example: "Ich nehme gern regelmäßig an internen Fortbildungen und Teambesprechungen teil.",
        exampleEn: "I gladly participate regularly in internal training sessions and team meetings."
      },
      {
        id: "vv-16",
        expression: "einarbeiten",
        kind: "Trennbares Verb",
        prepOrCase: "Akkusativ + in + Akkusativ",
        en: "to onboard / train someone into",
        example: "Die Praxisanleiterin arbeitet mich Schritt für Schritt in die Abläufe der Station ein.",
        exampleEn: "The clinical instructor trains me step by step in the ward’s procedures."
      },
      {
        id: "vv-17",
        expression: "zusammenarbeiten",
        kind: "Trennbares Verb",
        prepOrCase: "mit + Dativ",
        en: "to cooperate / work together with",
        example: "Ich arbeite sehr gern mit Ärztinnen, Therapeuten und Pflegekollegen im Team zusammen.",
        exampleEn: "I really enjoy working together with doctors, therapists, and nursing colleagues as a team."
      },
      {
        id: "vv-18",
        expression: "mitteilen",
        kind: "Trennbares Verb",
        prepOrCase: "Dativ + Akkusativ",
        en: "to inform / communicate / report",
        example: "Ich teile relevante Beobachtungen sofort und sachlich der zuständigen Fachkraft mit.",
        exampleEn: "I report relevant observations immediately and objectively to the responsible nurse."
      },
      {
        id: "vv-19",
        expression: "aufklären",
        kind: "Trennbares Verb",
        prepOrCase: "Akkusativ + über + Akkusativ",
        en: "to inform / explain clearly to",
        example: "Vor jeder Maßnahme klären wir die Patientin verständlich über den Ablauf auf.",
        exampleEn: "Before every procedure, we clearly explain the process to the patient."
      },
      {
        id: "vv-20",
        expression: "ernst nehmen",
        kind: "Trennbares Verb",
        prepOrCase: "Akkusativ",
        en: "to take seriously",
        example: "Ich nehme sowohl konstruktive Kritik als auch die Ängste der Patienten sehr ernst.",
        exampleEn: "I take both constructive criticism and patients’ fears very seriously."
      },
      {
        id: "vv-21",
        expression: "eingehen",
        kind: "Trennbares Verb",
        prepOrCase: "auf + Akkusativ",
        en: "to respond to / address sensitively",
        example: "Eine gute Pflegekraft geht individuell auf die Bedürfnisse jedes einzelnen Menschen ein.",
        exampleEn: "A good nurse responds individually to the needs of each person."
      },
      {
        id: "vv-22",
        expression: "umgehen",
        kind: "Trennbares Verb",
        prepOrCase: "mit + Dativ",
        en: "to handle / deal with",
        example: "Ich gehe respektvoll mit dementen Bewohnern und professionell mit Zeitdruck um.",
        exampleEn: "I interact respectfully with residents with dementia and handle time pressure professionally."
      },
      {
        id: "vv-23",
        expression: "nachfragen",
        kind: "Trennbares Verb",
        prepOrCase: "bei + Dativ",
        en: "to double-check / ask for clarification",
        example: "Wenn ich eine Anweisung nicht ganz verstehe, frage ich sofort höflich nach.",
        exampleEn: "When I do not fully understand an instruction, I politely ask right away."
      },
      {
        id: "vv-24",
        expression: "einspringen",
        kind: "Trennbares Verb",
        prepOrCase: "für + Akkusativ",
        en: "to step in / cover a shift for",
        example: "Wenn eine Kollegin plötzlich krank wird, springe ich nach Möglichkeit flexibel für sie ein.",
        exampleEn: "If a colleague suddenly falls ill, I step in flexibly for her whenever possible."
      },
      {
        id: "vv-25",
        expression: "sich bewerben",
        kind: "Reflexives Verb",
        prepOrCase: "um + Akkusativ / bei + Dativ",
        en: "to apply for / at",
        example: "Ich bewerbe mich bei Ihrer Klinik um einen Ausbildungsplatz als Pflegefachkraft.",
        exampleEn: "I am applying at your hospital for a training position as a nurse."
      },
      {
        id: "vv-26",
        expression: "sich einbringen",
        kind: "Reflexives Verb",
        prepOrCase: "in + Akkusativ",
        en: "to contribute actively / get involved in",
        example: "Ich möchte mich mit meiner Zuverlässigkeit und Hilfsbereitschaft aktiv ins Team einbringen.",
        exampleEn: "I would like to contribute actively to the team with my reliability and helpfulness."
      },
      {
        id: "vv-27",
        expression: "sich weiterbilden",
        kind: "Reflexives Verb",
        prepOrCase: "in + Dativ / zu + Dativ",
        en: "to pursue further training / upskill",
        example: "Nach dem Abschluss möchte ich mich im Bereich Palliativpflege weiterbilden.",
        exampleEn: "After graduating, I would like to pursue further training in palliative care."
      },
      {
        id: "vv-28",
        expression: "sich interessieren",
        kind: "Reflexives Verb",
        prepOrCase: "für + Akkusativ",
        en: "to be interested in",
        example: "Ich interessiere mich besonders für die generalistische Ausbildung mit vielen Fachbereichen.",
        exampleEn: "I am particularly interested in the generalist training with its many specialties."
      },
      {
        id: "vv-29",
        expression: "sich freuen",
        kind: "Reflexives Verb",
        prepOrCase: "auf + Akkusativ (Zukunft)",
        en: "to look forward to",
        example: "Ich freue mich darauf, Theorie und Praxis in Ihrem Haus miteinander zu verbinden.",
        exampleEn: "I look forward to connecting theory and practice at your facility."
      },
      {
        id: "vv-30",
        expression: "sich gewöhnen",
        kind: "Reflexives Verb",
        prepOrCase: "an + Akkusativ",
        en: "to get used to",
        example: "Ich bin sicher, dass ich mich schnell an den Schichtdienst und die neuen Abläufe gewöhne.",
        exampleEn: "I am confident that I will quickly get used to shift work and the new routines."
      },
      {
        id: "vv-31",
        expression: "sich verlassen",
        kind: "Reflexives Verb",
        prepOrCase: "auf + Akkusativ",
        en: "to rely on",
        example: "Mein Team kann sich jederzeit auf meine Pünktlichkeit und Ehrlichkeit verlassen.",
        exampleEn: "My team can rely on my punctuality and honesty at all times."
      },
      {
        id: "vv-32",
        expression: "sich konzentrieren",
        kind: "Reflexives Verb",
        prepOrCase: "auf + Akkusativ",
        en: "to concentrate on",
        example: "Beim Richten von Medikamenten konzentriere ich mich vollständig auf meine Aufgabe.",
        exampleEn: "When preparing medications, I concentrate completely on my task."
      },
      {
        id: "vv-33",
        expression: "sich kümmern",
        kind: "Reflexives Verb",
        prepOrCase: "um + Akkusativ",
        en: "to take care of / look after",
        example: "Es erfüllt mich, mich einfühlsam um hilfsbedürftige Menschen zu kümmern.",
        exampleEn: "It fulfills me to care compassionately for people in need of assistance."
      },
      {
        id: "vv-34",
        expression: "sich Zeit nehmen",
        kind: "Reflexives Verb",
        prepOrCase: "Dativ (mir) + für + Akkusativ",
        en: "to take time for",
        example: "Ich nehme mir bewusst Zeit für ein ruhiges Gespräch mit ängstlichen Patienten.",
        exampleEn: "I consciously take time for a calm conversation with anxious patients."
      },
      {
        id: "vv-35",
        expression: "sich bedanken",
        kind: "Reflexives Verb",
        prepOrCase: "bei + Dativ / für + Akkusativ",
        en: "to thank someone for",
        example: "Ich bedanke mich herzlich bei Ihnen für die Einladung zu diesem Gespräch.",
        exampleEn: "I sincerely thank you for the invitation to this interview."
      },
      {
        id: "vv-36",
        expression: "sich entschuldigen",
        kind: "Reflexives Verb",
        prepOrCase: "bei + Dativ / für + Akkusativ",
        en: "to apologize to someone for",
        example: "Wenn ich einen Fehler mache, entschuldige ich mich offen dafür und korrigiere ihn sofort.",
        exampleEn: "If I make a mistake, I apologize openly for it and correct it immediately."
      },
      {
        id: "vv-37",
        expression: "achten auf",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to pay attention to",
        example: "Im Arbeitsalltag achte ich besonders auf die korrekte Lagerung zur Dekubitusprophylaxe.",
        exampleEn: "In daily work, I pay special attention to correct positioning for pressure ulcer prevention."
      },
      {
        id: "vv-38",
        expression: "beitragen zu",
        kind: "Präposition",
        prepOrCase: "+ Dativ",
        en: "to contribute to",
        example: "Eine offene Kommunikation trägt entscheidend zur Sicherheit der Patienten bei.",
        exampleEn: "Open communication contributes decisively to patient safety."
      },
      {
        id: "vv-39",
        expression: "denken an",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to think of / remember",
        example: "Ich denke stets an den Datenschutz und lasse keine Akten offen liegen.",
        exampleEn: "I always keep data privacy in mind and never leave files lying open."
      },
      {
        id: "vv-40",
        expression: "fragen nach",
        kind: "Präposition",
        prepOrCase: "+ Dativ",
        en: "to ask about",
        example: "Beim Morgenrundgang frage ich jeden Patienten freundlich nach seinen Schmerzen und Wünschen.",
        exampleEn: "During the morning round, I politely ask each patient about their pain and wishes."
      },
      {
        id: "vv-41",
        expression: "helfen bei",
        kind: "Präposition",
        prepOrCase: "+ Dativ",
        en: "to help with",
        example: "Ich helfe den Bewohnern bei der Körperpflege und fördere gleichzeitig ihre Selbstständigkeit.",
        exampleEn: "I help residents with personal hygiene while also promoting their independence."
      },
      {
        id: "vv-42",
        expression: "leiden an",
        kind: "Präposition",
        prepOrCase: "+ Dativ",
        en: "to suffer from (an illness)",
        example: "Einige unserer Bewohner leiden an einer fortgeschrittenen Demenz und brauchen viel Geduld.",
        exampleEn: "Some of our residents suffer from advanced dementia and need a lot of patience."
      },
      {
        id: "vv-43",
        expression: "reagieren auf",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to react / respond to",
        example: "Im Notfall muss man schnell und überlegt auf plötzliche Veränderungen reagieren.",
        exampleEn: "In an emergency, you have to react quickly and thoughtfully to sudden changes."
      },
      {
        id: "vv-44",
        expression: "sprechen über",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to talk / speak about",
        example: "Bei Konflikten spreche ich direkt und respektvoll über das Problem statt über die Person.",
        exampleEn: "In conflicts, I speak directly and respectfully about the issue rather than about the person."
      },
      {
        id: "vv-45",
        expression: "bitten um",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to ask for / request",
        example: "Bei schweren Hebevorgängen bitte ich eine Kollegin um Unterstützung, um meinen Rücken zu schützen.",
        exampleEn: "For heavy lifting tasks, I ask a colleague for assistance to protect my back."
      },
      {
        id: "vv-46",
        expression: "warten auf",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to wait for",
        example: "Vor der Mobilisation warten wir auf die ärztliche Freigabe und die aktuelle Einschätzung.",
        exampleEn: "Before mobilization, we wait for medical clearance and the current assessment."
      },
      {
        id: "vv-47",
        expression: "sorgen für",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to ensure / take care of",
        example: "Mit meiner ruhigen Art sorge ich für eine angenehme und vertrauensvolle Atmosphäre im Zimmer.",
        exampleEn: "With my calm manner, I ensure a pleasant and trusting atmosphere in the room."
      },
      {
        id: "vv-48",
        expression: "danken für",
        kind: "Präposition",
        prepOrCase: "+ Akkusativ",
        en: "to thank for",
        example: "Ich danke Ihnen herzlich für Ihre Zeit und das sehr informative Vorstellungsgespräch.",
        exampleEn: "Thank you very much for your time and this very informative job interview."
      }
    ]
};})();
