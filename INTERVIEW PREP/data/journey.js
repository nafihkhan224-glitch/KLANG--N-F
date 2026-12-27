/* =====================================================================
   KLANG – Gamification, Challenges, Weekly Tests & Germany Guide
   ===================================================================== */
(function () {
  window.PflegeData = window.PflegeData || {};
  window.PflegeData.journey = {
    /* -----------------------------------------------------------------
       1. Daily 15-Minute Challenge Packs (7 rotating packs, 3 tasks each)
       ----------------------------------------------------------------- */
    dailyTemplates: [
      {
        id: "dt-1",
        theme: "Motivation & Klarheit",
        totalMin: 15,
        tasks: [
          {
            id: "dt1-t1",
            min: 5,
            title: "Warum Pflege? Laut üben",
            desc: "Beantworten Sie zwei Arbeitgeberfragen zur eigenen Berufswahl und achten Sie auf eine klare, ruhige Struktur.",
            route: "employer",
            xp: 25
          },
          {
            id: "dt1-t2",
            min: 5,
            title: "Schlüsselwörter sichern",
            desc: "Wiederholen Sie fünf zentrale Begriffe rund um Motivation, Empathie und Verantwortung im Pflegealltag.",
            route: "vocabulary",
            xp: 20
          },
          {
            id: "dt1-t3",
            min: 5,
            title: "Selbstvorstellung aufnehmen",
            desc: "Sprechen Sie 60 Sekunden frei über Ihren Lebenslauf und Ihr Ziel in der generalistischen Pflegeausbildung.",
            route: "speaking",
            xp: 30
          }
        ]
      },
      {
        id: "dt-2",
        theme: "Pflegeschule & Lernen",
        totalMin: 15,
        tasks: [
          {
            id: "dt2-t1",
            min: 6,
            title: "Fragen der Pflegeschule",
            desc: "Trainieren Sie zwei Antworten zu Lernstrategien, Theorie-Praxis-Transfer und Ihrer Zuverlässigkeit im Unterricht.",
            route: "school",
            xp: 25
          },
          {
            id: "dt2-t2",
            min: 5,
            title: "Konnektoren für Begründungen",
            desc: "Üben Sie Kausalsätze mit „weil“, „da“ und „deshalb“, um Lernziele und Stärken präzise zu begründen.",
            route: "grammar",
            xp: 25
          },
          {
            id: "dt2-t3",
            min: 4,
            title: "Kurzen Fachtext lesen",
            desc: "Lesen Sie einen Abschnitt über das duale Ausbildungsmodell und fassen Sie die Kernaussage in einem Satz zusammen.",
            route: "reading",
            xp: 20
          }
        ]
      },
      {
        id: "dt-3",
        theme: "Teamarbeit & Kommunikation",
        totalMin: 15,
        tasks: [
          {
            id: "dt3-t1",
            min: 5,
            title: "Übergabe & Teamdialog",
            desc: "Hören Sie einen Dialog aus dem Stationsalltag und notieren Sie zwei höfliche Rückfragen oder Bestätigungen.",
            route: "listening",
            xp: 25
          },
          {
            id: "dt3-t2",
            min: 5,
            title: "Satzbausteine festigen",
            desc: "Lernen Sie drei professionelle Wendungen für Gespräche mit Kolleginnen, Kollegen und Praxisanleitung.",
            route: "sentences",
            xp: 20
          },
          {
            id: "dt3-t3",
            min: 5,
            title: "Shadowing: Rhythmus & Ton",
            desc: "Sprechen Sie kurze Kommunikationssätze mit ruhigem Tempo und freundlicher Intonation direkt nach.",
            route: "shadowing",
            xp: 30
          }
        ]
      },
      {
        id: "dt-4",
        theme: "Pflegewissen aktivieren",
        totalMin: 15,
        tasks: [
          {
            id: "dt4-t1",
            min: 6,
            title: "Ein Pflegethema vertiefen",
            desc: "Bearbeiten Sie eine Einheit zu Hygiene, Vitalzeichen oder Prophylaxen und prüfen Sie Ihr Verständnis im Quiz.",
            route: "pflegewissen",
            xp: 30
          },
          {
            id: "dt4-t2",
            min: 5,
            title: "Fachvokabular im Kontext",
            desc: "Üben Sie fünf medizinische oder pflegerische Begriffe inklusive Artikel und Pluralform.",
            route: "vocabulary",
            xp: 20
          },
          {
            id: "dt4-t3",
            min: 4,
            title: "Fachwissen einfach erklären",
            desc: "Erklären Sie im Sprechtraining in 45 Sekunden eine Pflegegrundregel so, als würden Sie eine neue Person anleiten.",
            route: "speaking",
            xp: 25
          }
        ]
      },
      {
        id: "dt-5",
        theme: "Schichtdienst & Stressresistenz",
        totalMin: 15,
        tasks: [
          {
            id: "dt5-t1",
            min: 5,
            title: "Umgang mit Belastung",
            desc: "Üben Sie zwei Fragen zu Schichtarbeit, Zeitmanagement und persönlichem Ausgleich nach anstrengenden Diensten.",
            route: "employer",
            xp: 25
          },
          {
            id: "dt5-t2",
            min: 5,
            title: "Alltag in Deutschland prüfen",
            desc: "Wiederholen Sie die wichtigsten Hinweise zu Früh-, Spät- und Nachtdienst sowie zur deutschen Arbeitskultur.",
            route: "germany",
            xp: 20
          },
          {
            id: "dt5-t3",
            min: 5,
            title: "Kurze Reflexion schreiben",
            desc: "Formulieren Sie vier klare Sätze darüber, wie Sie nach einem stressigen Tag Ruhe und Energie tanken.",
            route: "writing",
            xp: 25
          }
        ]
      },
      {
        id: "dt-6",
        theme: "Höflichkeit & Konfliktlösung",
        totalMin: 15,
        tasks: [
          {
            id: "dt6-t1",
            min: 5,
            title: "Konjunktiv II trainieren",
            desc: "Üben Sie diplomatische Bitten und Vorschläge mit „würde“, „könnte“ und „möchte“ für heikle Situationen.",
            route: "grammar",
            xp: 25
          },
          {
            id: "dt6-t2",
            min: 5,
            title: "Deeskalierende Formulierungen",
            desc: "Speichern und sprechen Sie drei Sätze, mit denen Sie ruhig auf verärgerte Angehörige oder Missverständnisse reagieren.",
            route: "sentences",
            xp: 20
          },
          {
            id: "dt6-t3",
            min: 5,
            title: "Nachsprech-Routine",
            desc: "Festigen Sie Aussprache und Pausen in höflichen Gesprächseröffnungen durch konzentriertes Shadowing.",
            route: "shadowing",
            xp: 25
          }
        ]
      },
      {
        id: "dt-7",
        theme: "Generalprobe & Selbstvertrauen",
        totalMin: 15,
        tasks: [
          {
            id: "dt7-t1",
            min: 5,
            title: "Zufällige Interviewrunde",
            desc: "Ziehen Sie zwei anspruchsvolle Fragen aus dem Bereich Pflegeschule und antworten Sie ohne abzulesen.",
            route: "school",
            xp: 25
          },
          {
            id: "dt7-t2",
            min: 5,
            title: "Rückmeldung im Hörverstehen",
            desc: "Absolvieren Sie eine kurze Hörsequenz und achten Sie besonders auf Details, Zahlen und Handlungsanweisungen.",
            route: "listening",
            xp: 25
          },
          {
            id: "dt7-t3",
            min: 5,
            title: "Wochenfortschritt sichern",
            desc: "Kontrollieren Sie Ihre offenen Ziele, machen Sie ein kurzes Wochenquiz oder haken Sie einen Tag im 30-Tage-Plan ab.",
            route: "challenges",
            xp: 30
          }
        ]
      }
    ],

    /* -----------------------------------------------------------------
       2. Seven-Day Speaking Sprint (7 structured speaking days)
       ----------------------------------------------------------------- */
    sevenDaySpeaking: [
      {
        id: "day-1",
        day: 1,
        title: "Selbstvorstellung in 60 Sekunden",
        task: "Stellen Sie sich freundlich vor: Name, Herkunft, bisherige Ausbildung oder Erfahrung, Deutschlernweg und warum Sie die Ausbildung zur Pflegefachperson beginnen möchten.",
        targetSec: 60,
        route: "speaking",
        xp: 40
      },
      {
        id: "day-2",
        day: 2,
        title: "Warum Deutschland & warum generalistisch?",
        task: "Erklären Sie klar, weshalb Sie in Deutschland lernen wollen und was Ihnen an der generalistischen Pflegeausbildung mit verschiedenen Einsatzbereichen gefällt.",
        targetSec: 75,
        route: "speaking",
        xp: 45
      },
      {
        id: "day-3",
        day: 3,
        title: "Stärken & eine echte Schwäche",
        task: "Nennen Sie zwei Stärken mit je einem kurzen Alltagsbeispiel sowie eine ehrliche Schwäche und beschreiben Sie konkret, wie Sie daran arbeiten.",
        targetSec: 90,
        route: "speaking",
        xp: 50
      },
      {
        id: "day-4",
        day: 4,
        title: "Umgang mit Stress & Schichtdienst",
        task: "Beschreiben Sie, wie Sie mit Früh-, Spät- und Nachtdienst, körperlicher Anstrengung und Zeitdruck umgehen und wie Sie sich gesund erholen.",
        targetSec: 75,
        route: "speaking",
        xp: 45
      },
      {
        id: "day-5",
        day: 5,
        title: "Ein Konflikt oder Missverständnis",
        task: "Erzählen Sie von einer Situation, in der es ein Missverständnis gab. Erklären Sie, wie Sie ruhig zugehört, nachgefragt und gemeinsam eine Lösung gefunden haben.",
        targetSec: 90,
        route: "speaking",
        xp: 55
      },
      {
        id: "day-6",
        day: 6,
        title: "Fehler & Lernen in der Praxis",
        task: "Sprechen Sie darüber, was Sie tun, wenn Sie auf der Station etwas nicht genau verstanden haben oder einen Fehler bemerken. Betonen Sie Offenheit und Patientensicherheit.",
        targetSec: 90,
        route: "speaking",
        xp: 55
      },
      {
        id: "day-7",
        day: 7,
        title: "Abschlussrede & eigene Fragen",
        task: "Fassen Sie in einer kurzen Generalprobe zusammen, warum Sie gut ins Team passen, und formulieren Sie drei professionelle Rückfragen an Arbeitgeber oder Pflegeschule.",
        targetSec: 120,
        route: "speaking",
        xp: 70
      }
    ],

    /* -----------------------------------------------------------------
       3. 30-Day Interview Prep Plan (d-01 .. d-30, Wochen 1–4)
       ----------------------------------------------------------------- */
    thirtyDayPlan: [
      { id: "d-01", day: 1, week: 1, title: "Ausbildungssystem verstehen", focus: "Überblick über die generalistische Pflegeausbildung, 2.100 Std. Theorie und 2.500 Std. Praxis.", route: "germany", min: 20 },
      { id: "d-02", day: 2, week: 1, title: "Eigene Selbstvorstellung bauen", focus: "Kernaussagen zu Lebenslauf, Motivation und Ziel auf B2-Niveau gliedern.", route: "employer", min: 25 },
      { id: "d-03", day: 3, week: 1, title: "Grundwortschatz Pflegeperson", focus: "Die wichtigsten Begriffe zu Eigenschaften, Aufgaben und Arbeitsort wiederholen.", route: "vocabulary", min: 20 },
      { id: "d-04", day: 4, week: 1, title: "Sicheres Auftreten im Gespräch", focus: "Satzbausteine für Begrüßung, Vorstellung und freundliches Nachfragen üben.", route: "sentences", min: 20 },
      { id: "d-05", day: 5, week: 1, title: "Aussprache & Tempo kalibrieren", focus: "Erste Shadowing-Runde mit deutlicher Artikulation und natürlichen Sprechpausen.", route: "shadowing", min: 15 },
      { id: "d-06", day: 6, week: 1, title: "Bewerbungsmotivation schriftlich schärfen", focus: "Ein kurzes Motivationsschreiben oder einen Vorstellungsabsatz verfassen.", route: "writing", min: 25 },
      { id: "d-07", day: 7, week: 1, title: "Wochentest 1: Grundlagen", focus: "Wissenscheck zu Ausbildung, Motivation, Basisvokabular und Arbeitskultur.", route: "challenges", min: 20 },

      { id: "d-08", day: 8, week: 2, title: "Fragen der Pflegeschule: Lernhaltung", focus: "Antworten zu Unterricht, Selbststudium, Prüfungsdruck und Lerngruppen vorbereiten.", route: "school", min: 25 },
      { id: "d-09", day: 9, week: 2, title: "Stärken, Schwächen & Beispiele", focus: "Jede Stärke mit einem kurzen, glaubwürdigen Praxis- oder Alltagsbeispiel belegen.", route: "employer", min: 25 },
      { id: "d-10", day: 10, week: 2, title: "Kausale & finale Nebensätze", focus: "Begründungen sicher mit „weil“, „da“, „damit“ und „um ... zu“ formulieren.", route: "grammar", min: 20 },
      { id: "d-11", day: 11, week: 2, title: "Alltagsdialoge auf Station hören", focus: "Zwei Hörübungen zu Übergabe, Arbeitsauftrag und Rückfragen absolvieren.", route: "listening", min: 20 },
      { id: "d-12", day: 12, week: 2, title: "Konflikte & Kritik professionell klären", focus: "Satzmuster für ruhige Deeskalation, Feedback und Fehlerkommunikation einüben.", route: "sentences", min: 20 },
      { id: "d-13", day: 13, week: 2, title: "Freies Antworten unter Zeitlimit", focus: "Drei Interviewfragen jeweils 60–90 Sekunden laut und ohne Ablesen beantworten.", route: "speaking", min: 25 },
      { id: "d-14", day: 14, week: 2, title: "Wochentest 2: Kommunikation", focus: "Test zu Gesprächsführung, Konfliktlösung, Höflichkeit und Pflegeschulfragen.", route: "challenges", min: 20 },

      { id: "d-15", day: 15, week: 3, title: "Hygiene & Infektionsschutz", focus: "Händedesinfektion, Schutzkleidung und Basisregeln sicher erklären können.", route: "pflegewissen", min: 25 },
      { id: "d-16", day: 16, week: 3, title: "Vitalzeichen & Beobachtung", focus: "Normwerte, Fachbegriffe und das Melden von Auffälligkeiten wiederholen.", route: "pflegewissen", min: 25 },
      { id: "d-17", day: 17, week: 3, title: "Fachvokabular Körper & Symptome", focus: "Wichtige Wörter zu Beschwerden, Körperregionen und Grundpflege festigen.", route: "vocabulary", min: 20 },
      { id: "d-18", day: 18, week: 3, title: "Prophylaxen & Sicherheit", focus: "Grundprinzipien zu Dekubitus- und Sturzprophylaxe verständlich wiedergeben.", route: "pflegewissen", min: 25 },
      { id: "d-19", day: 19, week: 3, title: "Pflegeberichte richtig lesen", focus: "Einen Fachtext lesen und gezielt nach Informationen und Zusammenhängen scannen.", route: "reading", min: 20 },
      { id: "d-20", day: 20, week: 3, title: "Sachlich schreiben & Passiv nutzen", focus: "Kurze Pflegebeobachtungen objektiv und ohne Vermutungen formulieren.", route: "grammar", min: 20 },
      { id: "d-21", day: 21, week: 3, title: "Gespräch mit Angehörigen üben", focus: "Schwerpunkt auf Empathie, Grenzen wahren und klare Weiterleitung an Fachkräfte.", route: "shadowing", min: 20 },
      { id: "d-22", day: 22, week: 3, title: "Wochentest 3: Pflegewissen", focus: "Wissenscheck zu Hygiene, Vitalzeichen, Prophylaxen und Fachbegriffen.", route: "challenges", min: 20 },

      { id: "d-23", day: 23, week: 4, title: "Schichtdienst, Recht & Arbeitskultur", focus: "Schweigepflicht, Pünktlichkeit, Probezeit und realistische Erwartungen auffrischen.", route: "germany", min: 20 },
      { id: "d-24", day: 24, week: 4, title: "Schwierige Arbeitgeberfragen meistern", focus: "Auf Fragen zu Heimweh, Sprachhürden, Finanzierung und langfristigen Zielen antworten.", route: "employer", min: 25 },
      { id: "d-25", day: 25, week: 4, title: "Schwierige Pflegeschulfragen meistern", focus: "Theorie-Praxis-Spagat, Umgang mit Überforderung und Teamprojekte überzeugend darstellen.", route: "school", min: 25 },
      { id: "d-26", day: 26, week: 4, title: "Professionelle E-Mail & Rückfrage", focus: "Eine höfliche Terminbestätigung oder Nachfrage an Ausbildungsbetrieb oder Schule schreiben.", route: "writing", min: 20 },
      { id: "d-27", day: 27, week: 4, title: "Realistische Hör-Generalprobe", focus: "Längeres Gespräch konzentriert anhören und zentrale Aussagen direkt wiedergeben.", route: "listening", min: 20 },
      { id: "d-28", day: 28, week: 4, title: "Mock-Interview mit Timer", focus: "Sechs gemischte Fragen hintereinander unter Gesprächsbedingungen beantworten.", route: "speaking", min: 30 },
      { id: "d-29", day: 29, week: 4, title: "Unterlagen & Checkliste prüfen", focus: "Dokumente, Technik für Online-Interviews und eigene Fragen final kontrollieren.", route: "germany", min: 20 },
      { id: "d-30", day: 30, week: 4, title: "Wochentest 4: Generalprobe B2+", focus: "Abschließender Test zu komplexen Situationen, Grammatik, Recht und Pflegepraxis.", route: "challenges", min: 25 }
    ],

    /* -----------------------------------------------------------------
       4. Weekly Preparation Tests (4 tests × 8 MCQs = 32 questions)
       ----------------------------------------------------------------- */
    weeklyTests: [
      {
        id: "wt-1",
        week: 1,
        title: "Woche 1: Grundlagen",
        desc: "Ausbildungsstruktur, Motivation, Basiswortschatz und erste Orientierung in der deutschen Arbeitskultur.",
        questions: [
          {
            q: "Wie viele Stunden umfasst die generalistische Pflegeausbildung in Deutschland insgesamt für Theorie und Praxis?",
            options: [
              "2.100 Std. Theorie und 2.500 Std. Praxis",
              "1.500 Std. Theorie und 2.000 Std. Praxis",
              "2.500 Std. Theorie und 2.100 Std. Praxis",
              "1.800 Std. Theorie und 3.000 Std. Praxis"
            ],
            answer: 0,
            explain: "Laut Pflegeberufegesetz (PflBG) umfasst die Ausbildung mindestens 2.100 Stunden Unterricht an der Pflegeschule und mindestens 2.500 Stunden praktische Ausbildung."
          },
          {
            q: "Welche Bereiche führt die generalistische Pflegeausbildung seit 2020 zusammen?",
            options: [
              "Nur Krankenpflege und Physiotherapie",
              "Rettungsdienst, Altenpflege und Sozialarbeit",
              "Pflegehilfe, Medizin und Apotheke",
              "Gesundheits- und Krankenpflege, Kinderkrankenpflege sowie Altenpflege"
            ],
            answer: 3,
            explain: "Die generalistische Ausbildung verbindet die bisherigen Berufe der Altenpflege, Gesundheits- und Krankenpflege sowie Gesundheits- und Kinderkrankenpflege zum Abschluss Pflegefachfrau / Pflegefachmann."
          },
          {
            q: "Welche Antwort auf „Warum möchten Sie in die Pflege?“ überzeugt im Vorstellungsgespräch am meisten?",
            options: [
              "„Ich brauche irgendeine Ausbildung, damit ich ein Visum bekomme.“",
              "„Pflege ist sicher leicht, weil man hauptsächlich mit Menschen redet.“",
              "„Ich arbeite gern im Team, übernehme Verantwortung und möchte Menschen durch professionelle Pflege konkret unterstützen.“",
              "„Meine Eltern wollten das schon immer, also probiere ich es aus.“"
            ],
            answer: 2,
            explain: "Arbeitgeber und Pflegeschulen suchen realistische, eigene Motivation: Freude an Teamarbeit, Verantwortungsbewusstsein und ein klares Bild vom Beruf."
          },
          {
            q: "Welcher Ausdruck passt am besten zu einer verlässlichen, ordentlichen Übergabe an das nächste Team?",
            options: [
              "Die Dienstübergabe",
              "Die Krankmeldung",
              "Die Beurlaubung",
              "Die Entlassungsrechnung"
            ],
            answer: 0,
            explain: "In der Dienstübergabe informiert eine Schicht die nächste über Zustand, Beobachtungen und offene Aufgaben der zu pflegenden Personen."
          },
          {
            q: "Wie gehen Sie nach deutscher Arbeitskultur richtig damit um, wenn Sie sich wegen eines Zugausfalls verspäten?",
            options: [
              "Erst am nächsten Tag kurz Bescheid sagen, um niemand zu stören.",
              "So früh wie möglich telefonisch informieren und die voraussichtliche Ankunftszeit nennen.",
              "Einfach stillschweigend später kommen und den Dienst beginnen.",
              "Eine andere Auszubildende bitten, das nicht weiterzusagen."
            ],
            answer: 1,
            explain: "Pünktlichkeit und frühzeitige, direkte Kommunikation sind im deutschen Gesundheitswesen entscheidend, damit die Station planen kann."
          },
          {
            q: "Welche Bezeichnung trägt die Person, die Auszubildende auf der Station fachlich begleitet und anleitet?",
            options: [
              "Kassenwartin / Kassenwart",
              "Gebäudemanagement",
              "Praxisanleiterin / Praxisanleiter",
              "Personalvermittlung"
            ],
            answer: 2,
            explain: "Gesetzlich vorgesehene Praxisanleitungen begleiten Auszubildende strukturiert im Praxisalltag und unterstützen den Theorie-Praxis-Transfer."
          },
          {
            q: "Welcher Satz ist grammatikalisch richtig für eine klare Begründung im Vorstellungsgespräch?",
            options: [
              "Ich wähle diese Ausbildung, weil ich möchte Menschen helfen.",
              "Ich wähle diese Ausbildung, deshalb ich Menschen helfen möchte.",
              "Ich wähle diese Ausbildung, denn ich Menschen professionell helfen möchte.",
              "Ich wähle diese Ausbildung, weil ich Menschen professionell helfen möchte."
            ],
            answer: 3,
            explain: "Nach der Subjunktion „weil“ steht das konjugierte Verb („möchte“) am Ende des Nebensatzes."
          },
          {
            q: "Was gilt grundsätzlich für die Höhe der Ausbildungsvergütung in Deutschland?",
            options: [
              "Sie hängt vom Träger, vom jeweiligen Tarifvertrag, von der Region und vom Ausbildungsjahr ab.",
              "Sie ist für jede Einrichtung in Deutschland auf den Cent identisch gesetzlich festgelegt.",
              "Auszubildende in der Pflege erhalten grundsätzlich keine Vergütung.",
              "Sie wird ausschließlich von der deutschen Botschaft festgelegt."
            ],
            answer: 0,
            explain: "Die konkrete Ausbildungsvergütung variiert je nach Träger (z. B. öffentlich, kirchlich, privat), anwendbarem Tarifvertrag, Region und Ausbildungsjahr; verbindlich ist der Ausbildungsvertrag."
          }
        ]
      },
      {
        id: "wt-2",
        week: 2,
        title: "Woche 2: Interview & Kommunikation",
        desc: "Professionelles Auftreten, Rückfragen, Konjunktiv II, Deeskalation und überzeugende Antworten für Arbeitgeber & Pflegeschule.",
        questions: [
          {
            q: "Wie reagieren Sie am professionellsten, wenn Sie eine Frage im Interview akustisch nicht verstanden haben?",
            options: [
              "Irgendeine allgemeine Antwort geben und hoffen, dass sie passt.",
              "Schweigend nicken und warten, bis die nächste Frage kommt.",
              "Höflich sagen: „Entschuldigung, könnten Sie die Frage bitte noch einmal langsamer wiederholen?“",
              "Sagen: „Das ist nicht mein Thema, fragen Sie bitte etwas anderes.“"
            ],
            answer: 2,
            explain: "Ein klares, höfliches Nachfragen zeigt Sprachsicherheit, Ehrlichkeit und professionelle Kommunikation – besonders wichtig in der Patientenversorgung."
          },
          {
            q: "Welche Formulierung klingt im Gespräch mit Angehörigen besonders höflich und diplomatisch?",
            options: [
              "„Sie müssen jetzt sofort draußen warten!“",
              "„Würden Sie bitte kurz im Wartebereich Platz nehmen, damit wir Frau Klein in Ruhe versorgen können?“",
              "„Das geht Sie nichts an, ich arbeite hier.“",
              "„Kommen Sie morgen wieder, ich habe jetzt keine Lust.“"
            ],
            answer: 1,
            explain: "Der Konjunktiv II („Würden Sie bitte …“) kombiniert mit einer kurzen Begründung schafft Respekt und Kooperationsbereitschaft."
          },
          {
            q: "Wie sollten Sie die Frage nach einer eigenen Schwäche sinnvoll beantworten?",
            options: [
              "„Ich habe überhaupt keine Schwächen.“",
              "„Ich komme häufig zu spät und mag keine Teamarbeit.“",
              "Eine reale, entwicklungsfähige Schwäche nennen und konkret beschreiben, wie Sie aktiv daran arbeiten.",
              "Die Schuld immer auf frühere Lehrkräfte oder Kolleginnen schieben."
            ],
            answer: 2,
            explain: "Selbstreflexion und Lernbereitschaft wirken glaubwürdig: Wichtig ist nicht Perfektion, sondern ein konstruktiver Umgang mit Entwicklungsfeldern."
          },
          {
            q: "Was tun Sie laut B2-Gesprächsstrategie, wenn Ihnen auf der Station ein Fehler passiert?",
            options: [
              "Den Fehler verbergen, damit niemand schimpft.",
              "Einer anderen Auszubildenden die Verantwortung geben.",
              "Warten, bis die Schicht zu Ende ist, und eine kurze SMS schreiben.",
              "Sofort die zuständige Fachkraft bzw. Praxisanleitung informieren, die Situation offen schildern und daraus lernen."
            ],
            answer: 3,
            explain: "In der Pflege steht Patientensicherheit an oberster Stelle. Offene, sofortige Fehlerkommunikation schützt Menschen und zeigt Zuverlässigkeit."
          },
          {
            q: "Welche Aussage passt am besten zur Frage der Pflegeschule: „Wie lernen Sie für Prüfungen?“",
            options: [
              "„Ich lerne erst in der Nacht vor der Klausur auswendig.“",
              "„Ich verlasse mich darauf, dass mir andere ihre Lösungen schicken.“",
              "„Ich teile den Stoff in kleine Portionen ein, schreibe eigene Karteikarten, übe Fachbegriffe und wiederhole regelmäßig in einer Lerngruppe.“",
              "„Ich lese Texte nur einmal kurz durch, das reicht meistens.“"
            ],
            answer: 2,
            explain: "Pflegeschulen achten auf strukturierte, selbstständige Lernstrategien, weil Theorie- und Praxisphasen kontinuierlich aufeinander aufbauen."
          },
          {
            q: "Welcher Satz verwendet den finalen Ausdruck richtig?",
            options: [
              "Ich lerne medizinische Begriffe, um meine Patienten besser zu verstehen.",
              "Ich lerne medizinische Begriffe, um meine Patienten besser verstehen.",
              "Ich lerne medizinische Begriffe, damit meine Patienten besser zu verstehen.",
              "Ich lerne medizinische Begriffe, weil meine Patienten besser zu verstehen."
            ],
            answer: 0,
            explain: "Bei gleichem Subjekt im Haupt- und Nebensatz bildet man finale Aussagen mit „um … zu + Infinitiv“."
          },
          {
            q: "Eine Angehörige ist aufgebracht, weil sie länger warten musste. Was ist der erste richtige Schritt?",
            options: [
              "Sofort lauter sprechen und sich rechtfertigen.",
              "Das Gespräch abbrechen und weggehen.",
              "Ruhig bleiben, aktiv zuhören, das Verständnis ausdrücken und ggf. eine examinierte Fachkraft hinzuziehen.",
              "Private Handynummer geben, damit sie später anrufen kann."
            ],
            answer: 2,
            explain: "Aktives Zuhören und Empathie deeskalieren angespannte Situationen; fachliche Auskünfte oder Konfliktlösung erfolgen bei Bedarf gemeinsam mit der Fachkraft."
          },
          {
            q: "Welche Rückfrage am Ende eines Vorstellungsgesprächs wirkt professionell und vorbereitet?",
            options: [
              "„Wie oft darf man im Monat einfach zu Hause bleiben?“",
              "„Muss ich wirklich jeden Unterricht besuchen?“",
              "„Wie ist die Praxisanleitung in den ersten Monaten auf der Station organisiert?“",
              "„Haben Sie noch andere Fragen, ich möchte schnell gehen.“"
            ],
            answer: 2,
            explain: "Fragen zur Einarbeitung, Praxisanleitung oder zum Ablauf von Theorie- und Praxisblöcken zeigen echtes Interesse an Ausbildungsqualität."
          }
        ]
      },
      {
        id: "wt-3",
        week: 3,
        title: "Woche 3: Pflegewissen & Wortschatz",
        desc: "Hygiene, Vitalzeichen, Prophylaxen, objektive Beobachtung, Fachbegriffe und sichere Grundregeln auf Station.",
        questions: [
          {
            q: "Welches Ziel verfolgt die Dekubitusprophylaxe?",
            options: [
              "Druckgeschwüren durch Bewegungsförderung, Lagerung und Hautbeobachtung vorzubeugen",
              "Fieber innerhalb von Minuten zu senken",
              "Den Blutzuckerspiegel nach dem Essen zu messen",
              "Das Gedächtnis bei Demenz vollständig wiederherzustellen"
            ],
            answer: 0,
            explain: "Ein Dekubitus entsteht durch anhaltenden Druck und Scherkräfte auf die Haut. Regelmäßige Druckentlastung, Mobilisation und Hautkontrolle beugen ihm vor."
          },
          {
            q: "Was ist bei der hygienischen Händedesinfektion im Pflegealltag besonders wichtig?",
            options: [
              "Die Hände nur kurz unter kaltes Wasser halten",
              "Nur die Handflächen einreiben und Daumen sowie Fingerspitzen auslassen",
              "Einweghandschuhe ersetzen grundsätzlich jede Händedesinfektion",
              "Ausreichend Desinfektionsmittel auf trockene Hände geben und während der gesamten Einwirkzeit vollständig benetzen"
            ],
            answer: 3,
            explain: "Händedesinfektion gelingt nur auf trockenen Händen mit korrekter Einreibetechnik, ausreichend Mittel und Einhaltung der Einwirkzeit – Handschuhe ersetzen sie nicht."
          },
          {
            q: "Welcher Begriff gehört NICHT zu den klassischen Vitalzeichen?",
            options: [
              "Blutdruck",
              "Puls / Herzfrequenz",
              "Atemfrequenz",
              "Schuhgröße"
            ],
            answer: 3,
            explain: "Zu den Vitalzeichen zählen unter anderem Blutdruck, Puls, Atemfrequenz und Körpertemperatur (häufig ergänzt durch Sauerstoffsättigung und Schmerz)."
          },
          {
            q: "Was bedeutet der Fachbegriff „Dyspnoe“ in der Alltagssprache?",
            options: [
              "Starker Durst",
              "Atemnot bzw. erschwerte Atmung",
              "Hautausschlag",
              "Schwindel im Sitzen"
            ],
            answer: 1,
            explain: "Dyspnoe bezeichnet subjektiv wahrgenommene Atemnot oder erschwerte Atmung und muss sofort beobachtet und der zuständigen Fachkraft gemeldet werden."
          },
          {
            q: "Welche Maßnahme unterstützt die Sturzprophylaxe im Patientenzimmer am wirksamsten?",
            options: [
              "Stolperfallen entfernen, gute Beleuchtung sichern, auf geeignetes Schuhwerk achten und Hilfsmittel in Reichweite stellen",
              "Alle Bewohnerinnen und Bewohner dauerhaft im Bett lassen",
              "Das Licht nachts vollständig ausschalten, auch auf dem Weg zum Bad",
              "Hausschuhe ohne Fersenhalt empfehlen"
            ],
            answer: 0,
            explain: "Sturzprophylaxe fördert sichere Mobilität statt Freiheitsentzug: sichere Umgebung, gutes Licht, passendes Schuhwerk und erreichbare Klingel/Gehhilfen."
          },
          {
            q: "Welche Formulierung entspricht einer sachlichen, professionellen Pflegedokumentation?",
            options: [
              "„Der Patient war heute irgendwie komisch und wahrscheinlich faul.“",
              "„Alles okay wie immer.“",
              "„Ich glaube, Frau K. übertreibt ihre Schmerzen nur.“",
              "„Herr M. aß zum Mittagessen etwa ein Viertel der Portion und gab leichte Übelkeit an.“"
            ],
            answer: 3,
            explain: "Gute Dokumentation beschreibt konkrete, beobachtbare Fakten und Aussagen der zu pflegenden Person – ohne Bewertungen, Vermutungen oder pauschale Floskeln."
          },
          {
            q: "Warum sollte man bei der Arbeit mit Menschen mit Demenz möglichst kurze, klare Sätze verwenden?",
            options: [
              "Weil man sonst schneller Feierabend hat",
              "Damit die Kommunikation ruhig, verständlich und orientierend bleibt und Überforderung reduziert wird",
              "Weil Menschen mit Demenz grundsätzlich gar keine Sprache mehr wahrnehmen",
              "Weil lange Sätze gegen den Datenschutz verstoßen"
            ],
            answer: 1,
            explain: "Klare, freundliche Sätze, Blickkontakt und jeweils eine Information nach der anderen geben Orientierung und Sicherheit."
          },
          {
            q: "Was bedeutet „Prophylaxe“ in der Pflege?",
            options: [
              "Eine teure Zusatzversicherung",
              "Die Reinigung der Stationsküche",
              "Die Abrechnung von Medikamenten",
              "Gezielte vorbeugende Maßnahmen zur Vermeidung von Krankheiten oder Komplikationen"
            ],
            answer: 3,
            explain: "Prophylaxen (z. B. Dekubitus-, Sturz-, Pneumonie- oder Thromboseprophylaxe) sollen gesundheitliche Risiken frühzeitig verhindern."
          }
        ]
      },
      {
        id: "wt-4",
        week: 4,
        title: "Woche 4: Generalprobe B2+",
        desc: "Komplexe Sprachstrukturen, Passiv in der Dokumentation, Schweigepflicht, Ausbildungsrecht und realitätsnahe Fallfragen.",
        questions: [
          {
            q: "Was gehört zur gesetzlichen Schweigepflicht in der Pflegeausbildung?",
            options: [
              "Man darf Patientennamen in sozialen Medien posten, solange kein Foto dabei ist.",
              "Man darf vertrauliche Informationen über Patientinnen und Patienten nicht an unbefugte Personen weitergeben – auch nicht nach Dienstende.",
              "Die Schweigepflicht gilt erst nach dem bestandenen Examen.",
              "Im Freundeskreis darf man Diagnosen erzählen, wenn man nicht den Nachnamen nennt."
            ],
            answer: 1,
            explain: "Die Schweigepflicht gilt ab dem ersten Ausbildungstag, auch gegenüber Familie und Freunden sowie nach Ende des Einsatzes oder der Ausbildung."
          },
          {
            q: "Welche Rolle hat die Zwischenprüfung in der generalistischen Pflegeausbildung?",
            options: [
              "Wer durchfällt, wird sofort aus Deutschland ausgewiesen.",
              "Sie dient nach rund zwei Jahren als gesetzliche Standortbestimmung zum Lernstand und als Grundlage für weitere Förderung.",
              "Sie ersetzt alle Abschlussprüfungen am Ende des dritten Jahres.",
              "Sie findet bereits in der ersten Ausbildungswoche statt."
            ],
            answer: 1,
            explain: "Am Ende des zweiten Ausbildungsdrittels ermittelt die Zwischenprüfung den aktuellen Ausbildungsstand, um Stärken und Förderbedarf frühzeitig zu erkennen."
          },
          {
            q: "Wählen Sie den grammatikalisch korrekten Passivsatz für eine Pflegebeschreibung:",
            options: [
              "Die Vitalzeichen wurden um 08:00 Uhr gemessen und dokumentiert.",
              "Die Vitalzeichen waren um 08:00 Uhr messen und dokumentiert.",
              "Die Vitalzeichen wurden um 08:00 Uhr misst und dokumentiert.",
              "Die Vitalzeichen haben um 08:00 Uhr gemessen worden."
            ],
            answer: 0,
            explain: "Das Vorgangspassiv im Präteritum wird mit „wurde/wurden + Partizip II“ gebildet – ideal für sachliche Berichte."
          },
          {
            q: "Ein Patient lehnt die geplante Unterstützung bei der Körperpflege ab. Wie reagieren Sie angemessen?",
            options: [
              "Ihn trotzdem waschen, weil es auf dem Tagesplan steht.",
              "Seine Entscheidung respektieren, ruhig nach dem Grund fragen, ggf. später erneut anbieten und die Fachkraft informieren.",
              "Die Angehörigen anrufen und verlangen, dass sie ihn zwingen.",
              "Nichts sagen und im Bericht eintragen, die Pflege sei erledigt worden."
            ],
            answer: 1,
            explain: "Selbstbestimmung und Würde haben höchste Priorität. Ablehnungen werden respektiert, einfühlsam besprochen, ehrlich dokumentiert und im Team weitergeleitet."
          },
          {
            q: "Welcher Satz zeigt eine nuancierte B2+-Aussage mit dem Konnektor „obwohl“?",
            options: [
              "Obwohl der Schichtdienst anfangs ungewohnt ist, hilft mir eine feste Tagesstruktur dabei, gut ausgeruht zu bleiben.",
              "Obwohl der Schichtdienst anfangs ungewohnt ist, ich bleibe gut ausgeruht.",
              "Obwohl der Schichtdienst ist anfangs ungewohnt, hilft mir eine feste Tagesstruktur.",
              "Obwohl der Schichtdienst anfangs ungewohnt, hilft mir gut ausgeruht bleiben."
            ],
            answer: 0,
            explain: "Im „obwohl“-Nebensatz steht das konjugierte Verb am Ende; im anschließenden Hauptsatz folgt direkt das finite Verb („hilft“) an Position 1 des zweiten Teils."
          },
          {
            q: "Was dokumentiert ein Ausbildungsnachweis in der Praxis?",
            options: [
              "Nur die privaten Einkäufe während der Pausen",
              "Die durchgeführten Einsätze, Lerninhalte und praktischen Ausbildungsnachweise als wichtigen Teil der Ausbildung",
              "Ausschließlich die Urlaubsanträge der gesamten Klinik",
              "Die persönlichen Diagnosen der Kolleginnen und Kollegen"
            ],
            answer: 1,
            explain: "Der Ausbildungsnachweis hilft, Praxiserfahrungen, Lernziele und Reflexionen systematisch festzuhalten, und wird für den Ausbildungsverlauf bzw. die Prüfungszulassung benötigt."
          },
          {
            q: "Was sollten Sie bei Informationen zu Visum, Zeugnisanerkennung und Sprachzertifikat grundsätzlich beachten?",
            options: [
              "Alle Bundesländer und Botschaften verlangen exakt dieselben Unterlagen ohne Ausnahme.",
              "Anerkennungsfragen werden erst nach Abschluss der Ausbildung relevant.",
              "Ein kurzer Screenshot aus sozialen Medien ersetzt jedes beglaubigte Dokument.",
              "Die konkreten Vorgaben können je nach Bundesland, zuständiger Stelle, Botschaft, Pflegeschule und Arbeitgeber variieren und sollten offiziell geprüft werden."
            ],
            answer: 3,
            explain: "Verlässliche Vorbereitung bedeutet, Anforderungen stets bei den zuständigen offiziellen Stellen (Botschaft/Konsulat, Anerkennungsstelle, Schule, Betrieb) zu prüfen."
          },
          {
            q: "Wie reagieren Sie am besten, wenn Sie im Interview auf eine sehr komplexe Fachfrage noch keine vollständige Antwort wissen?",
            options: [
              "Etwas frei erfinden und als sichere Tatsache präsentieren.",
              "Das Gespräch sofort beenden.",
              "Ehrlich bleiben, Ihr vorhandenes Grundverständnis kurz erklären und zeigen, wie Sie die Information verlässlich nachschlagen oder bei der Praxisanleitung klären.",
              "Sagen: „Das lernt man sowieso erst nach dem Examen.“"
            ],
            answer: 2,
            explain: "Intellektuelle Ehrlichkeit, sichere Einordnung eigener Grenzen und klare Lernbereitschaft wirken in einem B2+-Interview deutlich professioneller als Raten."
          }
        ]
      }
    ],

    /* -----------------------------------------------------------------
       5. Achievements (14 unlockable badges with verified metrics/icons)
       ----------------------------------------------------------------- */
    achievements: [
      { id: "ach-01", title: "Erster Schritt", desc: "Erste Interviewfrage als geübt markiert.", icon: "sparkles", metric: "totalPracticed", target: 1 },
      { id: "ach-02", title: "Interview-Routine", desc: "Insgesamt 15 Interviewfragen aktiv geübt.", icon: "briefcase", metric: "totalPracticed", target: 15 },
      { id: "ach-03", title: "Starke Arbeitgeber-Basis", desc: "20 Arbeitgeberfragen erfolgreich trainiert.", icon: "shield", metric: "empPracticed", target: 20 },
      { id: "ach-04", title: "Pflegeschul-Profi", desc: "15 Fragen für die Pflegeschule sicher geübt.", icon: "graduation", metric: "schPracticed", target: 15 },
      { id: "ach-05", title: "Wortschatz-Sammler", desc: "25 Pflege- und Interviewvokabeln gemeistert.", icon: "book", metric: "vocabMastered", target: 25 },
      { id: "ach-06", title: "Satzbaumeister", desc: "20 professionelle Satzbausteine gelernt.", icon: "layers", metric: "sentencesLearned", target: 20 },
      { id: "ach-07", title: "Pflegewissen aktiv", desc: "5 Pflegewissen-Einheiten abgeschlossen.", icon: "heart", metric: "pwDone", target: 5 },
      { id: "ach-08", title: "Aufmerksames Ohr", desc: "3 Hörverstehens-Übungen gemeistert.", icon: "headphones", metric: "listeningDone", target: 3 },
      { id: "ach-09", title: "Klare Ausdrucksweise", desc: "2 Schreibaufgaben erfolgreich abgeschlossen.", icon: "pen", metric: "writingDone", target: 2 },
      { id: "ach-10", title: "Sprechmut", desc: "3 freie Sprecheinheiten geübt.", icon: "mic", metric: "speakingSessions", target: 3 },
      { id: "ach-11", title: "Rhythmus & Aussprache", desc: "3 Shadowing-Runden konzentriert durchgeführt.", icon: "repeat", metric: "shadowSessions", target: 3 },
      { id: "ach-12", title: "Feuer gefangen", desc: "5 Lerntage in Folge aktiv geblieben.", icon: "flame", metric: "streak", target: 5 },
      { id: "ach-13", title: "Prüfungsfit", desc: "Alle 4 Wochentests abgeschlossen.", icon: "trophy", metric: "weeklyTests", target: 4 },
      { id: "ach-14", title: "Startklar für Deutschland", desc: "12 Punkte auf der Vorbereitungs-Checkliste erledigt.", icon: "check", metric: "checklistDone", target: 12 }
    ],

    /* -----------------------------------------------------------------
       6. Germany & Ausbildung Prep Guide (11 comprehensive sections)
       ----------------------------------------------------------------- */
    germanySections: [
      {
        id: "ge-01",
        title: "Generalistische Pflegeausbildung – Struktur & Aufbau",
        scope: "Allgemein (bundesweit)",
        scopeColor: "emerald",
        summary: "Seit dem Pflegeberufegesetz (PflBG) 2020 gibt es in Deutschland eine einheitliche, generalistische Ausbildung zur Pflegefachfrau bzw. zum Pflegefachmann. Sie befähigt zur Pflege von Menschen aller Altersgruppen in verschiedenen Versorgungssettings.",
        points: [
          {
            heading: "Drei Berufe in einem Abschluss",
            text: "Die generalistische Ausbildung führt die früher getrennten Bereiche Altenpflege, Gesundheits- und Krankenpflege sowie Gesundheits- und Kinderkrankenpflege zusammen. Dadurch eröffnen sich breite berufliche Perspektiven im Inland und – je nach Anerkennungsregeln – auch in der EU."
          },
          {
            heading: "Dauer und dualer Charakter",
            text: "In Vollzeit dauert die Ausbildung regulär drei Jahre (in Teilzeit entsprechend länger). Unterricht an der staatlich anerkannten Pflegeschule und praktische Einsätze beim Ausbildungsbetrieb sowie bei Kooperationspartnern wechseln sich blockweise ab."
          },
          {
            heading: "Vertiefung und Wahlmöglichkeiten",
            text: "Im letzten Ausbildungsdrittel wählen Auszubildende in der Regel einen Vertiefungseinsatz (z. B. stationäre Akutpflege, stationäre Langzeitpflege, ambulante Pflege, Pädiatrie oder Psychiatrie). Unter bestimmten gesetzlichen Voraussetzungen kann im dritten Jahr auch ein gesonderter Abschluss in der Alten- oder Kinderkrankenpflege gewählt werden."
          },
          {
            heading: "Zugangsvoraussetzungen (Überblick)",
            text: "In der Regel sind ein mittlerer Schulabschluss oder ein gleichwertiger anerkannter Abschluss bzw. eine Kombination aus Hauptschulabschluss und anerkannter Berufsausbildung sowie gesundheitliche Eignung, ein Führungszeugnis und ausreichende Deutschkenntnisse erforderlich."
          }
        ],
        note: "Genauigkeitshinweis: Alle Angaben in diesem Leitfaden bieten eine allgemeine Orientierung. Konkrete Zulassungs-, Anerkennungs-, Sprach-, Vertrags- und Visumsanforderungen hängen vom jeweiligen Bundesland, der Pflegeschule, dem Arbeitgeber und der zuständigen deutschen Auslandsvertretung ab und müssen stets über offizielle Stellen geprüft werden."
      },
      {
        id: "ge-02",
        title: "3-Jahres-Überblick: Theorie & Praxis",
        scope: "Allgemein (bundesweit)",
        scopeColor: "emerald",
        summary: "Die Ausbildung basiert auf einer bundesweit geregelten Stundenverteilung aus 2.100 Stunden Unterricht und 2.500 Stunden praktischer Ausbildung sowie einer Zwischenprüfung und einer dreiteiligen Abschlussprüfung.",
        points: [
          {
            heading: "2.100 Stunden Theorie (Pflegeschule)",
            text: "Im theoretischen und praktischen Unterricht lernen Sie unter anderem Pflegewissenschaften, Bezugswissenschaften (z. B. Anatomie, Krankheitslehre, Hygiene, Psychologie, Recht), Kommunikation, Beratung und Pflegeplanung. Die Lerninhalte sind handlungsorientiert aufgebaut."
          },
          {
            heading: "2.500 Stunden Praxis (Betrieb & Kooperationspartner)",
            text: "Die praktische Ausbildung gliedert sich in einen Orientierungseinsatz, Pflichteinsätze (stationäre Akutpflege, stationäre Langzeitpflege, ambulante Pflege, pädiatrische und psychiatrische Versorgung), weitere Einsätze sowie den Vertiefungseinsatz im dritten Ausbildungsjahr. Mindestens 10 % der jeweiligen Einsatzzeit sind gesetzlich als gezielte Praxisanleitung vorgesehen."
          },
          {
            heading: "Zwischenprüfung nach rund zwei Jahren",
            text: "Am Ende des zweiten Ausbildungsdrittels findet eine gesetzlich vorgesehene Zwischenprüfung statt. Sie dient als Standortbestimmung zum Lernstand – die Ergebnisse zeigen Stärken und möglichen Förderbedarf für den Weg bis zum Examen."
          },
          {
            heading: "Abschlussprüfungen am Ende des 3. Jahres",
            text: "Die staatliche Abschlussprüfung besteht aus einem schriftlichen Teil (mehrere Klausuren), einem praktischen Teil (Pflege in einer realen Versorgungssituation inklusive Planung und Reflexion) sowie einem mündlichen Teil."
          }
        ],
        note: "Die genaue zeitliche Abfolge der Theorie- und Praxisblöcke sowie interne Klausurtermine unterscheiden sich je nach Pflegeschule und Ausbildungsplan des Trägers."
      },
      {
        id: "ge-03",
        title: "Pflegeschule & Ausbildungsbetrieb",
        scope: "Schul- & Arbeitgeberabhängig",
        scopeColor: "amber",
        summary: "Im deutschen dualen Pflegesystem arbeiten zwei zentrale Partner eng zusammen: die Pflegeschule und der Träger der praktischen Ausbildung (Ausbildungsbetrieb). Beide sind vertraglich und pädagogisch vernetzt.",
        points: [
          {
            heading: "Aufgaben der Pflegeschule",
            text: "Die Pflegeschule plant und unterrichtet die 2.100 Theoriestunden, koordiniert die Praxisbegleitung (Besuche von Lehrkräften auf Station), unterstützt bei Lernschwierigkeiten und erstellt zusammen mit dem Betrieb den individuellen Ausbildungsplan."
          },
          {
            heading: "Aufgaben des Ausbildungsbetriebs",
            text: "Ihr Arbeitgeber schließt den Ausbildungsvertrag ab, zahlt die Ausbildungsvergütung, organisiert die Pflichteinsätze (auch bei Kooperationspartnern), stellt Berufskleidung und stellt qualifizierte Praxisanleiterinnen und Praxisanleiter für die Einarbeitung bereit."
          },
          {
            heading: "Warum es oft zwei Gespräche gibt",
            text: "Manche Bewerberinnen und Bewerber führen zunächst ein Interview mit dem Arbeitgeber (Klinik oder Pflegeeinrichtung) und zusätzlich ein Gespräch mit der kooperierenden Pflegeschule. Die Schule prüft besonders Lernmotivation, Sprachfähigkeit im Unterricht und Verständnis für den Theorie-Praxis-Wechsel."
          },
          {
            heading: "Kommunikation bei Problemen",
            text: "Wenn Theorie und Praxis nicht gut zusammenpassen oder ein Einsatz überfordert, sind Praxisanleitung, Kursleitung und – falls vorhanden – die Jugend- und Auszubildendenvertretung (JAV) bzw. der Betriebsrat wichtige Ansprechpersonen."
          }
        ],
        note: "Einige größere Kliniken betreiben eine eigene Pflegeschule am Standort; kleinere Einrichtungen kooperieren mit externen Berufsfachschulen. Fragen Sie im Gespräch ruhig nach dem Ablauf der Blockwochen."
      },
      {
        id: "ge-04",
        title: "Einsatzbereiche: Krankenhaus, Pflegeheim & Ambulante Pflege",
        scope: "Allgemein (bundesweit)",
        scopeColor: "emerald",
        summary: "Weil die Ausbildung generalistisch ist, lernen Sie alle wesentlichen Arbeitsfelder der Pflege in Deutschland praktisch kennen – vom Akutkrankenhaus bis zur häuslichen Versorgung.",
        points: [
          {
            heading: "Stationäre Akutpflege (Krankenhaus)",
            text: "Hier werden Patientinnen und Patienten mit akuten Erkrankungen, nach Operationen oder in Notfallsituationen behandelt. Der Alltag ist oft dynamisch, mit enger interprofessioneller Zusammenarbeit zwischen Pflege, Ärztinnen/Ärzten und Therapiebereichen."
          },
          {
            heading: "Stationäre Langzeitpflege (Pflegeheim / Seniorenzentrum)",
            text: "Der Fokus liegt auf langfristiger Begleitung, Lebensqualität, Alltagsstruktur, Beziehungspflege und dem Umgang mit chronischen Erkrankungen oder Demenz. Oft arbeiten Sie hier über längere Zeit eng mit denselben Bewohnerinnen und Bewohnern."
          },
          {
            heading: "Ambulante Pflege",
            text: "Pflegeteams besuchen Menschen zu Hause, unterstützen bei Körperpflege, Behandlungspflege, Mobilisation und Beratung und beziehen Angehörige aktiv ein. Selbstständige Organisation, Freundlichkeit als Gast im Haushalt und – je nach Einsatz – ein Führerschein oder Fahrrad spielen hier eine Rolle."
          },
          {
            heading: "Pädiatrie & Psychiatrie (Pflichteinsätze)",
            text: "Weitere gesetzliche Pflichteinsätze führen in die Kinder- und Jugendpflege (pädiatrische Versorgung) sowie in die allgemeine, gerontopsychiatrische oder kinder- und jugendpsychiatrische Versorgung. So entsteht ein ganzheitlicher Blick auf Lebensphasen und psychische Gesundheit."
          }
        ],
        note: "Welche konkreten Partnerkliniken, Heime oder ambulanten Dienste für Ihre Pflichteinsätze vorgesehen sind, legt der Ausbildungsbetrieb in Abstimmung mit der Pflegeschule fest."
      },
      {
        id: "ge-05",
        title: "Schichtdienst, Arbeitszeiten & Aufgaben",
        scope: "Arbeitgeberabhängig",
        scopeColor: "violet",
        summary: "Gesundheitsversorgung findet rund um die Uhr statt. Deshalb gehört Schichtarbeit – einschließlich Wochenenden und Feiertagen – in vielen Einrichtungen fest zur praktischen Ausbildung.",
        points: [
          {
            heading: "Typische Schichtmodelle",
            text: "Häufig gibt es Früh-, Spät- und (im späteren Ausbildungsverlauf unter gesetzlichen Rahmenbedingungen) Nachtdienste. In manchen Bereichen kommen auch Zwischendienste oder geteilte Dienste (z. B. ambulante Pflege) vor."
          },
          {
            heading: "Wichtige Schutzregeln & Dienstplan",
            text: "Arbeitszeiten, Pausen, Ruhezeiten zwischen Schichten sowie Wochenendausgleich richten sich nach Arbeitszeitgesetz, Jugendarbeitsschutzgesetz (bei Minderjährigen), Tarifvertrag und Betriebsvereinbarungen. Dienstpläne werden meist einige Wochen im Voraus veröffentlicht."
          },
          {
            heading: "Typische Aufgaben als Azubi",
            text: "Anfangs unterstützen Sie unter Anleitung bei Grundpflege, Mobilisation, Vitalzeichenkontrolle, Essensbegleitung, Krankenbeobachtung und Dokumentation. Mit wachsender Erfahrung übernehmen Sie zunehmend komplexere Aufgaben – stets abgestimmt auf Ihren Ausbildungsstand."
          },
          {
            heading: "Gesunder Umgang mit Schichtarbeit",
            text: "Arbeitgeber schätzen im Interview realistische Strategien: feste Schlafenszeiten, ausgewogene Ernährung, Bewegung, soziale Kontakte und klares Trennen von Arbeit und Erholung."
          }
        ],
        note: "Die genauen Schichtzeiten (z. B. Beginn und Ende des Frühdienstes) sowie Zuschläge für Nacht-, Sonntags- und Feiertagsarbeit variieren stark je nach Einrichtung und Tarifvertrag."
      },
      {
        id: "ge-06",
        title: "Deutsche Arbeitskultur",
        scope: "Allgemein (Orientierung)",
        scopeColor: "cyan",
        summary: "Ein offener, verlässlicher und strukturierter Arbeitsstil prägt viele Teams in Deutschland. Wer die ungeschriebenen Spielregeln kennt, fasst im Alltag deutlich schneller Fuß.",
        points: [
          {
            heading: "Pünktlichkeit & Planbarkeit",
            text: "Zum Dienstbeginn bereits umgezogen und einsatzbereit zu sein, gilt als Standard. Wenn doch einmal ein Bus oder Zug ausfällt, informieren Sie die Station sofort telefonisch – nie erst im Nachhinein."
          },
          {
            heading: "Direkte, sachliche Kommunikation",
            text: "Klare, ehrliche Rückmeldungen sind in Deutschland meistens nicht unhöflich gemeint, sondern sollen Missverständnisse vermeiden und Sicherheit schaffen. Ebenso wird erwartet, dass Sie offen sagen, wenn Sie etwas nicht verstanden haben."
          },
          {
            heading: "Eigeninitiative & Zuverlässigkeit",
            text: "Auszubildende sollen aktiv mitdenken, Notizen führen, pünktlich Aufgaben erledigen und bei Leerlauf freundlich fragen, wo Unterstützung sinnvoll ist – gleichzeitig aber stets innerhalb ihrer Kompetenzgrenzen handeln."
          },
          {
            heading: "Feedback & Fehlerkultur",
            text: "Konstruktive Kritik gehört zur Lernentwicklung. Ein offener Umgang mit Fehlern und Unsicherheiten schützt Patientinnen und Patienten und stärkt das Vertrauen im Team."
          }
        ],
        note: "Kulturelle Eindrücke sind Orientierungshilfen, keine starren Regeln: Jedes Team und jede Region in Deutschland hat eine eigene Atmosphäre."
      },
      {
        id: "ge-07",
        title: "Kommunikation & professionelles Verhalten",
        scope: "Allgemein (Orientierung)",
        scopeColor: "cyan",
        summary: "In der Pflege ist Sprache ebenso wichtig wie Fachwissen. Höflicher Umgang, aktive Klärung von Missverständnissen und klare Grenzen schaffen Vertrauen bei Team, Patienten und Angehörigen.",
        points: [
          {
            heading: "Siezen & Duzen",
            text: "Erwachsene Patientinnen, Patienten, Angehörige, Lehrkräfte und Vorgesetzte spricht man standardmäßig mit „Sie“ und Nachnamen an, bis ausdrücklich das „Du“ angeboten wird. In manchen Stationsteams duzt man sich untereinander – beobachten Sie zu Beginn einfach die Teamkultur."
          },
          {
            heading: "Aktives Nachfragen statt Raten",
            text: "Bei medizinischen oder pflegerischen Anweisungen gilt: Lieber einmal zu oft nachfragen als falsch handeln. Sätze wie „Habe ich richtig verstanden, dass …?“ wirken professionell und sicherheitsbewusst."
          },
          {
            heading: "Patientenkommunikation auf Augenhöhe",
            text: "Stellen Sie sich kurz vor, erklären Sie jeden Schritt vorab in verständlicher Sprache (ohne unnötigen Fachjargon), wahren Sie Intimsphäre und respektieren Sie kulturelle sowie persönliche Wünsche."
          },
          {
            heading: "Professionelle Distanz & Datenschutz",
            text: "Bleiben Sie freundlich und empathisch, aber wahren Sie gesunde Grenzen (z. B. keine privaten Kontodaten oder Social-Media-Kontakte mit Patienten austauschen). Sprechen Sie auf Fluren oder in öffentlichen Verkehrsmitteln niemals über Patientendaten."
          }
        ],
        note: "Sprachliche Perfektion wird beim Start nicht erwartet – wohl aber Verständlichkeit, Lernbereitschaft, Respekt und verantwortungsvolles Nachfragen."
      },
      {
        id: "ge-08",
        title: "Dokumente, Anerkennung & Visum",
        scope: "Bundeslandabhängig",
        scopeColor: "amber",
        summary: "Für internationale Bewerberinnen und Bewerber laufen zwei Wege parallel: die formale Prüfung der Schulabschlüsse in Deutschland sowie das Visumsverfahren bei der zuständigen deutschen Auslandsvertretung.",
        points: [
          {
            heading: "Schulabschluss & Anerkennung (ZAB / Bezirksregierung / Zeugnisanerkennungsstelle)",
            text: "Welches Amt für die Bewertung oder Gleichwertigkeitsbescheinigung Ihres Schulabschlusses zuständig ist, hängt vom Bundesland ab (z. B. Zeugnisanerkennungsstellen, Bezirksregierungen oder Kultusministerien). Informationen zur allgemeinen Einordnung liefert zudem die ZAB (Zentralstelle für ausländisches Bildungswesen) über anabin."
          },
          {
            heading: "Übersetzungen & Beglaubigungen",
            text: "Zeugnisse, Geburts- oder Nachweisdokumente müssen häufig amtlich beglaubigt und von vereidigten bzw. anerkannten Übersetzerinnen und Übersetzern ins Deutsche übertragen werden. Anforderungen können sich je nach Herkunftsland und Behörde unterscheiden."
          },
          {
            heading: "Visumsverfahren (Botschaft / Konsulat)",
            text: "Für die Einreise zur Berufsausbildung ist für Drittstaatsangehörige in der Regel ein nationales Visum erforderlich. Welche Dokumente (z. B. Ausbildungsvertrag, Sprachzertifikat, Schulplan, Lebenslauf, Krankenversicherung, ggf. Nachweis zur Lebensunterhaltssicherung) vorzulegen sind, entscheidet die jeweils zuständige deutsche Botschaft bzw. das Konsulat."
          },
          {
            heading: "Sprachzertifikat & Arbeitgeber-/Schulvorgaben",
            text: "Viele Betriebe, Pflegeschulen und Auslandsvertretungen verlangen mindestens B2-Deutschkenntnisse (manche akzeptieren im Einzelfall B1 mit Sprachkurs oder verlangen spezifische anerkannte Prüfungsinstitute wie telc, Goethe, ÖSD oder TestDaF – teils mit Modulanforderungen). Klären Sie stets frühzeitig, welches Zertifikat und welches Ausstellungsdatum akzeptiert wird."
          }
        ],
        note: "Wichtiger Hinweis: Visums-, Anerkennungs- und Sprachregeln können sich ändern und unterscheiden sich deutlich nach Bundesland, Herkunftsland, Botschaft, Pflegeschule und Arbeitgeber. Verlassen Sie sich ausschließlich auf aktuelle Auskünfte offizieller Stellen (z. B. Auslandsvertretung, zuständige Anerkennungsbehörde, Make it in Germany, Pflegeschule, Arbeitgeber)."
      },
      {
        id: "ge-09",
        title: "Wohnen, Transport & Alltag in Deutschland",
        scope: "Regional & Arbeitgeberabhängig",
        scopeColor: "violet",
        summary: "Eine gute Ankunftsorganisation nimmt enormen Druck aus den ersten Ausbildungswochen – besonders in Großstädten mit angespanntem Wohnungsmarkt.",
        points: [
          {
            heading: "Wohnen & Personalwohnheim",
            text: "Einige Kliniken und Träger bieten eigene Personalwohnheime, möblierte Zimmer oder Unterstützung bei der Wohnungssuche an – dies ist jedoch nicht selbstverständlich. Klären Sie frühzeitig, ob es eine Unterkunft gibt, wie hoch die Warmmiete inklusive Nebenkosten ist und wie die Kaution geregelt wird."
          },
          {
            heading: "Anmeldung, Bankkonto & Versicherungen",
            text: "Nach dem Einzug ist in Deutschland eine Anmeldung beim Einwohnermeldeamt (Bürgerbüro) erforderlich. Für Gehaltszahlung, Miete und Alltag folgen üblicherweise ein deutsches Girokonto, die Steuer-ID, die gesetzliche Krankenversicherung (oft unterstützt der Arbeitgeber) sowie sinnvoll ergänzende Versicherungen wie eine private Haftpflichtversicherung."
          },
          {
            heading: "Mobilität & Schichtzeiten",
            text: "Prüfen Sie vorab, ob Sie die Einrichtung und die Pflegeschule auch zum frühen Schichtbeginn oder späten Schichtende sicher mit Bus, Bahn oder Fahrrad erreichen können. Viele Betriebe bieten Zuschüsse zu Job- oder Azubi-Tickets an."
          },
          {
            heading: "Alltag, Einkauf & Integration",
            text: "Kleine Routinen helfen gegen Heimweh: Vereine, Sprachcafés, Lerngruppen in der Pflegeschule und Kollegenkontakte erleichtern den Start. Informieren Sie sich zudem über regionale Lebenshaltungskosten, da Miete und Nebenkosten zwischen Städten und ländlichen Regionen stark variieren."
          }
        ],
        note: "Welche konkreten Ankunftshilfen (z. B. Abholung, Wohnheim, Behördenbegleitung, Ticketzuschuss) angeboten werden, unterscheidet sich stark zwischen Arbeitgebern und Regionen."
      },
      {
        id: "ge-10",
        title: "Rechte, Pflichten & Erwartungen von Azubis",
        scope: "Allgemein & Arbeitgeberabhängig",
        scopeColor: "emerald",
        summary: "Ein Ausbildungsverhältnis begründet sowohl Schutzrechte als auch klare Pflichten. Wer beides kennt, startet selbstbewusst und fair in die Ausbildung.",
        points: [
          {
            heading: "Probezeit & Vertragssicherheit",
            text: "Nach dem Pflegeberufegesetz beginnt die Ausbildung mit einer Probezeit (gesetzlich sechs Monate). In dieser Zeit können beide Seiten prüfen, ob die Ausbildung passt. Nach der Probezeit gelten deutlich strengere Kündigungsschutzregeln."
          },
          {
            heading: "Schweigepflicht & Datenschutz",
            text: "Ab dem ersten Tag unterliegen Sie der gesetzlichen Schweigepflicht. Namen, Diagnosen, Zimmernummern oder Fotos aus dem Arbeitsumfeld dürfen niemals an Unbefugte oder über soziale Medien weitergegeben werden."
          },
          {
            heading: "Lernpflicht, Ausbildungsnachweis & Anwesenheit",
            text: "Zu den Pflichten zählen regelmäßige Teilnahme an Unterricht und Praxiseinsätzen, rechtzeitige Krankmeldung mit ggf. erforderlicher Arbeitsunfähigkeitsbescheinigung, sorgfältige Führung des Ausbildungsnachweises sowie ein respektvoller Umgang mit Team und Patienten. Wichtig: Gesetzlich geregelte Fehlzeitenobergrenzen beeinflussen die Prüfungszulassung."
          },
          {
            heading: "Ausbildungsvergütung, Urlaub & Schutzrechte",
            text: "Auszubildende haben Anspruch auf eine angemessene Ausbildungsvergütung (die konkrete Höhe richtet sich nach Tarifvertrag, Träger, Region und Ausbildungsjahr), gesetzlichen bzw. tariflichen Erholungsurlaub, Arbeitsschutz, Einweisung durch Praxisanleitung sowie die Freistellung für Schulunterricht und Prüfungen."
          }
        ],
        note: "Rechtliche Detailfragen (z. B. Fehlzeitenregelungen, Nebentätigkeit, Urlaubsplanung oder genaue Arbeitszeitkonten) richten sich nach Gesetz, Tarifvertrag, Betriebsvereinbarung und Ihrem persönlichen Ausbildungsvertrag."
      },
      {
        id: "ge-11",
        title: "Ausbildungsvergütung, Urlaub & Verträge",
        scope: "Arbeitgeberabhängig",
        scopeColor: "violet",
        summary: "Vertragsbedingungen in der Pflegeausbildung sind nicht überall gleich. Prüfen Sie jedes Angebot sorgfältig und lassen Sie sich unklare Klauseln vor der Unterschrift erläutern.",
        points: [
          {
            heading: "Ausbildungsvergütung – keine einheitliche Garantiezahl",
            text: "In Deutschland gibt es keinen für alle Einrichtungen identischen Euro-Betrag. Die Höhe der monatlichen Brutto-Ausbildungsvergütung hängt unter anderem vom Träger (öffentlich, kirchlich, freigemeinnützig oder privat), vom jeweils geltenden Tarifvertrag (z. B. TVöD, TV-L, AVR oder Haustarif), von der Region/dem Bundesland sowie vom Ausbildungsjahr (1., 2. oder 3. Jahr) ab. Zudem können mögliche Schicht- oder Wochenendzuschläge hinzukommen."
          },
          {
            heading: "Brutto vs. Netto & Lebenshaltungskosten",
            text: "Von der Bruttovergütung werden gesetzliche Sozialabgaben (Kranken-, Pflege-, Renten- und Arbeitslosenversicherung) sowie ggf. Steuern abgezogen. Vergleichen Sie den erwartbaren Nettobetrag immer mit den tatsächlichen Miet- und Lebenshaltungskosten vor Ort."
          },
          {
            heading: "Urlaubstage & Sonderleistungen",
            text: "Der Urlaubsanspruch darf die gesetzlichen Mindestvorgaben nicht unterschreiten; tarifgebundene Einrichtungen bieten häufig zusätzliche Urlaubstage oder Sonderzahlungen. Die konkrete Zahl steht im Ausbildungsvertrag bzw. im geltenden Tarifvertrag."
          },
          {
            heading: "Worauf Sie im Ausbildungsvertrag achten sollten",
            text: "Prüfen Sie vor der Unterschrift: Beginn und Dauer der Ausbildung, Name der kooperierenden Pflegeschule, Ausbildungsvergütung pro Jahr, wöchentliche Arbeitszeit, Urlaubsanspruch, Probezeit, Regelungen zu möglichen Rückzahlungs- oder Bindungsklauseln (besonders bei Vermittlungs- oder Umzugskostenhilfen!) sowie Ansprechpersonen."
          }
        ],
        note: "Wichtig: Diese App nennt bewusst keine pauschalen garantierten Gehaltszahlen. Verbindlich sind ausschließlich die Angaben in Ihrem schriftlichen Ausbildungsvertrag, im ggf. anwendbaren Tarifvertrag sowie die aktuellen offiziellen Hinweise Ihrer Einrichtung und der zuständigen Behörden."
      }
    ],

    /* -----------------------------------------------------------------
       7. Preparation & Arrival Checklist (18 interactive items)
       ----------------------------------------------------------------- */
    prepChecklist: [
      {
        id: "chk-01",
        group: "Dokumente",
        title: "Gültigen Reisepass prüfen",
        detail: "Sicherstellen, dass der Reisepass über den gesamten geplanten Zeitraum der Antragstellung und Einreise ausreichend gültig ist.",
        scope: "Botschaftsabhängig"
      },
      {
        id: "chk-02",
        group: "Dokumente",
        title: "Schulabschlusszeugnisse & Notenübersichten sammeln",
        detail: "Vollständige Kopien aller relevanten Schul- und ggf. Berufsabschlusszeugnisse sowie Fächer- und Stundennachweise bereitlegen.",
        scope: "Bundeslandabhängig"
      },
      {
        id: "chk-03",
        group: "Dokumente",
        title: "Beglaubigte Übersetzungen anfertigen lassen",
        detail: "Nach Rücksprache mit Arbeitgeber, Anerkennungsstelle oder Botschaft klären, welche Dokumente von vereidigten/anerkannten Übersetzern ins Deutsche übertragen werden müssen.",
        scope: "Bundeslandabhängig"
      },
      {
        id: "chk-04",
        group: "Dokumente",
        title: "Zeugnisanerkennung / Gleichwertigkeitsprüfung beantragen",
        detail: "Frühzeitig bei der zuständigen Stelle im Ziel-Bundesland prüfen, ob eine offizielle Anerkennung oder Bewertung des Schulabschlusses nötig ist.",
        scope: "Bundeslandabhängig"
      },
      {
        id: "chk-05",
        group: "Dokumente",
        title: "Gesundheitszeugnis, Impfstatus & Führungszeugnis klären",
        detail: "Vor dem Ausbildungsstart verlangen Einrichtungen in der Regel Nachweise zur gesundheitlichen Eignung, zum gesetzlichen Impfschutz (z. B. Masern) sowie ein Führungszeugnis.",
        scope: "Arbeitgeberabhängig"
      },
      {
        id: "chk-06",
        group: "Sprache",
        title: "Anerkanntes Deutschzertifikat vorbereiten",
        detail: "Prüfen, welches Niveau (häufig B2, teils B1 als Übergang) und welches Prüfungsinstitut von Pflegeschule, Arbeitgeber und Botschaft konkret akzeptiert werden.",
        scope: "Botschaftsabhängig"
      },
      {
        id: "chk-07",
        group: "Sprache",
        title: "Pflege- & Stationswortschatz aufbauen",
        detail: "Kernbegriffe zu Körper, Vitalzeichen, Hygiene, Grundpflege, Schichten und Teamkommunikation mit Artikel und Plural aktiv trainieren.",
        scope: "Allgemein"
      },
      {
        id: "chk-08",
        group: "Sprache",
        title: "Spontanes Sprechen & Rückfragen trainieren",
        detail: "Antworten frei formulieren üben, ohne Texte wörtlich abzulesen, und höfliche Nachfragesätze für echte Online- oder Vor-Ort-Interviews beherrschen.",
        scope: "Allgemein"
      },
      {
        id: "chk-09",
        group: "Sprache",
        title: "Hörverstehen an natürliches Tempo gewöhnen",
        detail: "Regelmäßig Alltagsdialoge, Nachrichten und medizinnahe Gespräche anhören, um auch schnellere oder leicht dialektgefärbte Stimmen besser zu verstehen.",
        scope: "Allgemein"
      },
      {
        id: "chk-10",
        group: "Bewerbung",
        title: "Lebenslauf im deutschen Standardformat erstellen",
        detail: "Übersichtlich, chronologisch/umgekehrt chronologisch, fehlerfrei auf Deutsch, mit klaren Angaben zu Bildung, Praktika, Sprachniveau und Kontakt.",
        scope: "Allgemein"
      },
      {
        id: "chk-11",
        group: "Bewerbung",
        title: "Individuelles Motivationsschreiben verfassen",
        detail: "Konkret begründen, warum Sie die generalistische Pflegeausbildung in Deutschland machen und was Sie an genau diesem Betrieb oder dieser Schule interessiert.",
        scope: "Allgemein"
      },
      {
        id: "chk-12",
        group: "Bewerbung",
        title: "Arbeitgeber- & Pflegeschulfragen durchspielen",
        detail: "Die wichtigsten Fragen zu Motivation, Schichtdienst, Teamarbeit, Schwächen, Konflikten und Lernmethoden laut üben – idealerweise im Mock-Interview.",
        scope: "Allgemein"
      },
      {
        id: "chk-13",
        group: "Bewerbung",
        title: "Eigene Rückfragen & Technik für das Interview testen",
        detail: "Kamera, Mikrofon, Licht, stabile Internetverbindung, ruhiger Hintergrund sowie 3–5 durchdachte Fragen an Betrieb oder Pflegeschule vorbereiten.",
        scope: "Allgemein"
      },
      {
        id: "chk-14",
        group: "Bewerbung",
        title: "Ausbildungsvertrag & Bedingungen sorgfältig prüfen",
        detail: "Vor Unterschrift Ausbildungsbeginn, Vergütung, Arbeitszeit, Urlaub, Probezeit, Pflegeschule sowie eventuelle Bindungs- oder Rückzahlungsklauseln genau lesen.",
        scope: "Arbeitgeberabhängig"
      },
      {
        id: "chk-15",
        group: "Ankunft",
        title: "Wohnmöglichkeit & Weg zur Arbeit klären",
        detail: "Verbindlich abstimmen, ob ein Personalwohnheim oder eine Wohnung bereitsteht, wie hoch die Warmmiete ist und wie die Anbindung zu Früh- und Spätdienstzeiten aussieht.",
        scope: "Arbeitgeberabhängig"
      },
      {
        id: "chk-16",
        group: "Ankunft",
        title: "Visumstermin & Krankenversicherung für die Einreise sichern",
        detail: "Nach Erhalt des Vertrags alle von der zuständigen deutschen Botschaft bzw. dem Konsulat geforderten Nachweise termingerecht einreichen und Versicherungsschutz klären.",
        scope: "Botschaftsabhängig"
      },
      {
        id: "chk-17",
        group: "Ankunft",
        title: "Erste Behördenschritte in Deutschland planen",
        detail: "Termin für die Wohnsitzanmeldung (Bürgerbüro) vormerken und Unterlagen für Girokonto, Steuer-ID und gesetzliche Krankenkasse griffbereit halten.",
        scope: "Allgemein"
      },
      {
        id: "chk-18",
        group: "Ankunft",
        title: "Praktische Startausstattung & Ansprechpersonen notieren",
        detail: "Rutschfeste, geschlossene Arbeitsschuhe (Vorgaben des Betriebs beachten), Notizbuch für den Ausbildungsnachweis sowie Telefonnummern von Praxisanleitung und Kursleitung sichern.",
        scope: "Arbeitgeberabhängig"
      }
    ]
  };
})();
