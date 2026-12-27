(function () {
  window.PflegeData = window.PflegeData || {};
  window.PflegeData.skills = {
    roleplays: [
      {
        id: "rp-01",
        title: "Arbeitgeber-Begrüßung & Schichtfrage",
        setting: "Arbeitgeber",
        difficulty: "B1",
        goal: "Höflich grüßen, Motivation für die generalistische Pflegeausbildung zeigen und realistisch auf Fragen zu Früh-, Spät- und Wochenenddiensten antworten.",
        turns: [
          {
            role: "Pflegedienstleitung",
            de: "Guten Tag! Schön, dass Sie pünktlich da sind. Hatten Sie eine gute Anreise und möchten Sie vielleicht ein Glas Wasser?",
            en: "Good afternoon! Nice that you arrived on time. Did you have a good trip and would you perhaps like a glass of water?",
            hint: "Bedanken Sie sich freundlich, nutzen Sie die Sie-Form und reagieren Sie natürlich auf das Angebot.",
            modelAnswer: "Guten Tag, Frau Weber! Vielen Dank für die Einladung. Die Anreise hat sehr gut geklappt, und über ein Glas Wasser ohne Kohlensäure freue ich mich sehr.",
            modelEn: "Good afternoon, Ms. Weber! Thank you very much for the invitation. The trip went very well, and I would be very happy to have a glass of still water."
          },
          {
            role: "Pflegedienstleitung",
            de: "Sehr gerne. Starten wir direkt: In unserer Klinik arbeiten wir im Drei-Schicht-System, also auch an Wochenenden und Feiertagen. Wie stellen Sie sich das vor?",
            en: "Gladly. Let's jump right in: in our clinic we work a three-shift system, including weekends and holidays. How do you feel about that?",
            hint: "Zeigen Sie Realismus und Flexibilität. Erwähnen Sie, dass gute Planung und Erholung wichtig sind.",
            modelAnswer: "Mir ist bewusst, dass Schichtarbeit und Wochenenddienste zur Pflege dazugehören. Patientinnen und Patienten brauchen rund um die Uhr Betreuung. Ich bin gut organisiert, achte auf ausreichend Schlaf und freue mich darauf, den Stationsalltag in allen Schichten kennenzulernen.",
            modelEn: "I am aware that shift work and weekend duties are part of nursing. Patients need care around the clock. I am well organized, make sure I get enough sleep, and look forward to getting to know ward life across all shifts."
          },
          {
            role: "Pflegedienstleitung",
            de: "Wie würden Sie reagieren, wenn eine Kollegin kurzfristig ausfällt und der Dienstplan umgestellt werden muss?",
            en: "How would you react if a colleague calls in sick at short notice and the roster has to be adjusted?",
            hint: "Betonen Sie Teamgeist, Ruhe und offene Kommunikation – gleichzeitig müssen Auszubildende ihre Ruhezeiten beachten.",
            modelAnswer: "Zuerst bleibe ich ruhig und schaue, wie ich das Team fair unterstützen kann. Als Auszubildender darf ich nicht überfordert werden, deshalb stimme ich jede Änderung immer mit der Stationsleitung oder der Praxisanleitung ab. Wenn meine Ruhezeiten passen, helfe ich natürlich gerne aus.",
            modelEn: "First I stay calm and look at how I can fairly support the team. As a trainee I must not be overloaded, so I always coordinate any change with the ward manager or clinical instructor. If my rest periods fit, I am of course glad to help out."
          },
          {
            role: "Pflegedienstleitung",
            de: "Eine letzte Frage für den Einstieg: Was wünschen Sie sich von den ersten vier Wochen bei uns?",
            en: "One last opening question: what do you hope for in your first four weeks with us?",
            hint: "Nennen Sie Einarbeitung, Fragenstellen, Basispflege und Zusammenarbeit im Team.",
            modelAnswer: "Ich wünsche mir eine strukturierte Einarbeitung mit einer festen Praxisanleitung. Mir ist wichtig, die Abläufe sauber zu lernen, offen Fragen zu stellen und Schritt für Schritt Vertrauen im Team und bei den Patientinnen aufzubauen.",
            modelEn: "I hope for a structured onboarding with a dedicated clinical instructor. It is important to me to learn the workflows properly, ask questions openly, and build trust step by step within the team and with patients."
          }
        ]
      },
      {
        id: "rp-02",
        title: "Verärgerte Angehörige auf Station",
        setting: "Krankenhaus",
        difficulty: "B2",
        goal: "Ruhe bewahren, Emotionen anerkennen, keine Schuld zuweisen und professionell an die zuständige Pflegefachkraft oder Stationsleitung verweisen.",
        turns: [
          {
            role: "Angehörige (Frau Keller)",
            de: "Entschuldigung, aber jetzt reicht es mir wirklich! Mein Vater hat vor über zwanzig Minuten geklingelt und niemand kommt ins Zimmer. Was machen Sie eigentlich hier?",
            en: "Excuse me, but I have really had enough now! My father rang the bell over twenty minutes ago and nobody came into the room. What are you actually doing here?",
            hint: "Bleiben Sie ruhig und empathisch. Nicht verteidigen, sondern Verständnis zeigen und konkret handeln.",
            modelAnswer: "Frau Keller, es tut mir sehr leid, dass Sie und Ihr Vater so lange warten mussten. Ich verstehe Ihren Ärger gut. Ich komme sofort mit ins Zimmer und schaue nach Ihrem Vater, damit wir klären, was er gerade braucht.",
            modelEn: "Ms. Keller, I am very sorry that you and your father had to wait so long. I understand your frustration well. I will come into the room right away and check on your father so we can clarify what he needs right now."
          },
          {
            role: "Angehörige (Frau Keller)",
            de: "Gestern wurde mir schon gesagt, die Schmerztablette kommt gleich, und dann hat es wieder ewig gedauert. Fühlen Sie sich überhaupt zuständig?",
            en: "Yesterday I was already told the pain pill would come right away, and then it took forever again. Do you even feel responsible?",
            hint: "Wichtige Grenze als Auszubildende/r: keine Medikamente eigenständig geben, sondern transparent die Zuständigkeit und den nächsten Schritt erklären.",
            modelAnswer: "Ja, das Wohl Ihres Vaters ist uns sehr wichtig. Ich bin Auszubildender und darf keine Schmerzmedikamente allein verabreichen oder beurteilen. Deshalb informiere ich jetzt sofort die zuständige Pflegefachkraft, damit sie zu Ihrem Vater kommt und die Schmerztherapie direkt prüft.",
            modelEn: "Yes, your father's well-being is very important to us. I am a trainee and am not allowed to administer or assess pain medication alone. That is why I will inform the responsible registered nurse immediately so she comes to your father and checks the pain therapy directly."
          },
          {
            role: "Angehörige (Frau Keller)",
            de: "Und wie kann ich sicher sein, dass das heute nicht wieder vergessen wird?",
            en: "And how can I be sure this won't be forgotten again today?",
            hint: "Geben Sie eine konkrete, überprüfbare Zusage ohne unrealistische Versprechen.",
            modelAnswer: "Ich gebe die Information sofort persönlich weiter und notiere die Uhrzeit sowie die Schmerzangabe Ihres Vaters für die Fachkraft. Außerdem komme ich in etwa zehn Minuten noch einmal kurz zurück und sage Ihnen Bescheid, wann das Gespräch mit ihr stattfindet.",
            modelEn: "I will pass the information on in person right away and note the time as well as your father's pain level for the nurse. I will also come back briefly in about ten minutes and let you know when the conversation with her will take place."
          },
          {
            role: "Angehörige (Frau Keller)",
            de: "Gut, dann erwarte ich, dass wirklich jemand kommt. Danke, dass Sie wenigstens zugehört haben.",
            en: "All right, then I expect someone will really come. Thank you for at least listening.",
            hint: "Bestätigen Sie die Vereinbarung ruhig und dokumentieren Sie anschließend das Gespräch.",
            modelAnswer: "Sehr gerne, Frau Keller. Ich kümmere mich jetzt direkt darum und sage Ihnen gleich Rückmeldung. Wenn Ihr Vater noch Wasser oder Hilfe beim Lagern braucht, können Sie jederzeit wieder klingeln.",
            modelEn: "You're very welcome, Ms. Keller. I will take care of this right now and get back to you shortly. If your father needs water or help repositioning, you can ring the bell again anytime."
          }
        ]
      },
      {
        id: "rp-03",
        title: "Verwirrte Demenz-Bewohnerin beruhigen",
        setting: "Pflegeheim",
        difficulty: "B2",
        goal: "Mit Validation statt Widerspruch reagieren, Sicherheit vermitteln, ruhige Sprache nutzen und die Bewohnerin würdevoll begleiten.",
        turns: [
          {
            role: "Bewohnerin (Frau Hoffmann)",
            de: "Halt! Lassen Sie mich sofort raus! Ich muss zum Bahnhof, meine Kinder kommen doch gleich von der Schule und ich habe meinen Mantel nicht!",
            en: "Stop! Let me out immediately! I have to go to the train station, my children are coming home from school any minute and I don't have my coat!",
            hint: "Nicht diskutieren („Sie wohnen hier im Heim!“). Nehmen Sie die Sorge ernst (Validation) und bleiben Sie auf Augenhöhe.",
            modelAnswer: "Frau Hoffmann, ich höre, dass Sie sich gerade große Sorgen um Ihre Kinder machen. Das ist bestimmt sehr anstrengend. Atmen wir erst einmal kurz durch – möchten Sie sich kurz neben mich setzen und mir von Ihren Kindern erzählen?",
            modelEn: "Ms. Hoffmann, I hear that you are very worried about your children right now. That must be very stressful. Let's take a quick breath first — would you like to sit beside me for a moment and tell me about your children?"
          },
          {
            role: "Bewohnerin (Frau Hoffmann)",
            de: "Nein, ich habe keine Zeit zum Sitzen! Wissen Sie überhaupt, wie spät es ist? Die warten ganz allein draußen!",
            en: "No, I don't have time to sit! Do you even know what time it is? They are waiting outside all alone!",
            hint: "Sanft Sicherheit geben, Körperhaltung ruhig halten und eine biografische oder sinnliche Ablenkung anbieten.",
            modelAnswer: "Ich bleibe jetzt ganz bei Ihnen, Frau Hoffmann, Sie sind nicht allein. Draußen ist es schon recht kühl und hier im Flur ist es warm und sicher. Wollen wir erst gemeinsam eine Tasse warmen Tee trinken und dann in Ruhe weitersehen?",
            modelEn: "I will stay right here with you, Ms. Hoffmann, you are not alone. It is already quite chilly outside and here in the hallway it is warm and safe. Shall we have a warm cup of tea together first and then see from there?"
          },
          {
            role: "Bewohnerin (Frau Hoffmann)",
            de: "Hm… Tee? Meine Tochter mag auch immer Kamillentee. Aber versprechen Sie, dass wir danach schauen?",
            en: "Hmm… tea? My daughter always likes chamomile tea too. But do you promise we will check afterward?",
            hint: "Wertschätzend eingehen, positive Erinnerung aufgreifen und ehrlich sowie beruhigend bleiben.",
            modelAnswer: "Kamillentee klingt wunderbar, den mache ich Ihnen gerne sofort. Danach schauen wir zusammen, wie es Ihnen geht. Erzählen Sie mir doch auf dem Weg zum Aufenthaltsraum, wie Ihre Tochter heißt.",
            modelEn: "Chamomile tea sounds wonderful, I will gladly make that for you right away. Afterward we will see together how you are feeling. Tell me on the way to the lounge what your daughter's name is."
          }
        ]
      },
      {
        id: "rp-04",
        title: "Ärztin anrufen – Fieber & Blutdruckabfall",
        setting: "Krankenhaus",
        difficulty: "B2+",
        goal: "Strukturiert nach dem ISBAR-Schema melden: Name, Station, Patient, gemessene Vitalzeichen, klinische Veränderung und klare Bitte um Rückmeldung.",
        turns: [
          {
            role: "Stationsärztin (Dr. Bergmann)",
            de: "Dr. Bergmann, Innere Medizin. Wer spricht und worum geht es?",
            en: "Dr. Bergmann, internal medicine. Who is speaking and what is this about?",
            hint: "Nennen Sie Ihren Namen, Ihre Rolle (in Absprache mit der Fachkraft), Station, Zimmer und Patient.",
            modelAnswer: "Guten Tag, Frau Dr. Bergmann. Hier spricht David, Auszubildender auf Station 4B. Ich rufe im Auftrag meiner examinierten Kollegin Frau Klein wegen Herrn Schmidt in Zimmer 412 an.",
            modelEn: "Good afternoon, Dr. Bergmann. This is David, trainee on ward 4B. I am calling on behalf of my registered nurse colleague Ms. Klein regarding Mr. Schmidt in room 412."
          },
          {
            role: "Stationsärztin (Dr. Bergmann)",
            de: "Okay, was ist bei Herrn Schmidt auffällig? Geben Sie mir bitte direkt die Werte.",
            en: "Okay, what is notable about Mr. Schmidt? Please give me the values directly.",
            hint: "Nennen Sie präzise Vitalzeichen mit Vergleichswert (Temperatur, RR, Puls, SpO2) und Zustand des Patienten.",
            modelAnswer: "Herr Schmidt hat aktuell 38,9 Grad Fieber, heute Morgen lag er bei 37,1. Der Blutdruck ist von 128 zu 78 auf 94 zu 58 abgefallen, der Puls liegt bei 108 und die Sauerstoffsättigung bei 93 Prozent unter Raumluft. Er wirkt deutlich müder als vor zwei Stunden.",
            modelEn: "Mr. Schmidt currently has a fever of 38.9 degrees; this morning he was at 37.1. His blood pressure dropped from 128 over 78 to 94 over 58, his pulse is 108, and oxygen saturation is 93 percent on room air. He appears noticeably more tired than two hours ago."
          },
          {
            role: "Stationsärztin (Dr. Bergmann)",
            de: "Gut, dass Sie das sofort melden. Haben Sie schon eine Idee für die nächste Maßnahme oder gibt es Vorerkrankungen, die ich im Blick haben muss?",
            en: "Good that you report this immediately. Do you already have an idea for the next step, or are there pre-existing conditions I should keep in mind?",
            hint: "Relevante Vorerkrankung nennen (falls bekannt), aktuelle Frage stellen und nach ärztlicher Anordnung bitten (Read-Back!).",
            modelAnswer: "In der Akte steht eine bekannte Herzinsuffizienz und ein Harnwegsinfekt wird seit gestern abgeklärt. Sollen wir Sauerstoff über Nasenbrille geben und wie schnell können Sie zur Untersuchung vorbeikommen? Ich lese die Anordnungen gerne sofort wieder vor.",
            modelEn: "The chart lists known heart failure, and a urinary tract infection has been under evaluation since yesterday. Should we start oxygen via nasal cannula, and how soon can you come by for an examination? I will gladly read the orders back right away."
          },
          {
            role: "Stationsärztin (Dr. Bergmann)",
            de: "Ich komme in zehn Minuten hoch. Bitte zwei Liter Sauerstoff geben, Beine leicht hochlagern und die Kurve bereitlegen. Verstanden?",
            en: "I'll come up in ten minutes. Please give two liters of oxygen, slightly elevate the legs, and have the chart ready. Understood?",
            hint: "Wiederholen Sie jede Anordnung exakt (Read-Back), um Missverständnisse auszuschließen.",
            modelAnswer: "Verstanden, ich wiederhole kurz: Sie kommen in zehn Minuten. Wir geben zwei Liter Sauerstoff, lagern die Beine leicht hoch und legen die Patientenkurve bereit. Ich gebe das sofort an Frau Klein weiter. Vielen Dank!",
            modelEn: "Understood, let me repeat briefly: you are coming in ten minutes. We give two liters of oxygen, slightly elevate the legs, and prepare the patient chart. I will pass that on to Ms. Klein immediately. Thank you!"
          }
        ]
      },
      {
        id: "rp-05",
        title: "Theorie-Praxis-Frage in der Pflegeschule",
        setting: "Pflegeschule",
        difficulty: "B2",
        goal: "Einen Theorie-Praxis-Unterschied respektvoll ansprechen, ohne Kolleginnen abzuwerten, und sachlich nach der Begründung fragen.",
        turns: [
          {
            role: "Lehrkraft (Herr Hartmann)",
            de: "Sie haben im Unterricht gelernt, wie eine hygienische Händedesinfektion und die Dekubitusprophylaxe nach aktuellem Standard ablaufen. Gibt es Erfahrungen aus Ihrem Praxiseinsatz, die Sie fragen möchten?",
            en: "In class you learned how hygienic hand disinfection and pressure ulcer prophylaxis follow current standards. Are there experiences from your clinical placement you would like to ask about?",
            hint: "Beschreiben Sie die Beobachtung neutral (Ich-Botschaft) und fragen Sie nach der fachlichen Bewertung.",
            modelAnswer: "Ja, Herr Hartmann. Auf meiner Station habe ich gesehen, dass zwei Kolleginnen bei großem Zeitdruck zwischen zwei Bewohnern nur Handschuhe gewechselt, aber nicht die Hände desinfiziert haben. Im Unterricht haben wir gelernt, dass das nicht ausreicht. Wie spreche ich so etwas als Auszubildender gut an?",
            modelEn: "Yes, Mr. Hartmann. On my ward I saw that under high time pressure two colleagues only changed gloves between two residents without disinfecting their hands. In class we learned that is not enough. How do I address something like that well as a trainee?"
          },
          {
            role: "Lehrkraft (Herr Hartmann)",
            de: "Sehr gute Beobachtung. Was genau ist denn das Risiko, wenn man nach dem Ausziehen der Handschuhe keine Händedesinfektion durchführt?",
            en: "Very good observation. What exactly is the risk if you do not perform hand disinfection after taking off gloves?",
            hint: "Nennen Sie Mikroperforationen, Kontamination beim Ausziehen und Übertragung von Keimen.",
            modelAnswer: "Einmalhandschuhe können kleine, unsichtbare Löcher haben, und beim Ausziehen können Keime auf die Haut gelangen. Ohne anschließende Desinfektion besteht die Gefahr, dass ich Erreger auf den nächsten Patienten oder auf Flächen übertrage.",
            modelEn: "Disposable gloves can have tiny, invisible holes, and germs can reach the skin when removing them. Without subsequent disinfection, there is a risk of transferring pathogens to the next patient or surfaces."
          },
          {
            role: "Lehrkraft (Herr Hartmann)",
            de: "Richtig. Und wie formulieren Sie das im Gespräch mit der Kollegin, ohne dass sie sich angegriffen fühlt?",
            en: "Correct. And how do you phrase that in a conversation with the colleague without making her feel attacked?",
            hint: "Fragen Sie interessiert nach statt zu belehren; nutzen Sie ggf. die Praxisanleitung.",
            modelAnswer: "Ich würde unter vier Augen und ruhig fragen, zum Beispiel: „Ich bin gerade unsicher, weil wir in der Schule gelernt haben, danach immer zu desinfizieren. Mache ich es richtig, wenn ich mir trotz Handschuhen die Hände desinfiziere?“ Wenn es häufiger passiert, spreche ich mit meiner Praxisanleitung.",
            modelEn: "I would ask calmly in private, for example: 'I am unsure right now because in school we learned to always disinfect afterward. Am I doing it right if I disinfect my hands despite gloves?' If it happens more often, I will talk to my clinical instructor."
          }
        ]
      },
      {
        id: "rp-06",
        title: "Praxisanleiterin um Feedback bitten",
        setting: "Pflegeheim",
        difficulty: "B2",
        goal: "Aktiv konstruktives Feedback nach einer Pflegehandlung einholen, eigene Stärken und Unsicherheiten reflektieren und konkrete Lernziele vereinbaren.",
        turns: [
          {
            role: "Praxisanleiterin (Frau Neumann)",
            de: "So, die Grundpflege bei Herrn Lorenz ist geschafft. Haben Sie kurz fünf Minuten für unser kurzes Auswertungsgespräch?",
            en: "So, basic care for Mr. Lorenz is done. Do you have five minutes for our short debriefing conversation?",
            hint: "Zeigen Sie Offenheit und starten Sie mit einer kurzen Selbsteinschätzung.",
            modelAnswer: "Sehr gerne, Frau Neumann. Mir ist direkt aufgefallen, dass die Kommunikation mit Herrn Lorenz gut geklappt hat und ich ihm alles Schritt für Schritt erklärt habe. Bei der Körperpflege im Bett war ich allerdings beim Drehen noch etwas unsicher.",
            modelEn: "Gladly, Ms. Neumann. I immediately noticed that communication with Mr. Lorenz went well and that I explained everything step by step. During bed care, however, I was still a bit unsure when turning him."
          },
          {
            role: "Praxisanleiterin (Frau Neumann)",
            de: "Genau, das stimmt: Sie haben sehr freundlich gesprochen und die Intimsphäre beachtet. Beim Bewegen habe ich gesehen, dass Ihr Rücken stark gebeugt war. Woran lag das?",
            en: "Right, that's true: you spoke very kindly and respected his privacy. While moving him I saw your back was heavily bent. Why was that?",
            hint: "Nehmen Sie die Kritik sachlich an (nicht rechtfertigen) und denken Sie an Ergonomie und Arbeitsschutz.",
            modelAnswer: "Danke für den Hinweis. Ich war so konzentriert auf Herrn Lorenz, dass ich vergessen habe, das Bett auf Hüfthöhe hochzufahren. So habe ich unergonomisch gearbeitet und meinen Rücken belastet.",
            modelEn: "Thank you for the tip. I was so focused on Mr. Lorenz that I forgot to raise the bed to hip height. That way I worked unergonomically and strained my back."
          },
          {
            role: "Praxisanleiterin (Frau Neumann)",
            de: "Gute Einsicht. Was nehmen Sie sich als konkretes Lernziel für den nächsten Frühdienst vor?",
            en: "Good insight. What concrete learning goal do you set for yourself for the next early shift?",
            hint: "Formulieren Sie ein klares, überprüfbares Ziel für die nächste Schicht.",
            modelAnswer: "Morgen checke ich vor jeder Pflegehandlung zuerst zwei Dinge: Bett auf Arbeitshöhe und alle Materialien griffbereit. Dann achte ich auf meinen Ausfallschritt und bitte Sie am Ende noch einmal kurz zu schauen, ob es besser aussieht.",
            modelEn: "Tomorrow, before every care task, I will check two things first: bed at working height and all materials within reach. Then I will pay attention to my lunge stance and ask you at the end to take another quick look to see if it looks better."
          }
        ]
      },
      {
        id: "rp-07",
        title: "Telefonische Krankmeldung auf Station",
        setting: "Arbeitgeber",
        difficulty: "B1",
        goal: "Rechtzeitig vor Dienstbeginn anrufen, klare Fakten geben (Name, Schicht, voraussichtliche Dauer, Arztbesuch/eAU) und die Pflegeschule berücksichtigen.",
        turns: [
          {
            role: "Stationsleitung (Herr Vogt)",
            de: "Station 2A, Vogt am Apparat. Guten Morgen!",
            en: "Ward 2A, Vogt speaking. Good morning!",
            hint: "Grüßen Sie höflich, nennen Sie Ihren Namen und den Grund Ihres Anrufs direkt und ohne lange Geschichten.",
            modelAnswer: "Guten Morgen, Herr Vogt. Hier spricht Leila. Es tut mir leid, aber ich bin krank und kann meinen heutigen Spätdienst ab 14 Uhr leider nicht antreten.",
            modelEn: "Good morning, Mr. Vogt. This is Leila. I am sorry, but I am sick and unfortunately cannot take my late shift today starting at 2 p.m."
          },
          {
            role: "Stationsleitung (Herr Vogt)",
            de: "Das ist schade, aber gute Besserung. Wissen Sie schon, ob Sie morgen wieder kommen können, und gehen Sie zum Arzt?",
            en: "That's a shame, but get well soon. Do you already know whether you can come back tomorrow, and are you going to the doctor?",
            hint: "Keine intimen Diagnosen nennen (Privatsphäre!). Sagen Sie, wann Sie zum Arzt gehen und wie Sie den Arbeitgeber informieren.",
            modelAnswer: "Vielen Dank. Ich habe Fieber und gehe heute Vormittag um 10 Uhr in die Hausarztpraxis. Ich sage Ihnen danach sofort Bescheid, wie lange ich voraussichtlich krankgeschrieben bin, damit die elektronische Arbeitsunfähigkeitsbescheinigung abgerufen werden kann.",
            modelEn: "Thank you very much. I have a fever and am going to the family doctor's office at 10 a.m. this morning. I will let you know right afterward how long I will probably be signed off sick so the electronic sick note can be retrieved."
          },
          {
            role: "Stationsleitung (Herr Vogt)",
            de: "Sehr gut, danke für den frühen Anruf. Denken Sie bitte auch daran, die Pflegeschule zu informieren, falls morgen ein Schultag ist.",
            en: "Very good, thank you for calling early. Please also remember to inform the nursing school in case tomorrow is a school day.",
            hint: "Bestätigen Sie die Information und verabschieden Sie sich freundlich.",
            modelAnswer: "Das mache ich auf jeden Fall, ich schreibe dem Sekretariat der Pflegeschule ebenfalls noch eine E-Mail. Ich melde mich spätestens um 12 Uhr mit dem Update bei Ihnen. Vielen Dank und einen guten Dienst!",
            modelEn: "I will definitely do that; I will also send an email to the nursing school office. I will get back to you with an update by 12 p.m. at the latest. Thank you and have a good shift!"
          }
        ]
      },
      {
        id: "rp-08",
        title: "Kolleginnen-Konflikt bei der Übergabe",
        setting: "Krankenhaus",
        difficulty: "B2+",
        goal: "Vor dem Team sachlich bleiben, persönliche Vorwürfe entschärfen, die Patientensicherheit in den Fokus stellen und das Gespräch nach der Übergabe konstruktiv klären.",
        turns: [
          {
            role: "Kollegin (Sabine)",
            de: "Also ehrlich, bei Zimmer 304 wurde die Flüssigkeitsbilanz schon wieder nicht vollständig eingetragen! Ständig muss der Spätdienst die Arbeit vom Frühdienst nachholen.",
            en: "Honestly, for room 304 the fluid balance wasn't completely recorded again! The late shift constantly has to catch up on the early shift's work.",
            hint: "Nicht defensiv zurückschlagen. Fakten anerkennen und die Übergabe zügig auf die Patientenversorgung zurücklenken.",
            modelAnswer: "Danke für den Hinweis, Sabine. Die Trinkmenge von 11 bis 13 Uhr fehlt tatsächlich noch im Bogen – das hätte ich eintragen müssen. Ich trage die Menge aus dem Becher direkt nach der Übergabe nach, damit die Bilanz stimmt.",
            modelEn: "Thanks for pointing that out, Sabine. The fluid intake from 11 to 1 p.m. is indeed still missing on the sheet — I should have entered that. I will add the amount from the cup right after handover so the balance is accurate."
          },
          {
            role: "Kollegin (Sabine)",
            de: "Das sage ich jedes Mal, aber am nächsten Tag sieht es wieder genauso aus. Das ist einfach unkollegial.",
            en: "I say that every time, yet the next day it looks the same again. That is simply not collegial.",
            hint: "Verlagerung auf ein Vier-Augen-Gespräch nach der Übergabe, ruhig und lösungsorientiert.",
            modelAnswer: "Ich merke, dass dich das wirklich ärgert, und ich möchte das ernst nehmen. Lass uns die Übergabe jetzt kurz zu Ende bringen, damit die anderen pünktlich auf Station können. Gleich danach sprechen wir zwei Minuten in Ruhe darüber, wie wir das besser abstimmen.",
            modelEn: "I notice this really bothers you, and I want to take it seriously. Let's briefly finish the handover now so the others can get onto the ward on time. Right afterward, let's talk calmly for two minutes about how we can coordinate this better."
          },
          {
            role: "Kollegin (Sabine, danach unter vier Augen)",
            de: "Okay, wir sind allein. Warum klappt das mit den Bilanzen im Frühdienst denn nicht?",
            en: "Okay, we're alone. Why aren't the balances working out during the early shift?",
            hint: "Ich-Botschaft, konkrete Ursache benennen (keine Ausrede) und gemeinsame Lösung vorschlagen.",
            modelAnswer: "Mir ist wichtig, dass du dich auf meine Dokumentation verlassen kannst. Wenn es vormittags eng wird, vergesse ich manchmal, die letzte Tasse direkt einzutragen. Wäre es eine Lösung, dass wir um 12:30 Uhr kurz gemeinsam auf die offenen Bilanzen schauen, bevor die Übergabe startet?",
            modelEn: "It is important to me that you can rely on my documentation. When mornings get hectic, I sometimes forget to enter the last cup immediately. Would it be a solution for us to quickly check open balances together at 12:30 before handover starts?"
          }
        ]
      }
    ],
    dailySpeaking: [
      {
        id: "ds-01",
        title: "Stelle dich in 60 Sekunden vor",
        seconds: 60,
        prompt: "Stelle dich einer Pflegedienstleitung vor: Wer bist du, was machst du gerade, und warum möchtest du die Pflegeausbildung machen?",
        promptEn: "Introduce yourself to a nursing director: who are you, what are you doing right now, and why do you want to do the nursing training?",
        keywords: ["Vorstellung", "Pflegeausbildung", "Motivation"],
        sample: "Guten Tag, mein Name ist Amin, ich bin 23 Jahre alt und lebe seit zwei Jahren in Deutschland. Zurzeit verbessere ich mein Deutsch auf B2-Niveau und habe schon ein kurzes Praktikum im Pflegeheim gemacht. Dabei habe ich gemerkt, wie viel mir die Arbeit mit Menschen bedeutet. Deshalb möchte ich die generalistische Pflegeausbildung beginnen und zuverlässig im Team mitarbeiten."
      },
      {
        id: "ds-02",
        title: "Warum generalistische Pflegeausbildung?",
        seconds: 75,
        prompt: "Erkläre, was dir an der generalistischen Ausbildung gefällt, bei der man Krankenhaus, Pflegeheim und ambulante Pflege kennenlernt.",
        promptEn: "Explain what you like about the generalist training where you get to know hospital, nursing home, and outpatient care.",
        keywords: ["generalistisch", "Einblicke", "Vielseitigkeit"],
        sample: "An der generalistischen Pflegeausbildung gefällt mir besonders, dass ich alle drei Bereiche kennenlerne: das Krankenhaus, die stationäre Langzeitpflege und die ambulante Pflege. So verstehe ich den ganzen Versorgungsweg einer Patientin oder eines Patienten. Außerdem bleibt der Abschluss flexibel und bietet mir später viele Weiterbildungsmöglichkeiten."
      },
      {
        id: "ds-03",
        title: "Eine Stärke mit Praxisbeispiel",
        seconds: 60,
        prompt: "Nenne eine persönliche Stärke, die für die Pflege wichtig ist, und gib ein konkretes Beispiel aus deinem Alltag.",
        promptEn: "Name one personal strength important for nursing and give a concrete example from everyday life.",
        keywords: ["Geduld", "Beispiel", "Vertrauen"],
        sample: "Eine meiner Stärken ist Geduld. Als ich meinen älteren Nachbarn bei Terminen begleitet habe, war er oft nervös und hat Dinge mehrfach gefragt. Ich bin ruhig geblieben, habe langsam gesprochen und alles klar aufgeschrieben. Genau diese Ruhe hilft auch Patientinnen und Patienten, sich sicher zu fühlen."
      },
      {
        id: "ds-04",
        title: "Umgang mit Stress im Frühdienst",
        seconds: 60,
        prompt: "Was machst du, wenn im Frühdienst plötzlich mehrere Klingeln gleichzeitig läuten und du unter Zeitdruck stehst?",
        promptEn: "What do you do when several call bells ring at the same time on an early shift and you are under time pressure?",
        keywords: ["Prioritäten", "Ruhe", "Team"],
        sample: "Wenn viel gleichzeitig passiert, atme ich zuerst tief durch und setze Prioritäten. Akute Notfälle und Schmerzen kommen immer zuerst. Wenn ich allein nicht alles schaffe, bitte ich eine Kollegin frühzeitig um Hilfe, statt hektisch Fehler zu machen. Sicherheit geht immer vor Tempo."
      },
      {
        id: "ds-05",
        title: "Schichtarbeit & Erholung",
        seconds: 60,
        prompt: "Wie organisierst du dein Privatleben, damit du trotz Früh-, Spät- und Wochenenddiensten gesund und wach bleibst?",
        promptEn: "How do you organize your private life so you stay healthy and alert despite early, late, and weekend shifts?",
        keywords: ["Schlaf", "Ausgleich", "Planung"],
        sample: "Ich plane meine Woche frühzeitig, sobald der Dienstplan da ist. Nach Spätdiensten achte ich auf ruhige Abende und genug Schlaf, damit ich fit bleibe. Außerdem helfen mir regelmäßige Spaziergänge, Sport und gutes Essen, um Stress abzubauen und langfristig gesund in der Pflege zu arbeiten."
      },
      {
        id: "ds-06",
        title: "Respekt & Privatsphäre",
        seconds: 60,
        prompt: "Wie schützt du bei der Körperpflege die Würde und Intimsphäre einer Bewohnerin oder eines Patienten?",
        promptEn: "How do you protect a resident's or patient's dignity and privacy during personal care?",
        keywords: ["Intimsphäre", "anklopfen", "erklären"],
        sample: "Bevor ich das Zimmer betrete, klopfe ich an und warte auf Antwort. Während der Pflege schließe ich Tür und Vorhang, decke den Körper nur so weit auf wie nötig und erkläre jeden Schritt vorher. Ich frage auch, was die Person noch selbst machen kann, um ihre Selbstständigkeit zu stärken."
      },
      {
        id: "ds-07",
        title: "Einen Fehler zugeben",
        seconds: 75,
        prompt: "Erzähle, wie du reagierst, wenn du in der Ausbildung einen kleinen Fehler bemerkst – zum Beispiel eine fehlende Dokumentation.",
        promptEn: "Explain how you react when you notice a small mistake during training — for example missing documentation.",
        keywords: ["Ehrlichkeit", "melden", "lernen"],
        sample: "Wenn ich einen Fehler bemerke, verstecke ich ihn auf keinen Fall. Ich sage sofort meiner Praxisanleitung oder der zuständigen Fachkraft Bescheid, damit wir gemeinsam prüfen, ob ein Risiko für den Patienten besteht. Danach korrigiere ich den Eintrag korrekt und überlege, wie ich den Fehler beim nächsten Mal vermeide."
      },
      {
        id: "ds-08",
        title: "Ein schwerer Tag in der Pflege",
        seconds: 75,
        prompt: "Wie gehst du emotional damit um, wenn es einer Patientin schlecht geht oder ein Bewohner verstirbt?",
        promptEn: "How do you cope emotionally when a patient is doing poorly or a resident passes away?",
        keywords: ["Mitgefühl", "Gespräch", "Abgrenzung"],
        sample: "Es ist menschlich, wenn einen solche Momente berühren. Mir hilft es, offen im Team oder mit meiner Praxisanleitung darüber zu sprechen, statt alles in mich hineinzufressen. Gleichzeitig lerne ich, professionelle Nähe und gesunde Abgrenzung zu verbinden, damit ich auch am nächsten Tag kraftvoll für andere da sein kann."
      },
      {
        id: "ds-09",
        title: "Krankenhaus vs. Pflegeheim",
        seconds: 60,
        prompt: "Erkläre den wichtigsten Unterschied zwischen der Arbeit im Krankenhaus und der Arbeit im Pflegeheim.",
        promptEn: "Explain the main difference between working in a hospital and working in a nursing home.",
        keywords: ["Akutpflege", "Alltag", "Beziehung"],
        sample: "Im Krankenhaus stehen meist akute Krankheiten, schnelle Diagnostik und kürzere Aufenthalte im Mittelpunkt. Im Pflegeheim leben die Bewohnerinnen und Bewohner langfristig, deshalb geht es stärker um Lebensqualität, Tagesstruktur, Biografiearbeit und stabile Beziehungen. Beides ist fachlich anspruchsvoll und ergänzt sich sehr gut."
      },
      {
        id: "ds-10",
        title: "Eine kluge Rückfrage an den Arbeitgeber",
        seconds: 45,
        prompt: "Das Vorstellungsgespräch endet mit „Haben Sie noch Fragen an uns?“ Formuliere zwei starke, höfliche Rückfragen.",
        promptEn: "The interview ends with 'Do you have any questions for us?' Formulate two strong, polite follow-up questions.",
        keywords: ["Einarbeitung", "Praxisanleitung", "Schulwechsel"],
        sample: "Ja, sehr gerne. Erstens würde mich interessieren, wie die Einarbeitung in den ersten Wochen genau abläuft und wie oft wir Gespräche mit der Praxisanleitung haben. Zweitens möchte ich fragen, mit welcher Pflegeschule Sie zusammenarbeiten und wie die Wechsel zwischen Schule und Praxis organisiert sind."
      }
    ],
    pronunciationDrills: [
      {
        id: "pd-01",
        focus: "ch-Laut: ich [ç] vs. auch [x]",
        tip: "Nach i, e, ä, ö, ü und Konsonanten klingt „ch“ weich vorne im Mund (wie ein leichtes Zischen: ich, Schicht). Nach a, o, u klingt es hinten rau im Rachen (Nacht, Bauch).",
        words: ["Schicht", "Gespräch", "Nachtdienst", "Bauchschmerzen"],
        sentence: "Nach der Spätschicht überprüfe ich noch den Bauchverband und bereite die Nachtübergabe vor.",
        en: "After the late shift I check the abdominal dressing and prepare the night handover."
      },
      {
        id: "pd-02",
        focus: "Umlaut ü [yː/ʏ]",
        tip: "Sage ein langes „i“, halte die Zunge genau dort und runde gleichzeitig die Lippen fest nach vorne wie für ein „u“.",
        words: ["Übergabe", "Fürsorge", "Überprüfung", "rückenfreundlich"],
        sentence: "Bei der Übergabe achten wir gründlich auf rückenfreundliches Arbeiten und viel Fürsorge.",
        en: "During handover we pay thorough attention to back-friendly work and plenty of care."
      },
      {
        id: "pd-03",
        focus: "Umlaut ö [øː/œ]",
        tip: "Sage ein „e“ und runde gleichzeitig die Lippen zu einem engen Kreis wie bei „o“.",
        words: ["Störung", "hören", "Körperpflege", "Lösung"],
        sentence: "Ich höre aufmerksam zu und suche bei jeder Störung der Körperpflege ruhig nach einer Lösung.",
        en: "I listen attentively and calmly look for a solution whenever there is a disruption during personal care."
      },
      {
        id: "pd-04",
        focus: "Umlaut ä [ɛː/ɛ]",
        tip: "Kurzes „ä“ klingt wie „e“ (Stärke, Hände). Langes „ä“ öffnet den Kiefer etwas weiter (Gespräch, Tätigkeit).",
        words: ["Hände", "Gespräch", "Stärke", "Pflegekräfte"],
        sentence: "Saubere Hände und ein klares Gespräch sind echte Stärken erfahrener Pflegekräfte.",
        en: "Clean hands and a clear conversation are genuine strengths of experienced nurses."
      },
      {
        id: "pd-05",
        focus: "st- und sp- am Wortanfang",
        tip: "Am Anfang eines Wortes oder Wortstamms werden „st“ und „sp“ im Deutschen als „scht“ und „schp“ ausgesprochen.",
        words: ["Station", "Spätschicht", "Spritze", "Sturzprophylaxe"],
        sentence: "In der Spätschicht sprechen wir auf Station über die neue Sturzprophylaxe.",
        en: "On the late shift we talk on the ward about the new fall prophylaxis."
      },
      {
        id: "pd-06",
        focus: "Der Laut „sch“ vs. stimmhaftes „s“",
        tip: "Bei „s“ vor Vokal vibriert die Stimme (sicher, Station ist sch!). Bei „sch“ strömt Luft ohne Stimme über runde Lippen (Schmerzen, Schutz).",
        words: ["Schmerzen", "Schutzkleidung", "Sauerstoff", "Sicherheit"],
        sentence: "Mit Schutzkleidung sorgen wir sicher für die Patientin, die über starke Schmerzen klagt.",
        en: "With protective clothing we safely care for the patient who complains of severe pain."
      },
      {
        id: "pd-07",
        focus: "Deutsches „r“: Anlaut vs. Endung -er",
        tip: "Am Wortanfang leicht im Rachen (Ruhe, Pulsrate). Die Endung „-er“ wird fast wie ein entspanntes kurzes „a“ gesprochen (Pfleger, Fieber, Zimmer).",
        words: ["Ruhe", "Zimmer", "Fieber", "Praxisanleiter"],
        sentence: "Der Praxisanleiter geht in Ruhe ins Zimmer und misst noch einmal Fieber.",
        en: "The clinical instructor calmly enters the room and checks the temperature once more."
      },
      {
        id: "pd-08",
        focus: "h-Laut & stummes Dehnungs-h",
        tip: "Am Wortanfang hörbar ausatmen (Hygiene, Hilfe). In der Wortmitte nach Vokal (Ruhe, gehen, Wohnung) ist „h“ stumm und verlängert nur den Vokal.",
        words: ["Hygiene", "Hilfe", "Ruhe", "nehmen"],
        sentence: "Mit Ruhe und guter Hygiene nehmen wir uns Zeit und bieten schnelle Hilfe an.",
        en: "With calm and good hygiene we take our time and offer quick help."
      },
      {
        id: "pd-09",
        focus: "z [ts] vs. s [z]",
        tip: "„z“ und „tz“ werden immer scharf wie „t + s“ zusammen gesprochen (Zimmer, Arzt, Spritze). Nicht weich wie englisches „z“!",
        words: ["Zimmer", "Arzt", "Spritze", "Herzfrequenz"],
        sentence: "Im Zimmer überprüft der Arzt die Herzfrequenz und dokumentiert die Uhrzeit.",
        en: "In the room the doctor checks the heart rate and documents the time."
      },
      {
        id: "pd-10",
        focus: "Lange medizinische Komposita gliedern",
        tip: "Zerlege lange Wörter von hinten nach vorne und betone meist den ersten Wortteil: Hän-de-des-in-fek-ti-on, Blut-druck-mess-ge-rät.",
        words: ["Händedesinfektion", "Blutdruckmessgerät", "Praxisanleitung", "Pflegedokumentation"],
        sentence: "Nach der Händedesinfektion hole ich das Blutdruckmessgerät für die Pflegedokumentation.",
        en: "After hand disinfection I fetch the blood pressure monitor for the nursing documentation."
      },
      {
        id: "pd-11",
        focus: "Vokal-Länge: doppelte Konsonanten vs. ie/eh",
        tip: "Vor doppelten Konsonanten ist der Vokal kurz (Klinik, Mittel, Druck). Bei „ie“ ist das „i“ immer lang (Dienst, Fieber, liegen).",
        words: ["Dienst", "Fieber", "Mittel", "Klinik"],
        sentence: "Im Frühdienst in der Klinik kontrollieren wir Fieber und geben das verordnete Mittel.",
        en: "On the early shift at the clinic we monitor fever and give the prescribed medication."
      },
      {
        id: "pd-12",
        focus: "Satzmelodie bei Höflichkeit & Fragen",
        tip: "Bei Ja/Nein-Fragen steigt die Stimme am Ende deutlich hoch (Darf ich helfen ↗?). Bei höflichen Aussagen und W-Fragen sinkt sie ruhig ab (Vielen Dank ↘).",
        words: ["Darf ich?", "Könnten Sie?", "Vielen Dank", "Kein Problem"],
        sentence: "Darf ich kurz das Fenster kippen, oder ist Ihnen das zu kühl? Vielen Dank für Ihre Rückmeldung.",
        en: "May I tilt the window open briefly, or is that too chilly for you? Thank you very much for your feedback."
      }
    ],
    listening: [
      {
        id: "ls-01",
        title: "Vorstellungsgespräch: Einarbeitung & Erwartungen",
        cat: "Arbeitgebergespräch",
        level: "B2",
        durationLabel: "~1:25 Min.",
        context: "Ein Bewerber führt ein Vorstellungsgespräch mit der Pflegedienstleitung einer Rehabilitationsklinik über den Start der generalistischen Pflegeausbildung.",
        speakers: [
          { name: "Frau Weber", role: "PDL", pitch: 1.08, rate: 0.94, avatar: "FW" },
          { name: "Bewerber", role: "Auszubildender", pitch: 0.92, rate: 0.92, avatar: "BW" }
        ],
        lines: [
          { speakerIdx: 0, de: "Schön, dass Sie heute hier sind. In Ihrer Bewerbung schreiben Sie, dass Sie schon ein vierwöchiges Praktikum in einer Seniorenresidenz gemacht haben. Was hat Sie dort am meisten überrascht?", en: "Nice that you are here today. In your application you write that you already did a four-week internship at a senior residence. What surprised you most there?" },
          { speakerIdx: 1, de: "Am meisten hat mich überrascht, wie wichtig gute Kommunikation ist. Schon ein kurzes Gespräch am Morgen kann den Bewohnerinnen den ganzen Tag erleichtern und Ängste abbauen.", en: "What surprised me most was how important good communication is. Even a brief conversation in the morning can make the residents' entire day easier and reduce fears." },
          { speakerIdx: 0, de: "Das stimmt absolut. Und wie gehen Sie damit um, wenn Sie eine Pflegeaufgabe noch nicht sicher beherrschen?", en: "That is completely true. And how do you handle it when you do not yet master a nursing task safely?" },
          { speakerIdx: 1, de: "Dann frage ich lieber einmal zu viel als zu wenig. Ich lasse mir den Ablauf zuerst von der Praxisanleitung zeigen, mache mir Notizen und führe ihn erst unter Aufsicht durch.", en: "Then I prefer asking one time too many rather than too little. I first let the clinical instructor show me the workflow, take notes, and only carry it out under supervision." },
          { speakerIdx: 0, de: "Sehr vernünftig. Bei uns haben Sie in den ersten drei Monaten feste Einarbeitungstage. Außerdem wechseln Sie nach der Probezeit auch einmal auf die neurologische Station.", en: "Very sensible. With us you have fixed onboarding days during the first three months. In addition, after the probationary period you will also rotate once to the neurology ward." },
          { speakerIdx: 1, de: "Das klingt sehr gut! Ich freue mich besonders auf die Vielfalt und auf ein strukturiertes Feedback.", en: "That sounds very good! I look forward especially to the variety and to structured feedback." },
          { speakerIdx: 0, de: "Wunderbar. Unsere Personalabteilung meldet sich spätestens am Freitag telefonisch bei Ihnen.", en: "Wonderful. Our HR department will contact you by phone on Friday at the latest." }
        ],
        vocab: [
          { term: "die Seniorenresidenz", en: "senior residence / nursing home" },
          { term: "die Praxisanleitung", en: "clinical instructor / practical guidance" },
          { term: "die Probezeit", en: "probationary period" },
          { term: "unter Aufsicht", en: "under supervision" }
        ],
        questions: [
          {
            q: "Was hat den Bewerber im Praktikum am meisten überrascht?",
            options: ["Die hohen Gehälter", "Die große Bedeutung guter Kommunikation", "Die sehr kurzen Schichten", "Die moderne Software"],
            answer: 1,
            explain: "Der Bewerber betont, dass schon ein kurzes Gespräch am Morgen Ängste abbauen und den Tag erleichtern kann."
          },
          {
            q: "Wie verhält sich der Bewerber bei unsicheren Pflegeaufgaben?",
            options: ["Er probiert sie heimlich allein aus", "Er fragt nach, macht Notizen und übt unter Aufsicht", "Er überlässt sie immer dem Arzt", "Er wartet bis zur nächsten Woche"],
            answer: 1,
            explain: "Sicherheit steht vor Tempo: erst zeigen lassen, notieren, dann unter Aufsicht durchführen."
          },
          {
            q: "Was erfährt der Bewerber über den Zeitraum nach der Probezeit?",
            options: ["Er bekommt sofort Nachtdienst allein", "Er wechselt einmal auf die neurologische Station", "Er verlässt die Pflegeschule", "Er arbeitet nur noch im Büro"],
            answer: 1,
            explain: "Frau Weber erklärt, dass nach der Probezeit auch ein Einsatz auf der neurologischen Station geplant ist."
          }
        ]
      },
      {
        id: "ls-02",
        title: "Rückfrage zum Ausbildungsvertrag & Wohnheim",
        cat: "Arbeitgebergespräch",
        level: "B1",
        durationLabel: "~1:15 Min.",
        context: "Nach einer mündlichen Zusage telefoniert eine Bewerberin mit der Personalreferentin, um praktische Details zum Ausbildungsstart zu klären.",
        speakers: [
          { name: "Frau Kaya", role: "Personalreferentin", pitch: 1.1, rate: 0.94, avatar: "FK" },
          { name: "Nadia", role: "Bewerberin", pitch: 1.02, rate: 0.93, avatar: "NA" }
        ],
        lines: [
          { speakerIdx: 0, de: "Klinikum West, Personalabteilung, Kaya am Apparat. Guten Tag!", en: "West Clinic, HR department, Kaya speaking. Good afternoon!" },
          { speakerIdx: 1, de: "Guten Tag, Frau Kaya. Hier spricht Nadia. Ich habe gestern den Mustervertrag per E-Mail erhalten und habe zwei kurze Fragen.", en: "Good afternoon, Ms. Kaya. This is Nadia. Yesterday I received the sample contract by email and have two quick questions." },
          { speakerIdx: 0, de: "Sehr gerne, Nadia. Worum geht es genau?", en: "Very gladly, Nadia. What is it about exactly?" },
          { speakerIdx: 1, de: "Erstens: Wann beginnt genau der erste Theorieblock in der Pflegeschule? Zweitens wollte ich fragen, ob noch ein Zimmer im Personalwohnheim frei ist.", en: "First: when exactly does the first theory block at nursing school start? Second, I wanted to ask whether a room is still free in the staff dormitory." },
          { speakerIdx: 0, de: "Der Einführungsblock startet am ersten Oktober um acht Uhr dreißig direkt in der Schule. Zum Wohnheim: Im Haus B wird zum fünfzehnten September ein Einzelzimmer frei.", en: "The orientation block starts on October 1 at 8:30 a.m. directly at the school. Regarding the dormitory: a single room opens up in Building B on September 15." },
          { speakerIdx: 1, de: "Das passt perfekt! Was muss ich tun, um mich für dieses Zimmer zu bewerben?", en: "That fits perfectly! What do I need to do to apply for this room?" },
          { speakerIdx: 0, de: "Ich schicke Ihnen gleich das Wohnheim-Formular zu. Senden Sie es bitte zusammen mit der Kopie Ihres Ausweises bis Mittwoch zurück.", en: "I will send you the dormitory form right away. Please return it together with a copy of your ID by Wednesday." }
        ],
        vocab: [
          { term: "der Mustervertrag", en: "sample contract" },
          { term: "der Theorieblock", en: "classroom theory block" },
          { term: "das Personalwohnheim", en: "staff dormitory" },
          { term: "die Personalabteilung", en: "human resources department" }
        ],
        questions: [
          {
            q: "Wann startet der Einführungsblock in der Pflegeschule?",
            options: ["Am 15. September um 7:00 Uhr", "Am 1. Oktober um 8:30 Uhr", "Am Mittwoch um 10:00 Uhr", "Am 1. November um 9:00 Uhr"],
            answer: 1,
            explain: "Frau Kaya sagt ausdrücklich: am ersten Oktober um acht Uhr dreißig."
          },
          {
            q: "Welches Zimmer ist im Personalwohnheim frei?",
            options: ["Ein Doppelzimmer ab Oktober", "Ein Einzelzimmer in Haus B ab 15. September", "Ein Apartment in Haus A sofort", "Leider gar kein Zimmer"],
            answer: 1,
            explain: "In Haus B wird zum 15. September ein Einzelzimmer frei."
          },
          {
            q: "Was soll Nadia bis Mittwoch zurücksenden?",
            options: ["Nur ein Passfoto", "Das Wohnheim-Formular und eine Ausweiskopie", "Ihren alten Mietvertrag", "Den Krankenschein"],
            answer: 1,
            explain: "Sie soll das Formular zusammen mit einer Kopie ihres Ausweises schicken."
          }
        ]
      },
      {
        id: "ls-03",
        title: "Morgenpflege & Schmerzfrage im Zimmer",
        cat: "Patient-Pflegekraft",
        level: "B1",
        durationLabel: "~1:15 Min.",
        context: "Ein Auszubildender begrüßt einen Patienten nach einer Knieoperation am Morgen, misst die Schmerzen ab und unterstützt ihn bei der Mobilisation.",
        speakers: [
          { name: "Pfleger Karim", role: "Auszubildender", pitch: 0.91, rate: 0.93, avatar: "PK" },
          { name: "Herr Brandt", role: "Patient", pitch: 0.82, rate: 0.88, avatar: "HB" }
        ],
        lines: [
          { speakerIdx: 0, de: "Guten Morgen, Herr Brandt! Haben Sie heute Nacht einigermaßen gut schlafen können?", en: "Good morning, Mr. Brandt! Were you able to sleep reasonably well last night?" },
          { speakerIdx: 1, de: "Na ja, es ging so. Beim Umdrehen hat mein operiertes Knie ziemlich gezogen.", en: "Well, so-so. When turning over my operated knee pulled quite a bit." },
          { speakerIdx: 0, de: "Danke, dass Sie das direkt sagen. Wie stark sind die Schmerzen gerade auf einer Skala von null bis zehn, wobei null gar keine Schmerzen bedeutet?", en: "Thank you for saying that right away. How strong is the pain right now on a scale from zero to ten, where zero means no pain at all?" },
          { speakerIdx: 1, de: "Wenn ich ruhig liege, ist es etwa eine Drei. Beim Bewegen bestimmt eine Sechs.", en: "When I lie still, it is about a three. When moving, definitely a six." },
          { speakerIdx: 0, de: "Gut, das notiere ich sofort und sage meiner examinierten Kollegin Bescheid, damit sie prüft, ob Sie vor der Physiotherapie ein Schmerzmittel bekommen.", en: "Good, I will note that right away and let my registered nurse colleague know so she can check whether you should get pain medication before physiotherapy." },
          { speakerIdx: 1, de: "Das wäre sehr hilfreich. Darf ich trotzdem gleich schon kurz an die Bettkante?", en: "That would be very helpful. May I still sit briefly on the edge of the bed right now?" },
          { speakerIdx: 0, de: "Lassen Sie uns erst noch fünf Minuten auf die Kollegin warten und dann langsam gemeinsam aufstehen, damit Ihnen nicht schwindelig wird. Ich reiche Ihnen schon mal ein Glas Wasser.", en: "Let's wait five minutes for my colleague first and then stand up slowly together so you don't feel dizzy. Meanwhile I'll hand you a glass of water." }
        ],
        vocab: [
          { term: "die Schmerzskala (NRS)", en: "numeric pain scale (0–10)" },
          { term: "die Physiotherapie", en: "physiotherapy" },
          { term: "die Bettkante", en: "edge of the bed" },
          { term: "schwindelig sein", en: "to feel dizzy" }
        ],
        questions: [
          {
            q: "Wie stark sind Herr Brandts Schmerzen beim Bewegen?",
            options: ["Null", "Drei", "Sechs", "Zehn"],
            answer: 2,
            explain: "In Ruhe gibt er etwa eine Drei an, beim Bewegen eine Sechs."
          },
          {
            q: "Was macht Karim wegen der Schmerzen als Nächstes?",
            options: ["Er gibt sofort allein eine Tablette", "Er notiert den Wert und informiert die examinierte Kollegin", "Er sagt, Schmerzen seien normal", "Er ruft die Familie an"],
            answer: 1,
            explain: "Karim ist Auszubildender und leitet die Schmerzangabe sofort an die zuständige Fachkraft weiter."
          },
          {
            q: "Warum wartet Karim mit der Mobilisation an die Bettkante?",
            options: ["Weil die Reinigung gleich kommt", "Um erst auf die Kollegin zu warten und Schwindel/Risiko zu vermeiden", "Weil der Patient schlafen muss", "Weil das Wasser noch warm ist"],
            answer: 1,
            explain: "Erst wird die Kollegin abgewartet, danach stehen sie langsam gemeinsam auf."
          }
        ]
      },
      {
        id: "ls-04",
        title: "Blutzuckermessung & Ernährungsgespräch",
        cat: "Patient-Pflegekraft",
        level: "B2",
        durationLabel: "~1:25 Min.",
        context: "Eine Pflegefachkraft misst vor dem Mittagessen den Blutzucker bei einer Bewohnerin mit Diabetes mellitus Typ 2 und bespricht die Ernährung.",
        speakers: [
          { name: "Schwester Lena", role: "Pflegefachkraft", pitch: 1.07, rate: 0.94, avatar: "SL" },
          { name: "Frau Demir", role: "Patientin", pitch: 0.98, rate: 0.91, avatar: "FD" }
        ],
        lines: [
          { speakerIdx: 0, de: "Hallo Frau Demir, es ist gleich zwölf Uhr. Ich würde gerne vor dem Mittagessen kurz Ihren Blutzucker messen. Ist Ihnen die linke oder rechte Hand lieber?", en: "Hello Ms. Demir, it is almost twelve o'clock. I would like to briefly measure your blood sugar before lunch. Do you prefer your left or right hand?" },
          { speakerIdx: 1, de: "Nehmen Sie bitte den Ringfinger links, aber nicht genau in der Mitte, das tut immer so weh.", en: "Please use the left ring finger, but not right in the middle, that always hurts so much." },
          { speakerIdx: 0, de: "Genau richtig gedacht – ich nehme seitlich die Fingerkuppe, dort sind weniger Nervenenden. Ein kleiner Pieks… fertig! Der Wert liegt bei 186 Milligramm pro Deziliter.", en: "Good thinking — I'll prick the side of the fingertip where there are fewer nerve endings. A small prick… done! The value is 186 milligrams per deciliter." },
          { speakerIdx: 1, de: "Oh, das ist etwas höher als gestern, oder? Vielleicht weil mir mein Enkel heute Morgen zwei Stücke Apfelkuchen mitgebracht hat.", en: "Oh, that is a bit higher than yesterday, isn't it? Maybe because my grandson brought me two pieces of apple cake this morning." },
          { speakerIdx: 0, de: "Das erklärt es sehr gut! Ein Stück Kuchen ist zwischendurch natürlich nicht verboten, wenn es eingeplant wird. Ich trage den Wert in den Plan ein und schaue, was wir wegen der Insulindosis beachten müssen.", en: "That explains it very well! One piece of cake now and then is of course not forbidden when planned for. I will record the value in the chart and check what we need to observe regarding the insulin dose." },
          { speakerIdx: 1, de: "Danke, dass Sie nicht schimpfen. Ich trinke jetzt erst mal ein großes Glas Wasser zum Essen.", en: "Thank you for not scolding me. I'll drink a big glass of water with my meal now." },
          { speakerIdx: 0, de: "Sehr gute Idee! Und melden Sie sich bitte sofort, falls Sie später Zittern, Schwitzen oder Herzklopfen bemerken.", en: "Very good idea! And please let us know right away if you notice trembling, sweating, or palpitations later." }
        ],
        vocab: [
          { term: "die Fingerkuppe", en: "fingertip" },
          { term: "die Insulindosis", en: "insulin dose" },
          { term: "die Unterzuckerung", en: "hypoglycemia (low blood sugar)" },
          { term: "das Zittern", en: "trembling / shaking" }
        ],
        questions: [
          {
            q: "Wo sticht die Pflegekraft bei der Blutzuckermessung ein?",
            options: ["In die Mitte der Fingerkuppe", "Seitlich an der Fingerkuppe des linken Ringfingers", "In den Handrücken", "In den Daumen rechts"],
            answer: 1,
            explain: "Seitlich an der Fingerkuppe liegen weniger Nervenenden, deshalb ist der Pieks weniger schmerzhaft."
          },
          {
            q: "Welcher Wert wurde gemessen?",
            options: ["86 mg/dl", "126 mg/dl", "186 mg/dl", "286 mg/dl"],
            answer: 2,
            explain: "Der gemessene Wert liegt bei 186 Milligramm pro Deziliter."
          },
          {
            q: "Auf welche Warnzeichen soll Frau Demir später achten?",
            options: ["Husten und Schnupfen", "Zittern, Schwitzen oder Herzklopfen", "Rückenschmerzen", "Trockene Augen"],
            answer: 1,
            explain: "Diese Symptome können auf eine Unterzuckerung hinweisen und sollen sofort gemeldet werden."
          }
        ]
      },
      {
        id: "ls-05",
        title: "Arztvisite auf der Inneren Station",
        cat: "Krankenhaus",
        level: "B2+",
        durationLabel: "~1:30 Min.",
        context: "Während der Morgenvisite besprechen Oberarzt und Pflegefachkraft kurz den Zustand eines Patienten mit Verdacht auf Lungenentzündung.",
        speakers: [
          { name: "Dr. Hoffmann", role: "Oberarzt", pitch: 0.85, rate: 0.95, avatar: "DH" },
          { name: "Pflegerin Maria", role: "Pflegefachkraft", pitch: 1.09, rate: 0.95, avatar: "PM" }
        ],
        lines: [
          { speakerIdx: 0, de: "Gehen wir kurz zu Zimmer 214, Herr Novak. Wie lief seine Nacht?", en: "Let's briefly check room 214, Mr. Novak. How was his night?" },
          { speakerIdx: 1, de: "Die Nacht war unruhig. Er hatte zweimal starken Husten mit gelblichem Auswurf. Die Temperatur lag um vier Uhr bei 38,6 Grad, aktuell bei 37,9.", en: "The night was restless. He had strong coughing twice with yellowish sputum. At 4 a.m. his temperature was 38.6 degrees, currently 37.9." },
          { speakerIdx: 0, de: "Und wie waren Atemfrequenz und Sauerstoffsättigung?", en: "And what were his respiratory rate and oxygen saturation?" },
          { speakerIdx: 1, de: "Die Atemfrequenz lag bei 22 pro Minute, die Sättigung bei 92 Prozent unter Raumluft. Nach zwei Litern Sauerstoff über Nasenbrille stieg sie auf 96 Prozent.", en: "Respiratory rate was 22 per minute, saturation 92 percent on room air. After two liters of oxygen via nasal cannula it rose to 96 percent." },
          { speakerIdx: 0, de: "Gut reagiert. Wir setzen das Antibiotikum intravenös fort und machen heute eine Röntgenkontrolle der Lunge. Bitte zusätzlich auf ausreichende Flüssigkeitszufuhr achten.", en: "Good response. We will continue the antibiotic intravenously and do a follow-up chest X-ray today. Please also pay attention to sufficient fluid intake." },
          { speakerIdx: 1, de: "Verstanden: Antibiotikum i.v. fortsetzen, Röntgen-Thorax heute anmelden, Sauerstoff bei Bedarf bis Ziel-SpO2 95 bis 96 Prozent und Einfuhrmenge bilanzieren.", en: "Understood: continue IV antibiotic, schedule chest X-ray today, oxygen as needed to target SpO2 95 to 96 percent, and track fluid intake." },
          { speakerIdx: 0, de: "Perfekt zusammengefasst. Wenn die Temperatur wieder über 38,5 steigt, informieren Sie mich bitte direkt.", en: "Perfectly summarized. If the temperature rises above 38.5 again, please inform me directly." }
        ],
        vocab: [
          { term: "der Auswurf", en: "sputum / phlegm" },
          { term: "die Atemfrequenz", en: "respiratory rate" },
          { term: "die Nasenbrille", en: "nasal cannula" },
          { term: "die Röntgenkontrolle", en: "follow-up X-ray" }
        ],
        questions: [
          {
            q: "Wie hat sich die Sauerstoffsättigung nach 2 Litern Sauerstoff verändert?",
            options: ["Sie fiel von 96 % auf 92 %", "Sie stieg von 92 % auf 96 %", "Sie blieb bei 90 %", "Sie wurde nicht gemessen"],
            answer: 1,
            explain: "Unter Raumluft lag sie bei 92 %, mit 2 Litern Sauerstoff stieg sie auf 96 %."
          },
          {
            q: "Welche Diagnostik ordnet Dr. Hoffmann für heute an?",
            options: ["Ein MRT vom Knie", "Eine Röntgenkontrolle der Lunge", "Einen Hörtest", "Eine Magenspiegelung"],
            answer: 1,
            explain: "Er ordnet eine Röntgenkontrolle (Röntgen-Thorax) für heute an."
          },
          {
            q: "Ab welcher Temperatur soll Maria den Oberarzt direkt informieren?",
            options: ["Ab 37,5 Grad", "Ab 38,0 Grad", "Über 38,5 Grad", "Erst ab 40,0 Grad"],
            answer: 2,
            explain: "Dr. Hoffmann bittet um direkte Information, falls die Temperatur wieder über 38,5 Grad steigt."
          }
        ]
      },
      {
        id: "ls-06",
        title: "Entlassungsgespräch mit Angehörigen",
        cat: "Krankenhaus",
        level: "B2",
        durationLabel: "~1:20 Min.",
        context: "Eine Pflegefachkraft bereitet die Tochter eines Patienten auf die morgige Entlassung nach Hause vor.",
        speakers: [
          { name: "Pfleger Thomas", role: "Pflegefachkraft", pitch: 0.9, rate: 0.93, avatar: "PT" },
          { name: "Frau Krüger", role: "Tochter", pitch: 1.08, rate: 0.95, avatar: "FK" }
        ],
        lines: [
          { speakerIdx: 0, de: "Guten Tag, Frau Krüger. Ihr Vater kann voraussichtlich morgen Vormittag gegen zehn Uhr entlassen werden. Ist der Transport nach Hause schon geklärt?", en: "Good afternoon, Ms. Krüger. Your father can probably be discharged tomorrow morning around 10 a.m. Has transport home been arranged already?" },
          { speakerIdx: 1, de: "Ja, mein Mann und ich holen ihn ab. Aber ich mache mir Sorgen wegen der neuen Tabletten und dem ambulanten Pflegedienst.", en: "Yes, my husband and I will pick him up. But I am worried about the new tablets and the outpatient nursing service." },
          { speakerIdx: 0, de: "Das verstehe ich gut. Sie bekommen morgen einen aktuellen Medikationsplan und einen Arztbrief für die Hausärztin mit. Die Medikamente für das Wochenende geben wir Ihnen in einer kleinen Mappe mit.", en: "I understand that well. Tomorrow you will receive an updated medication plan and a discharge letter for the family doctor. We will provide the medications for the weekend in a small folder." },
          { speakerIdx: 1, de: "Und ab wann kommt der ambulante Pflegedienst?", en: "And starting when will the outpatient nursing service come?" },
          { speakerIdx: 0, de: "Unser Sozialdienst hat das bereits abgestimmt: Der Pflegedienst kommt ab Montagmorgen zum Kompressionsstrümpfe-Anziehen und zur Wundkontrolle.", en: "Our social service has already coordinated that: the nursing service will come starting Monday morning to put on compression stockings and check the wound." },
          { speakerIdx: 1, de: "Das beruhigt mich sehr. Darf ich die Wunde am Sonntag selbst öffnen, falls das Pflaster locker ist?", en: "That reassures me a lot. May I open the wound myself on Sunday if the dressing is loose?" },
          { speakerIdx: 0, de: "Bitte nicht unnötig öffnen. Wenn es nur leicht am Rand klebt, befestigen Sie es außen vorsichtig. Falls es blutet, stark schmerzt oder Fieber auftritt, wenden Sie sich direkt an den ärztlichen Bereitschaftsdienst.", en: "Please do not open it unnecessarily. If it is only slightly loose at the edge, secure it gently on the outside. If it bleeds, hurts severely, or fever occurs, contact the on-call medical service directly." }
        ],
        vocab: [
          { term: "der Medikationsplan", en: "medication schedule / plan" },
          { term: "der Sozialdienst", en: "hospital social service" },
          { term: "die Kompressionsstrümpfe", en: "compression stockings" },
          { term: "der ärztliche Bereitschaftsdienst", en: "on-call medical service (116117)" }
        ],
        questions: [
          {
            q: "Was erhält Frau Krüger morgen bei der Entlassung?",
            options: ["Nur eine Visitenkarte", "Medikationsplan, Arztbrief und Wochenend-Medikamente", "Einen Rollator zum Kaufen", "Einen neuen Arbeitsvertrag"],
            answer: 1,
            explain: "Sie bekommt den aktuellen Medikationsplan, den Arztbrief und die Medikamente für das Wochenende."
          },
          {
            q: "Wofür kommt der ambulante Pflegedienst ab Montag?",
            options: ["Zum Einkaufen und Kochen", "Für Kompressionsstrümpfe und Wundkontrolle", "Für die Steuererklärung", "Zum Krankentransport"],
            answer: 1,
            explain: "Der Pflegedienst übernimmt das Anziehen der Kompressionsstrümpfe und die Wundkontrolle."
          },
          {
            q: "Was soll Frau Krüger bei Blutung, starken Schmerzen oder Fieber tun?",
            options: ["Bis nächste Woche warten", "Die Wunde selbst mit Creme behandeln", "Den ärztlichen Bereitschaftsdienst kontaktieren", "Dem Vater extra Schmerztabletten geben"],
            answer: 2,
            explain: "Bei Warnzeichen soll sie sich direkt an den ärztlichen Bereitschaftsdienst wenden."
          }
        ]
      },
      {
        id: "ls-07",
        title: "Nachmittag im Wohnbereich: Aktivierung & Trinken",
        cat: "Pflegeheim",
        level: "B1",
        durationLabel: "~1:10 Min.",
        context: "Eine Betreuungskraft und eine Bewohnerin unterhalten sich im Gemeinschaftsraum eines Pflegeheims über Trinken und die geplante Gruppenrunde.",
        speakers: [
          { name: "Hannah", role: "Auszubildende", pitch: 1.09, rate: 0.92, avatar: "HA" },
          { name: "Frau Berger", role: "Bewohnerin", pitch: 0.97, rate: 0.87, avatar: "FB" }
        ],
        lines: [
          { speakerIdx: 0, de: "Schönen Nachmittag, Frau Berger! Draußen scheint heute wunderbar die Sonne. Haben Sie Lust, gleich mit in die Sitzecke am Garten zu kommen?", en: "Good afternoon, Ms. Berger! The sun is shining wonderfully outside today. Do you feel like coming over to the seating corner by the garden in a moment?" },
          { speakerIdx: 1, de: "Ach, gerne, aber mir ist ein bisschen flau. Ich habe heute wohl wieder zu wenig getrunken.", en: "Oh, gladly, but I feel a little faint. I probably drank too little again today." },
          { speakerIdx: 0, de: "Gut, dass Sie das merken! Heute Morgen standen erst zwei Tassen Kaffee auf Ihrer Liste. Möchten Sie lieber Apfelschorle oder kühles Wasser mit Zitrone?", en: "Good that you notice that! This morning there were only two cups of coffee on your list. Would you prefer apple spritzer or cool water with lemon?" },
          { speakerIdx: 1, de: "Apfelschorle trinke ich viel lieber, das schmeckt frisch.", en: "I much prefer apple spritzer, that tastes fresh." },
          { speakerIdx: 0, de: "Perfekt, ich bringe Ihnen ein großes Glas und trage die 250 Milliliter gleich ein. Um fünfzehn Uhr starten wir dann mit dem Gedächtnistraining und einem kleinen Quiz über alte Schlager.", en: "Perfect, I'll bring you a large glass and enter the 250 milliliters right away. At 3 p.m. we'll start memory training and a little quiz about classic songs." },
          { speakerIdx: 1, de: "Oh ja, bei alten Liedern kenne ich fast alle Texte! Da mache ich gerne mit.", en: "Oh yes, I know almost all the lyrics to old songs! I'd love to join that." }
        ],
        vocab: [
          { term: "flau sein", en: "to feel lightheaded / faint" },
          { term: "die Apfelschorle", en: "sparkling apple juice spritzer" },
          { term: "das Gedächtnistraining", en: "memory training" },
          { term: "die Trinkmenge", en: "fluid intake amount" }
        ],
        questions: [
          {
            q: "Was hatte Frau Berger bis zum Nachmittag erst getrunken?",
            options: ["Einen Liter Tee", "Zwei Tassen Kaffee", "Drei Gläser Saft", "Gar nichts"],
            answer: 1,
            explain: "Laut Liste standen morgens erst zwei Tassen Kaffee auf ihrem Trinkplan."
          },
          {
            q: "Welches Getränk wählt Frau Berger?",
            options: ["Schwarzen Tee", "Wasser mit Zitrone", "Apfelschorle", "Heiße Milch"],
            answer: 2,
            explain: "Sie bevorzugt Apfelschorle, weil sie frisch schmeckt."
          },
          {
            q: "Welche Aktivierung findet um 15 Uhr statt?",
            options: ["Backgruppe", "Gedächtnistraining und Quiz über alte Schlager", "Krankengymnastik im Bett", "Kinoabend"],
            answer: 1,
            explain: "Um 15 Uhr startet das Gedächtnistraining mit einem Quiz über alte Schlager."
          }
        ]
      },
      {
        id: "ls-08",
        title: "Sturzprävention & Hilfsmittel im Pflegeheim",
        cat: "Pflegeheim",
        level: "B2",
        durationLabel: "~1:20 Min.",
        context: "Die Praxisanleiterin bespricht mit einem Auszubildenden Maßnahmen nach einem Beinahe-Sturz im Flur.",
        speakers: [
          { name: "Frau Lindner", role: "Praxisanleiterin", pitch: 1.05, rate: 0.94, avatar: "FL" },
          { name: "Jonas", role: "Auszubildender", pitch: 0.91, rate: 0.93, avatar: "JO" }
        ],
        lines: [
          { speakerIdx: 0, de: "Jonas, du hast vorhin gemeldet, dass Herr König fast im Flur ausgerutscht wäre. Was ist genau passiert?", en: "Jonas, you reported earlier that Mr. König almost slipped in the hallway. What happened exactly?" },
          { speakerIdx: 1, de: "Er wollte schnell zur Toilette, hatte aber nur dünne Socken ohne Stopper an und seinen Rollator im Zimmer gelassen. Ich habe ihn rechtzeitig am Arm gestützt.", en: "He wanted to go to the toilet quickly, but was only wearing thin socks without grip and had left his walker in the room. I caught his arm in time." },
          { speakerIdx: 0, de: "Super reagiert, dass du in der Nähe warst! Welche drei Dinge prüfen wir nach so einem Beinahe-Sturz sofort?", en: "Great reaction being nearby! What three things do we check immediately after such a near-fall?" },
          { speakerIdx: 1, de: "Erstens, ob er unverletzt ist und keine Schmerzen hat. Zweitens, ob die Umgebung sicher ist, also Rutschfestigkeit, Beleuchtung und feste Schuhe. Drittens dokumentieren wir das Ereignis sachlich in der Akte.", en: "First, whether he is uninjured and has no pain. Second, whether the environment is safe — non-slip footwear, lighting, and sturdy shoes. Third, we document the event objectively in the chart." },
          { speakerIdx: 0, de: "Genau. Bitte schau auch noch in die Pflegeplanung: Steht der Rollator griffbereit neben dem Bett, und braucht er vielleicht einen kurzen Hinweis beim nächtlichen Toilettengang?", en: "Exactly. Please also check the care plan: is the walker placed within reach beside the bed, and does he perhaps need a brief reminder for nighttime toilet trips?" },
          { speakerIdx: 1, de: "Ich überprüfe das gleich, spreche mit der Fachkraft über eine Anpassung der Sturzprophylaxe und bitte seine Tochter, geschlossene Hausschuhe mitbringen zu lassen.", en: "I will check that right away, talk to the nurse about updating the fall prevention plan, and ask his daughter to bring closed slippers." }
        ],
        vocab: [
          { term: "der Beinahe-Sturz", en: "near-fall" },
          { term: "der Rollator", en: "wheeled walker" },
          { term: "die Stoppersocken", en: "non-slip socks" },
          { term: "die Sturzprophylaxe", en: "fall prevention" }
        ],
        questions: [
          {
            q: "Was war die direkte Ursache des Beinahe-Sturzes?",
            options: ["Ein kaputtes Bettgitter", "Dünne Socken ohne Stopper und fehlender Rollator", "Zu hohe Medikamentendosis", "Dunkler Garten"],
            answer: 1,
            explain: "Herr König lief in dünnen Socken ohne Stopper und ließ den Rollator im Zimmer."
          },
          {
            q: "Wie soll der Vorfall dokumentiert werden?",
            options: ["Gar nicht, weil nichts passiert ist", "Nur mündlich beim Kaffee", "Sachlich in der Akte", "In einer WhatsApp-Gruppe"],
            answer: 2,
            explain: "Auch ein Beinahe-Sturz wird sachlich in der Pflegedokumentation festgehalten."
          },
          {
            q: "Welche Maßnahme schlägt Jonas zusätzlich für die Familie vor?",
            options: ["Geschlossene Hausschuhe mitbringen lassen", "Das Zimmer abschließen", "Herrn König immer im Bett lassen", "Den Rollator verkaufen"],
            answer: 0,
            explain: "Geschlossene, feste Hausschuhe verbessern die Sicherheit beim Gehen deutlich."
          }
        ]
      },
      {
        id: "ls-09",
        title: "Schichtübergabe Früh- zu Spätdienst",
        cat: "Team & Übergabe",
        level: "B2+",
        durationLabel: "~1:30 Min.",
        context: "Im Dienstzimmer übergibt die Frühdienstleitung drei kurze Schwerpunkte an den beginnenden Spätdienst.",
        speakers: [
          { name: "Katrin", role: "Frühdienst", pitch: 1.07, rate: 0.96, avatar: "KA" },
          { name: "Samir", role: "Spätdienst", pitch: 0.9, rate: 0.94, avatar: "SA" }
        ],
        lines: [
          { speakerIdx: 0, de: "Hallo zusammen, kurze Übergabe für die Gruppe B. In Zimmer 108 ist Frau Sommer seit heute Morgen deutlich stabiler, Blutdruck 124 zu 76, Temperatur 36,9.", en: "Hello everyone, brief handover for Group B. In room 108 Ms. Sommer has been noticeably more stable since this morning, blood pressure 124 over 76, temperature 36.9." },
          { speakerIdx: 1, de: "Super. Läuft bei ihr noch die Bilanzierung?", en: "Great. Is fluid balance still running for her?" },
          { speakerIdx: 0, de: "Ja, Einfuhr aktuell 900 Milliliter, Ausfuhr 750. Bitte bis 20 Uhr weiterführen. In Zimmer 110 hat Herr Lange um 11 Uhr eine neue Kurzinfusion bekommen und klagt seitdem nicht mehr über Übelkeit.", en: "Yes, intake currently 900 milliliters, output 750. Please continue until 8 p.m. In room 110 Mr. Lange received a new short infusion at 11 a.m. and has not complained of nausea since." },
          { speakerIdx: 1, de: "Gut, ich kontrolliere um 16 Uhr noch einmal den Venenzugang. Was steht bei Neuaufnahmen an?", en: "Good, I'll check the IV access again at 4 p.m. What is coming up regarding new admissions?" },
          { speakerIdx: 0, de: "Um 15:30 Uhr kommt eine Neuaufnahme aus der Notaufnahme für Zimmer 112. Das Bett ist vorbereitet, Allergien sind noch nicht bekannt – bitte direkt bei Ankunft erfragen.", en: "At 3:30 p.m. a new admission is arriving from the emergency department for room 112. The bed is prepared, allergies are not yet known — please ask directly upon arrival." },
          { speakerIdx: 1, de: "Alles notiert: Frau Sommer bilanzieren bis 20 Uhr, bei Herrn Lange den Zugang kontrollieren und um 15:30 Uhr Allergieanamnese in Zimmer 112. Danke dir, schönen Feierabend!", en: "All noted: balance Ms. Sommer until 8 p.m., check access for Mr. Lange, and allergy history at 3:30 p.m. in room 112. Thanks, have a nice evening off!" }
        ],
        vocab: [
          { term: "die Bilanzierung", en: "fluid balance monitoring" },
          { term: "der Venenzugang", en: "IV / venous access" },
          { term: "die Neuaufnahme", en: "new admission" },
          { term: "die Allergieanamnese", en: "allergy history taking" }
        ],
        questions: [
          {
            q: "Wie ist der aktuelle Stand bei Frau Sommer (Zimmer 108)?",
            options: ["Instabil mit hohem Fieber", "Deutlich stabiler, RR 124/76, 36,9 °C", "Bereits entlassen", "Auf Intensivstation"],
            answer: 1,
            explain: "Frau Sommer ist stabil; die Bilanzierung soll bis 20 Uhr weitergeführt werden."
          },
          {
            q: "Was kontrolliert Samir um 16 Uhr bei Herrn Lange?",
            options: ["Den Venenzugang", "Die Augenfarbe", "Das Gewicht", "Die Telefonnummer"],
            answer: 0,
            explain: "Nach der Kurzinfusion will Samir um 16 Uhr den Venenzugang kontrollieren."
          },
          {
            q: "Worauf muss bei der Neuaufnahme in Zimmer 112 besonders geachtet werden?",
            options: ["Sie bringt ihren Hund mit", "Allergien sind noch unbekannt und müssen erfragt werden", "Das Bett fehlt noch", "Sie geht sofort nach Hause"],
            answer: 1,
            explain: "Bei Ankunft um 15:30 Uhr sollen direkt mögliche Allergien erfragt werden."
          }
        ]
      },
      {
        id: "ls-10",
        title: "Pausenabsprache & Aufgabenverteilung im Team",
        cat: "Team & Übergabe",
        level: "B1",
        durationLabel: "~1:10 Min.",
        context: "Im geschäftigen Frühdienst stimmen eine Pflegefachkraft und zwei Auszubildende fair ab, wer welche Aufgaben und wann seine Pause übernimmt.",
        speakers: [
          { name: "Stefan", role: "Pflegefachkraft", pitch: 0.89, rate: 0.94, avatar: "ST" },
          { name: "Amira", role: "Auszubildende", pitch: 1.1, rate: 0.94, avatar: "AM" }
        ],
        lines: [
          { speakerIdx: 0, de: "Amira, hast du kurz Zeit? Die Visite war heute länger, deshalb müssen wir die Pausen und die Vitalzeichen gut abstimmen.", en: "Amira, do you have a quick moment? Rounds took longer today, so we need to coordinate breaks and vital signs well." },
          { speakerIdx: 1, de: "Klar, Stefan! Ich bin gerade mit dem Bettenmachen in Zimmer 204 fertig. Was ist jetzt am dringendsten?", en: "Sure, Stefan! I am just finishing making the beds in room 204. What is most urgent right now?" },
          { speakerIdx: 0, de: "Könntest du bei Zimmer 201 bis 204 noch Blutdruck und Temperatur messen und die Werte sofort eintragen? Ich kümmere mich parallel um die Medikamentenrunde.", en: "Could you measure blood pressure and temperature in rooms 201 to 204 and enter the values right away? I'll handle the medication round in parallel." },
          { speakerIdx: 1, de: "Mach ich gerne. Und wenn ich einen auffälligen Wert sehe, sage ich dir sofort persönlich Bescheid.", en: "Gladly. And if I see an abnormal value, I will tell you personally right away." },
          { speakerIdx: 0, de: "Sehr gut! Dann kannst du um elf Uhr dreißig deine halbe Stunde Pause machen. Ich übernehme in der Zeit die Klingeln für deinen Bereich.", en: "Very good! Then you can take your half-hour break at 11:30. I will cover the call bells for your section during that time." },
          { speakerIdx: 1, de: "Super, danke für die faire Planung! Ich lege dir mein Telefon vor der Pause kurz auf den Tisch im Dienstzimmer.", en: "Great, thank you for the fair planning! I'll briefly put my phone on the desk in the nurses' station before my break." }
        ],
        vocab: [
          { term: "abstimmen", en: "to coordinate / align" },
          { term: "die Medikamentenrunde", en: "medication round" },
          { term: "ein auffälliger Wert", en: "an abnormal reading" },
          { term: "die Klingeln übernehmen", en: "to cover the call bells" }
        ],
        questions: [
          {
            q: "Welche Aufgabe übernimmt Amira als Nächstes?",
            options: ["Die Medikamentenrunde allein", "Blutdruck und Temperatur in Zimmer 201–204 messen", "Das Entlassungsgespräch führen", "Die Küche putzen"],
            answer: 1,
            explain: "Amira misst Blutdruck und Temperatur in den Zimmern 201 bis 204 und dokumentiert die Werte."
          },
          {
            q: "Wann macht Amira Pause?",
            options: ["Um 9:30 Uhr", "Um 10:00 Uhr", "Um 11:30 Uhr", "Gar nicht"],
            answer: 2,
            explain: "Stefan plant Amiras halbe Stunde Pause um 11:30 Uhr ein."
          },
          {
            q: "Wer reagiert während Amiras Pause auf die Klingeln in ihrem Bereich?",
            options: ["Niemand", "Die Angehörigen", "Stefan", "Die Pflegeschule"],
            answer: 2,
            explain: "Stefan übernimmt in dieser Zeit die Klingeln für Amiras Bereich."
          }
        ]
      }
    ],
    reading: [
      {
        id: "rd-01",
        title: "Generalistische Pflegeausbildung: Lernen in drei Versorgungsbereichen",
        cat: "Artikel",
        level: "B2",
        readMin: 4,
        sourceNote: "Übungstext / Fachartikel (vereinfachtes Lernmaterial)",
        paragraphs: [
          "Seit dem Jahr 2020 gibt es in Deutschland die generalistische Ausbildung zur Pflegefachfrau und zum Pflegefachmann. Früher waren Altenpflege, Gesundheits- und Krankenpflege sowie Kinderkrankenpflege drei getrennte Berufe. Heute werden sie in einer gemeinsamen, dreijährigen Ausbildung zusammengeführt, die europaweit anerkannt ist.",
          "Die Ausbildung wechselt regelmäßig zwischen Theorie in der Pflegeschule und Praxis in verschiedenen Einrichtungen. Insgesamt umfasst sie mindestens 2.100 Stunden theoretischen und praktischen Unterricht sowie mindestens 2.500 Stunden praktische Ausbildung. Der Pflichteinsatz führt die Auszubildenden ins Krankenhaus, in ein Pflegeheim und in einen ambulanten Pflegedienst.",
          "Ein zentrales Qualitätsmerkmal ist die gesetzlich vorgeschriebene Praxisanleitung. Mindestens zehn Prozent der praktischen Ausbildungszeit müssen geplante, strukturierte Anleitung durch qualifizierte Praxisanleiterinnen und Praxisanleiter umfassen. Dabei üben Auszubildende Pflegetechniken, Dokumentation und Gespräche in einem geschützten Rahmen.",
          "Für Bewerberinnen und Bewerber aus dem Ausland eröffnet die Generalistik viele Perspektiven: Wer alle Bereiche kennenlernt, versteht nicht nur die akute Behandlung im Krankenhaus, sondern auch die langfristige Begleitung zu Hause oder im Seniorenheim. Nach dem Abschluss stehen zahlreiche Weiterbildungen offen, etwa in der Intensivpflege, Wundversorgung oder Praxisanleitung."
        ],
        glossary: [
          { term: "die Generalistik", en: "generalist nursing education model" },
          { term: "der Pflichteinsatz", en: "mandatory clinical placement" },
          { term: "die Praxisanleitung", en: "structured clinical instruction" },
          { term: "die Wundversorgung", en: "wound care" },
          { term: "europaweit anerkannt", en: "recognized across Europe" }
        ],
        questions: [
          {
            q: "Wie viele Praxisstunden umfasst die generalistische Pflegeausbildung mindestens?",
            options: ["1.200 Stunden", "2.100 Stunden", "2.500 Stunden", "4.000 Stunden"],
            answer: 2,
            explain: "Im Text steht: mindestens 2.100 Unterrichtsstunden und mindestens 2.500 Stunden praktische Ausbildung."
          },
          {
            q: "Wie hoch muss der Anteil der geplanten Praxisanleitung mindestens sein?",
            options: ["Fünf Prozent", "Zehn Prozent", "Zwanzig Prozent", "Fünfzig Prozent"],
            answer: 1,
            explain: "Mindestens zehn Prozent der praktischen Ausbildungszeit müssen geplante Praxisanleitung sein."
          },
          {
            q: "Welcher Vorteil der Generalistik wird im letzten Absatz genannt?",
            options: ["Es gibt keine Prüfungen mehr", "Man arbeitet nur am Wochenende", "Der Abschluss eröffnet Perspektiven und Weiterbildungen", "Man benötigt keine Deutschkenntnisse"],
            answer: 2,
            explain: "Die Generalistik vermittelt Einblicke in alle Bereiche und öffnet zahlreiche Weiterbildungen."
          }
        ],
        takeaways: [
          "Mindestens 2.100 Theorie- und 2.500 Praxisstunden in drei Jahren.",
          "Pflichteinsätze umfassen Krankenhaus, Pflegeheim und ambulante Pflege.",
          "Mindestens 10 % der Praxiszeit sind gesetzlich geplante Praxisanleitung."
        ]
      },
      {
        id: "rd-02",
        title: "Krankenhaus oder Pflegeheim? Zwei Arbeitswelten im Vergleich",
        cat: "Krankenhaus & Heim",
        level: "B1",
        readMin: 3,
        sourceNote: "Übungstext / Orientierungshilfe für Bewerbende",
        paragraphs: [
          "Viele Bewerberinnen und Bewerber fragen sich vor der Ausbildung, ob ein Krankenhaus oder ein Pflegeheim besser als Träger der praktischen Ausbildung passt. Beide Orte sind sehr gute Ausbildungsbetriebe, haben aber unterschiedliche Schwerpunkte im Alltag.",
          "Im Krankenhaus – auch Akutpflege genannt – stehen meist plötzliche Erkrankungen, Operationen und medizinische Diagnostik im Vordergrund. Patientinnen und Patienten bleiben oft nur wenige Tage. Das Tempo ist häufig hoch, es gibt enge Abstimmungen mit Ärztinnen, Laboren und der Physiotherapie, und man lernt viele medizinische Überwachungsgeräte kennen.",
          "Im Pflegeheim – der stationären Langzeitpflege – wohnen ältere oder pflegebedürftige Menschen dauerhaft. Hier ist das Haus ihr Zuhause. Deshalb zählen neben der Grundpflege und Medikamentengabe besonders Tagesstruktur, Gespräche, Biografiearbeit, Demenzbegleitung und die enge Zusammenarbeit mit Angehörigen.",
          "Wichtig zu wissen: Egal, ob dein Ausbildungsvertrag bei einer Klinik oder einem Pflegeheim abgeschlossen wird – in der generalistischen Ausbildung lernst du ohnehin beide Bereiche sowie die ambulante Pflege durch Pflichteinsätze kennen. Viele Auszubildende entdecken dabei erst in der Praxis, welcher Arbeitsbereich ihnen am meisten liegt."
        ],
        glossary: [
          { term: "die Akutpflege", en: "acute care (hospital setting)" },
          { term: "die stationäre Langzeitpflege", en: "inpatient long-term care (nursing home)" },
          { term: "der Träger", en: "training sponsor / operating organization" },
          { term: "die Biografiearbeit", en: "life-story work (especially in elder care)" }
        ],
        questions: [
          {
            q: "Was kennzeichnet den Alltag im Krankenhaus besonders?",
            options: ["Bewohner bleiben viele Jahre", "Hohes Tempo, Diagnostik und kürzere Aufenthalte", "Es gibt keine Ärzte", "Nur Beschäftigungstherapie"],
            answer: 1,
            explain: "In der Akutpflege stehen plötzliche Erkrankungen, Diagnostik und meist kurze Aufenthalte im Fokus."
          },
          {
            q: "Warum spielt Biografiearbeit im Pflegeheim eine große Rolle?",
            options: ["Weil das Pflegeheim dauerhaft das Zuhause der Bewohner ist", "Weil man dort keine Grundpflege macht", "Weil es dort keinen Dienstplan gibt", "Weil man dort keine Medikamente gibt"],
            answer: 0,
            explain: "In der Langzeitpflege leben Menschen dauerhaft; individuelle Gewohnheiten und Lebensgeschichte zählen besonders."
          },
          {
            q: "Welcher Satz stimmt laut dem Text?",
            options: ["Man sieht immer nur einen einzigen Betrieb", "Man lernt durch Pflichteinsätze beide Bereiche kennen", "Nur Krankenhäuser dürfen ausbilden", "Ambulante Pflege gehört nicht dazu"],
            answer: 1,
            explain: "Unabhängig vom Träger lernen Auszubildende beide Bereiche und auch die ambulante Pflege kennen."
          }
        ],
        takeaways: [
          "Krankenhaus = Akutpflege, Diagnostik, kürzere Aufenthalte, schneller Wechsel.",
          "Pflegeheim = Langzeitpflege, Zuhause-Atmosphäre, Beziehungen und Biografiearbeit.",
          "Durch Pflichteinsätze lernst du in jedem Fall alle drei Settings kennen."
        ]
      },
      {
        id: "rd-03",
        title: "Auszug aus einem Ausbildungsvertrag (Muster / Beispiel)",
        cat: "Vertrag (Muster)",
        level: "B2",
        readMin: 4,
        sourceNote: "Muster / Beispiel – kein echtes Rechtsdokument und keine Rechtsberatung",
        paragraphs: [
          "§ 1 Ausbildungszeit und Probezeit (Muster): Die Ausbildung zur Pflegefachfrau bzw. zum Pflegefachmann beginnt am 01.10. und dauert drei Jahre in Vollzeit. Die ersten sechs Monate gelten als Probezeit. Während der Probezeit kann das Ausbildungsverhältnis von beiden Seiten jederzeit ohne Angabe von Gründen und ohne Einhaltung einer Kündigungsfrist schriftlich gekündigt werden.",
          "§ 2 Arbeitszeit und Schichtdienst (Muster): Die regelmäßige durchschnittliche wöchentliche Ausbildungszeit beträgt 38,5 Stunden. Der Unterricht an der Pflegeschule wird auf die Ausbildungszeit angerechnet. Bei Einsätzen im Schichtdienst werden gesetzliche Ruhezeiten und Pausenregelungen eingehalten; Jugendliche unter 18 Jahren unterliegen zusätzlich dem Jugendarbeitsschutzgesetz.",
          "§ 3 Ausbildungsvergütung und Urlaub (Muster): Die monatliche Bruttovergütung richtet sich nach dem jeweiligen Tarifvertrag und steigt mit jedem Ausbildungsjahr (Beispielwerte: 1. Jahr ca. 1.340 €, 2. Jahr ca. 1.402 €, 3. Jahr ca. 1.503 € brutto). Der jährliche Erholungsurlaub beträgt 30 Arbeitstage bei einer Fünf-Tage-Woche und wird außerhalb der Schulblöcke geplant.",
          "§ 4 Pflichten der Auszubildenden (Muster): Auszubildende verpflichten sich, sorgfältig zu lernen, den Ausbildungsnachweis regelmäßig zu führen, ärztliche Untersuchungen und Hygieneregeln einzuhalten sowie über sämtliche Patienten- und Betriebsdaten Stillschweigen zu bewahren (Schweigepflicht). Hinweis: Echte Verträge weichen je nach Träger und Bundesland ab – prüfe jedes Original sorgfältig."
        ],
        glossary: [
          { term: "die Kündigungsfrist", en: "notice period" },
          { term: "die Bruttovergütung", en: "gross training salary (before taxes)" },
          { term: "der Ausbildungsnachweis", en: "training record / logbook" },
          { term: "die Schweigepflicht", en: "duty of confidentiality" },
          { term: "der Tarifvertrag", en: "collective bargaining agreement" }
        ],
        questions: [
          {
            q: "Wie lang ist die Probezeit in diesem Mustervertrag?",
            options: ["Ein Monat", "Drei Monate", "Sechs Monate", "Zwölf Monate"],
            answer: 2,
            explain: "Laut § 1 des Mustervertrags gelten die ersten sechs Monate als Probezeit."
          },
          {
            q: "Wann soll der Erholungsurlaub in diesem Beispiel geplant werden?",
            options: ["Während der Prüfungen", "Außerhalb der Schulblöcke", "Nur im Januar", "Frei ohne Abstimmung"],
            answer: 1,
            explain: "In § 3 steht, dass der Urlaub außerhalb der Schulblöcke geplant wird."
          },
          {
            q: "Welche Pflicht gehört ausdrücklich zu § 4?",
            options: ["Fotos von Patienten zu teilen", "Über Patienten- und Betriebsdaten Stillschweigen zu bewahren", "Medikamente selbst zu bestellen", "Nur Frühschichten zu arbeiten"],
            answer: 1,
            explain: "Die Schweigepflicht ist eine zentrale gesetzliche und vertragliche Pflicht in der Pflege."
          }
        ],
        takeaways: [
          "Dies ist nur ein Musterbeispiel – echte Konditionen stehen im jeweiligen Tarif- oder Einzelvertrag.",
          "Sechs Monate Probezeit und 30 Urlaubstage sind in vielen Tarifverträgen üblich.",
          "Ausbildungsnachweis, Hygiene und Schweigepflicht sind feste Pflichten."
        ]
      },
      {
        id: "rd-04",
        title: "Stellenanzeige: Ausbildung zur Pflegefachfrau / zum Pflegefachmann (m/w/d)",
        cat: "Stellenanzeige",
        level: "B2",
        readMin: 3,
        sourceNote: "Fiktive Beispiel-Stellenanzeige zu Übungszwecken",
        paragraphs: [
          "St. Marien Klinikum Nord – Ausbildung mit Herz und Zukunft (Start: 01.04. oder 01.10.). Du möchtest Menschen in wichtigen Lebensphasen professionell begleiten? Unser Haus mit 380 Betten bietet eine abwechslungsreiche generalistische Pflegeausbildung in enger Kooperation mit unserer eigenen Pflegeschule.",
          "Das bieten wir dir: eine attraktive tarifliche Ausbildungsvergütung plus Schichtzulagen, 30 Tage Urlaub im Jahr, eine vergünstigte ÖPNV-Fahrkarte (Jobticket) sowie bei Bedarf Unterstützung bei der Suche nach einem Zimmer im Personalwohnheim. Eine feste Praxisanleitung begleitet dich ab dem ersten Tag.",
          "Das bringst du mit: mindestens einen mittleren Schulabschluss (Realschulabschluss) oder einen gleichwertig anerkannten Abschluss, gute Deutschkenntnisse (in der Regel Niveau B2), Freude an Teamarbeit sowie Zuverlässigkeit und Empathie. Erste Erfahrungen durch ein Praktikum oder ein FSJ sind von Vorteil, aber keine Pflicht.",
          "So bewirbst du dich: Sende uns dein kurzes Anschreiben, einen lückenlosen Lebenslauf, deine Zeugnisse (ggf. mit Anerkennung) sowie deinen Sprachnachweis als eine PDF-Datei an ausbildung@marien-nord-beispiel.de. Fragen beantwortet Frau Weber montags bis freitags von 9 bis 12 Uhr. Wir freuen uns auf dich!"
        ],
        glossary: [
          { term: "die Schichtzulage", en: "shift allowance / bonus" },
          { term: "das Jobticket", en: "subsidized public transit pass" },
          { term: "das FSJ", en: "Voluntary Social Year (Freiwilliges Soziales Jahr)" },
          { term: "lückenloser Lebenslauf", en: "chronological CV without unexplained gaps" },
          { term: "von Vorteil, aber keine Pflicht", en: "an advantage, but not mandatory" }
        ],
        questions: [
          {
            q: "Welches Sprachniveau wird in der Anzeige in der Regel erwartet?",
            options: ["A1", "A2", "B2", "C2"],
            answer: 2,
            explain: "Die Anzeige nennt gute Deutschkenntnisse, in der Regel auf Niveau B2."
          },
          {
            q: "Ist ein vorheriges Praktikum oder FSJ zwingend nötig?",
            options: ["Ja, mindestens zwei Jahre", "Nein, es ist von Vorteil, aber keine Pflicht", "Ja, sonst wird die Bewerbung gelöscht", "Nur für Bewerberinnen"],
            answer: 1,
            explain: "Es steht ausdrücklich: ‚von Vorteil, aber keine Pflicht‘."
          },
          {
            q: "In welchem Dateiformat sollen die Bewerbungsunterlagen geschickt werden?",
            options: ["Als zehn einzelne Fotos", "Als eine PDF-Datei", "Per Fax", "Als Sprachnachricht"],
            answer: 1,
            explain: "Alle Unterlagen sollen als eine PDF-Datei an die angegebene Adresse gesendet werden."
          }
        ],
        takeaways: [
          "Lies Stellenanzeigen genau: ‚von Vorteil‘ bedeutet hilfreich, aber nicht zwingend.",
          "Schicke Anschreiben, Lebenslauf, Zeugnisse und Sprachnachweis gebündelt als eine PDF-Datei.",
          "Nutze die angegebenen Sprechzeiten, wenn du eine kurze, gut vorbereitete Rückfrage hast."
        ]
      },
      {
        id: "rd-05",
        title: "Merkblatt der Pflegeschule: Blockunterricht & Leistungsnachweise",
        cat: "Pflegeschule",
        level: "B2",
        readMin: 3,
        sourceNote: "Übungstext / Beispiel-Merkblatt einer fiktiven Pflegeschule",
        paragraphs: [
          "Willkommen in der Pflegeschule am Campus Süd! Unsere Ausbildung ist im Blocksystem organisiert. Das bedeutet, dass Sie jeweils drei bis sechs Wochen durchgehend Unterricht an der Schule haben und anschließend für vier bis acht Wochen in einem praktischen Einsatz arbeiten. Alle Termine finden Sie ein Jahr im Voraus im digitalen Ausbildungsplan.",
          "Der Unterricht findet montags bis freitags von 8:00 bis 15:15 Uhr statt. Neben Anatomie, Pflegewissenschaft und Kommunikation gehören praktische Übungen im Skills-Lab dazu. Dort trainieren Sie zum Beispiel Blutdruckmessen, sterile Verbandwechsel oder die Pflege am Krankenbett an Übungspuppen, bevor Sie diese Aufgaben bei Patientinnen anwenden.",
          "Während der dreijährigen Ausbildung absolvieren Sie schriftliche Klausuren, mündliche Fallpräsentationen und benotete Praxisbegleitungen. Wichtig: Im Falle einer Krankheit informieren Sie bitte am selben Morgen bis spätestens 7:45 Uhr sowohl die Pflegeschule als auch Ihren Praxisträger.",
          "Falls Sie sprachliche Unterstützung bei Fachbegriffen oder schriftlichen Berichten benötigen, bietet unsere Schule jeden Donnerstagnachmittag eine kostenlose Lerngruppe ‚Deutsch für die Pflege‘ an. Sprechen Sie Ihre Klassenleitung gerne jederzeit offen an."
        ],
        glossary: [
          { term: "das Blocksystem", en: "block scheduling (alternating school/clinical blocks)" },
          { term: "das Skills-Lab", en: "practical nursing simulation lab" },
          { term: "die Fallpräsentation", en: "case presentation" },
          { term: "die Praxisbegleitung", en: "graded clinical visit by a nursing teacher" }
        ],
        questions: [
          {
            q: "Was üben Auszubildende im Skills-Lab?",
            options: ["Steuererklärungen", "Praktische Pflegehandlungen an Übungspuppen", "Kochen für die Kantine", "Autofahren"],
            answer: 1,
            explain: "Im Skills-Lab werden z. B. Blutdruckmessen, sterile Verbandwechsel und Pflege am Bett trainiert."
          },
          {
            q: "Wen müssen Sie bei Krankheit während eines Schulblocks bis 7:45 Uhr informieren?",
            options: ["Nur eine Mitschülerin", "Sowohl die Pflegeschule als auch den Praxisträger", "Nur das Krankenhausbüro nach zwei Tagen", "Niemanden"],
            answer: 1,
            explain: "Beide Stellen – Pflegeschule und Praxisträger – müssen am selben Morgen informiert werden."
          },
          {
            q: "Welches Unterstützungsangebot gibt es donnerstags?",
            options: ["Schwimmkurs", "Kostenlose Lerngruppe ‚Deutsch für die Pflege‘", "Kinoabend", "Privater Nachhilfeunterricht gegen Gebühr"],
            answer: 1,
            explain: "Donnerstagnachmittag findet eine kostenlose Lerngruppe für Fachsprache und Berichte statt."
          }
        ],
        takeaways: [
          "Im Blocksystem wechseln mehrere Wochen Schule mit mehreren Wochen Praxis ab.",
          "Krankmeldung immer frühzeitig an Schule UND Praxisträger senden.",
          "Freiwillige Sprach-Lerngruppen aktiv nutzen – Fragen zeigen Stärke."
        ]
      },
      {
        id: "rd-06",
        title: "Onboarding-E-Mail: Ihr erster Ausbildungstag am 1. Oktober",
        cat: "E-Mail",
        level: "B1",
        readMin: 3,
        sourceNote: "Beispiel-E-Mail zu Übungszwecken",
        paragraphs: [
          "Betreff: Herzlich willkommen im Team – Informationen zu Ihrem Start am 01.10.",
          "Sehr geehrter Herr Patel, wir freuen uns sehr, Sie ab dem 1. Oktober als Auszubildenden in unserem Klinikum begrüßen zu dürfen. Am ersten Tag starten wir um 8:30 Uhr mit einem gemeinsamen Kennenlernen im Konferenzraum B (Altbau, 2. Obergeschoss). Anschließend erhalten Sie Ihren Dienstausweis, Ihre Bereichskleidung und eine kurze Hausführung.",
          "Bitte bringen Sie zum Start folgende Unterlagen im Original oder als Nachweis mit: Personalausweis bzw. Reisepass mit Aufenthaltstitel, Steuer-Identifikationsnummer, Sozialversicherungsnummer, Bankverbindung, Nachweis über den Masernschutz sowie die Bescheinigung Ihrer betriebsärztlichen Untersuchung.",
          "Für die Arbeit auf Station benötigen Sie ab der zweiten Woche geschlossene, abwischbare Arbeitsschuhe mit hellem Sohlenprofil. Bei Fragen vorab erreichen Sie uns unter personal@klinik-beispiel.de oder telefonisch unter 040 / 555 01 90. Mit freundlichen Grüßen, Julia Becker, Personalabteilung."
        ],
        glossary: [
          { term: "der Dienstausweis", en: "staff ID badge" },
          { term: "die Bereichskleidung", en: "scrubs / work uniform" },
          { term: "der Masernschutz", en: "measles vaccination/immunity proof" },
          { term: "betriebsärztliche Untersuchung", en: "occupational health examination" }
        ],
        questions: [
          {
            q: "Wo und wann startet der erste Ausbildungstag?",
            options: ["Um 7:00 Uhr in der Cafeteria", "Um 8:30 Uhr im Konferenzraum B (2. OG)", "Um 10:00 Uhr auf Station 4", "Um 14:00 Uhr in der Pflegeschule"],
            answer: 1,
            explain: "Das Kennenlernen beginnt um 8:30 Uhr im Konferenzraum B, Altbau, 2. Obergeschoss."
          },
          {
            q: "Welche Nachweise müssen mitgebracht werden?",
            options: ["Nur den Führerschein", "Ausweis, Steuer-ID, SV-Nummer, Bankdaten, Masernschutz, Betriebsarzt", "Nur das Sprachzertifikat", "Einen Laptop"],
            answer: 1,
            explain: "Alle sechs genannten Dokumente/Nachweise stehen im dritten Absatz."
          },
          {
            q: "Ab wann werden geschlossene Arbeitsschuhe benötigt?",
            options: ["Erst nach einem Jahr", "Ab der zweiten Woche", "Nur im Sommer", "Nur im Nachtdienst"],
            answer: 1,
            explain: "Die E-Mail nennt ausdrücklich: ab der zweiten Woche."
          }
        ],
        takeaways: [
          "Lege alle Start-Unterlagen (Masernschutz, Betriebsarzt, Steuer-ID, SV-Nummer) in einer Mappe bereit.",
          "Beachte Kleidungs- und Schuhregeln (geschlossen, abwischbar, rutschfest).",
          "Antworte auf eine Onboarding-E-Mail kurz und dankbar, um den Erhalt zu bestätigen."
        ]
      },
      {
        id: "rd-07",
        title: "Beispiel eines sachlichen Pflegeberichts & Übergabeprotokolls",
        cat: "Krankenhaus & Heim",
        level: "B2",
        readMin: 4,
        sourceNote: "Anonymisiertes Musterbeispiel – keine echten Patientendaten",
        paragraphs: [
          "Eine gute Pflegedokumentation ist kurz, sachlich, nachvollziehbar und wertfrei. Statt Meinungen wie ‚Patient war schwierig‘ oder ‚hat kaum getrunken‘ notieren Pflegekräfte beobachtbare Fakten, genaue Zahlen, Uhrzeiten und ergriffene Maßnahmen. Die Dokumentation schützt sowohl die Patientinnen als auch das Team.",
          "Beispiel-Eintrag (14.10., Frühdienst, 08:15 Uhr, fiktive Bewohnerin Fr. M.): ‚Bewohnerin wirkt beim Aufstehen orientiert, gibt leichten Schwindel im Stehen an. RR sitzend 112/68 mmHg, Puls 82/min, SpO2 97 % unter Raumluft. Nach 3 Minuten Pause an der Bettkante und 200 ml Wasser keine Schwindelbeschwerden mehr. Mobilisation mit Rollator zum Frühstück begleitet. Fachkraft Fr. Schulz informiert.‘",
          "Beispiel-Eintrag (14.10., Spätdienst, 18:40 Uhr): ‚Abendessen zu etwa 75 % gegessen, Trinkmenge seit 14:00 Uhr: 550 ml Tee und Wasser. Klagt über ziehende Schmerzen im rechten Sprunggelenk (NRS 4/10). Nach ärztl. Anordnung kühlendes Gelpad angelegt, Bein leicht hochgelagert. Nach 30 Minuten gibt Fr. M. NRS 2/10 an.‘",
          "Merksatz für die Praxis: Was nicht dokumentiert ist, ist später kaum nachweisbar – und persönliche Urteile haben in der Akte keinen Platz. Achte außerdem darauf, Abkürzungen nur dann zu verwenden, wenn sie im Haus eindeutig erlaubt sind, und melde jede Auffälligkeit zusätzlich mündlich bei der Übergabe."
        ],
        glossary: [
          { term: "wertfrei", en: "non-judgmental / objective" },
          { term: "die Mobilisation", en: "assisting movement / mobilization" },
          { term: "nach ärztl. Anordnung", en: "per physician's order" },
          { term: "nachvollziehbar", en: "traceable / verifiable" },
          { term: "das Sprunggelenk", en: "ankle joint" }
        ],
        questions: [
          {
            q: "Welche Formulierung gehört in eine sachliche Pflegedokumentation?",
            options: ["‚Patient war heute total faul‘", "‚Trinkmenge seit 14:00 Uhr: 550 ml Tee und Wasser‘", "‚Hat bestimmt Bauchweh wegen gestern‘", "‚Sehr schwierige Frau‘"],
            answer: 1,
            explain: "Nur beobachtbare Fakten, Uhrzeiten und messbare Zahlen sind professionell und wertfrei."
          },
          {
            q: "Wie veränderte sich der Schmerzwert im Spätdienst-Beispiel nach 30 Minuten?",
            options: ["Von NRS 2 auf NRS 8", "Von NRS 4/10 auf NRS 2/10", "Er blieb bei NRS 10/10", "Es wurde kein Wert gemessen"],
            answer: 1,
            explain: "Nach Kühlung und Hochlagerung sank die Angabe von NRS 4/10 auf NRS 2/10."
          },
          {
            q: "Warum sollte man Auffälligkeiten nicht nur aufschreiben?",
            options: ["Damit andere es zusätzlich mündlich bei der Übergabe hören", "Weil niemand die Akte lesen darf", "Weil Stift und PC verboten sind", "Um Zeit beim Frühstück zu sparen"],
            answer: 0,
            explain: "Wichtige Veränderungen werden dokumentiert und zusätzlich mündlich in der Übergabe kommuniziert."
          }
        ],
        takeaways: [
          "Formuliere kurz, sachlich, konkret und ohne Bewertungen.",
          "Ergänze immer Uhrzeit, Vitalzeichen/Mengen, Maßnahme und Wirkung.",
          "Dokumentierte Auffälligkeiten immer auch mündlich übergeben."
        ]
      },
      {
        id: "rd-08",
        title: "Hygiene-Basiswissen: Die 5 Momente der Händedesinfektion",
        cat: "Artikel",
        level: "B2+",
        readMin: 4,
        sourceNote: "Zusammengefasster Übungstext nach WHO-/RKI-Grundprinzipien (vereinfacht)",
        paragraphs: [
          "Die hygienische Händedesinfektion ist die wirksamste einzelne Maßnahme, um Krankenhausinfektionen zu verhindern. Laut Empfehlungen der Weltgesundheitsorganisation (WHO) und des Robert Koch-Instituts (RKI) gibt es fünf klare Momente – Indikationen genannt –, in denen Hände unbedingt desinfiziert werden müssen.",
          "Die fünf Momente sind: (1) Vor Patientenkontakt, (2) Vor aseptischen Tätigkeiten (z. B. Verbandwechsel oder Infusionen vorbereiten), (3) Nach Kontakt mit potenziell infektiösen Materialien (z. B. Blut, Urin oder Sekrete – auch nach dem Ausziehen der Handschuhe), (4) Nach Patientenkontakt und (5) Nach Kontakt mit der unmittelbaren Patientenumgebung, etwa dem Bettgitter oder dem Nachttisch.",
          "Entscheidend ist außerdem die richtige Durchführung: Mindestens drei Milliliter Desinfektionsmittel auf die trockenen Hände geben, sodass Daumen, Fingerzwischenräume, Nagelfalze und Handgelenke vollständig benetzt bleiben. Die Einwirkzeit beträgt bei den meisten alkoholischen Präparaten 30 Sekunden – während dieser Zeit dürfen die Hände nicht abgetrocknet werden.",
          "Ein häufiger Irrtum im Alltag betrifft Einmalhandschuhe: Sie schützen zwar die Hände vor grober Verschmutzung, ersetzen aber niemals die Händedesinfektion. Deshalb gilt in der Pflege die klare Regel: Ringe, Uhren und künstliche Fingernägel sind im Dienst nicht erlaubt, und nach jedem Handschuhwechsel werden die Hände sofort desinfiziert."
        ],
        glossary: [
          { term: "aseptische Tätigkeiten", en: "aseptic / sterile-risk procedures" },
          { term: "die Indikation", en: "indication / required trigger moment" },
          { term: "die Einwirkzeit", en: "contact / exposure time" },
          { term: "die Nagelfalze", en: "nail folds" },
          { term: "potenziell infektiös", en: "potentially infectious" }
        ],
        questions: [
          {
            q: "Welcher Zeitpunkt gehört NICHT zu den 5 Indikationen?",
            options: ["Vor Patientenkontakt", "Vor aseptischen Tätigkeiten", "Nach Kontakt mit der unmittelbaren Patientenumgebung", "Immer nur abends vor dem Nachhausegehen"],
            answer: 3,
            explain: "Händedesinfektion erfolgt situativ in den fünf konkreten Momenten, nicht erst abends."
          },
          {
            q: "Wie lang ist die typische Einwirkzeit alkoholischer Händedesinfektionsmittel?",
            options: ["3 Sekunden", "10 Sekunden", "30 Sekunden", "5 Minuten"],
            answer: 2,
            explain: "Bei den meisten Präparaten müssen die Hände 30 Sekunden lang vollständig benetzt bleiben."
          },
          {
            q: "Warum ersetzen Einmalhandschuhe die Händedesinfektion nicht?",
            options: ["Sie sind zu bunt", "Sie können unbemerkt undicht sein und beim Ausziehen Keime übertragen", "Sie sind nur im Winter erlaubt", "Sie machen die Hände zu kalt"],
            answer: 1,
            explain: "Nach dem Ausziehen der Handschuhe müssen die Hände wegen möglicher Lecks und Kontamination immer desinfiziert werden."
          }
        ],
        takeaways: [
          "Lerne die 5 Momente auswendig: vor Kontakt, vor Asepsis, nach Körperflüssigkeit, nach Kontakt, nach Umgebung.",
          "30 Sekunden Einwirkzeit, trockene Hände, Nagelfalze und Daumen nicht vergessen.",
          "Keine Ringe/Uhren/künstlichen Nägel; Handschuhe ersetzen niemals Desinfektion."
        ]
      }
    ],
    writing: [
      {
        id: "wr-01",
        title: "Bewerbungs-E-Mail für die Pflegeausbildung",
        cat: "Bewerbung-E-Mail",
        level: "B2",
        scenario: "Du bewirbst dich per E-Mail beim St. Marien Klinikum für die generalistische Ausbildung zur Pflegefachfrau / zum Pflegefachmann ab dem 1. Oktober. Im Anhang sendest du deine Unterlagen als PDF-Datei.",
        requiredPoints: [
          "Aussagekräftige Betreffzeile mit Startdatum",
          "Formelle Anrede mit Namen oder „Damen und Herren“",
          "Kurze Begründung deiner Motivation + Hinweis auf Deutschkenntnisse",
          "Hinweis auf den PDF-Anhang und formelle Grußformel"
        ],
        phrases: [
          { de: "mit großem Interesse bewerbe ich mich um…", en: "with great interest I am applying for…" },
          { de: "im Anhang übersende ich Ihnen meine vollständigen Bewerbungsunterlagen", en: "attached I am sending you my complete application documents" },
          { de: "über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr", en: "I would be very pleased to receive an invitation to a personal interview" }
        ],
        checks: [
          { label: "Betreffzeile oder Ausbildungsbezug", pattern: "betreff|bewerbung um einen ausbildungsplatz|ausbildung zur pflege", tip: "Nennen Sie im Betreff direkt die Stelle und den gewünschten Starttermin." },
          { label: "Formelle Anrede (Sehr geehrte…)", pattern: "sehr geehrte|guten tag frau|guten tag herr", tip: "Starten Sie formell, z. B. „Sehr geehrte Frau Weber,“ oder „Sehr geehrte Damen und Herren,“." },
          { label: "Hinweis auf Anhang / PDF", pattern: "anhang|pdf|beigefügt|unterlagen", tip: "Weisen Sie kurz darauf hin, dass Ihre Bewerbungsunterlagen als PDF beigefügt sind." },
          { label: "Formelle Grußformel", pattern: "mit freundlichen grüßen|freundliche grüße", tip: "Schließen Sie höflich mit „Mit freundlichen Grüßen“ und Ihrem vollen Namen." }
        ],
        modelB1: "Betreff: Bewerbung um einen Ausbildungsplatz als Pflegefachkraft ab 01.10.\n\nSehr geehrte Frau Weber,\n\nmit großem Interesse bewerbe ich mich um einen Ausbildungsplatz zur Pflegefachkraft in Ihrem Klinikum ab dem 1. Oktober. Ich arbeite sehr gerne mit Menschen und habe bereits ein Praktikum im Pflegeheim gemacht. Aktuell lerne ich Deutsch auf B2-Niveau.\n\nIm Anhang finden Sie meine Bewerbungsunterlagen als PDF-Datei. Über eine Einladung zu einem Gespräch freue ich mich sehr.\n\nMit freundlichen Grüßen\nAmin Rahman",
        modelB2: "Betreff: Bewerbung um einen Ausbildungsplatz zur Pflegefachfrau / zum Pflegefachmann ab 01.10.\n\nSehr geehrte Frau Weber,\n\nmit großem Interesse habe ich Ihre Stellenausschreibung gelesen und bewerbe mich hiermit um einen Ausbildungsplatz in der generalistischen Pflegeausbildung zum 1. Oktober. Bereits während meines vierwöchigen Praktikums im Seniorenheim konnte ich erfahren, wie viel Freude mir die zuverlässige Begleitung und Unterstützung pflegebedürftiger Menschen bereitet. Meine Deutschkenntnisse liegen aktuell auf B2-Niveau und ich verbessere sie täglich weiter.\n\nIm Anhang übersende ich Ihnen meine vollständigen Unterlagen gebündelt als eine PDF-Datei (Anschreiben, Lebenslauf, Zeugnisse und Sprachnachweis). Für ein persönliches Kennenlernen oder ein Vorstellungsgespräch stehe ich Ihnen sehr gerne zur Verfügung.\n\nMit freundlichen Grüßen\nAmin Rahman",
        mistakes: [
          { wrong: "Hallo Frau Weber, ich will Job in Pflege.", right: "Sehr geehrte Frau Weber, ich bewerbe mich um einen Ausbildungsplatz in der Pflege.", reason: "Zu informell und umgangssprachlich; „Ausbildungsplatz“ ist präziser als „Job“." },
          { wrong: "Hier sind alle Dateien.", right: "Im Anhang übersende ich Ihnen meine vollständigen Bewerbungsunterlagen als PDF-Datei.", reason: "Präzise und professionelle Ankündigung des Anhangs wirkt sorgfältig." },
          { wrong: "LG Amin", right: "Mit freundlichen Grüßen\nAmin Rahman", reason: "Abkürzungen wie „LG“ passen nicht in Erstbewerbungen." }
        ]
      },
      {
        id: "wr-02",
        title: "Kurzes Motivationsschreiben für die Pflege",
        cat: "Motivationsschreiben",
        level: "B2",
        scenario: "Verfasse ein kurzes Motivationsschreiben (ca. 120–180 Wörter) für eine Ausbildung in einer Einrichtung der Alten- oder Akutpflege. Verbinde persönliche Stärken mit einem konkreten Grund für deine Wahl.",
        requiredPoints: [
          "Warum möchtest du genau diesen Beruf und diese Einrichtung?",
          "Mindestens zwei Stärken mit kurzem Praxis- oder Alltagsbeispiel",
          "Bereitschaft für Schichtdienst und Theorie-Praxis-Wechsel",
          "Professioneller Schlusssatz"
        ],
        phrases: [
          { de: "mich fasziniert die Verbindung aus Fachwissen und Menschlichkeit", en: "I am fascinated by the combination of expertise and humanity" },
          { de: "durch meine bisherige Erfahrung konnte ich unter Beweis stellen, dass…", en: "through my previous experience I was able to demonstrate that…" },
          { de: "ich möchte mich langfristig beruflich in Deutschland verankern", en: "I want to establish myself professionally in Germany long-term" }
        ],
        checks: [
          { label: "Formelle Anrede", pattern: "sehr geehrte|guten tag", tip: "Auch ein Motivationsschreiben beginnt mit einer klaren Anrede." },
          { label: "Bezug zur Einrichtung oder Generalistik", pattern: "klinik|pflegeheim|einrichtung|generalistisch|ausbildung", tip: "Zeigen Sie, warum genau diese Ausbildung oder Einrichtung zu Ihnen passt." },
          { label: "Stärken oder Beispiel genannt", pattern: "geduld|empathie|team|zuverlässig|praktikum|erfahrung", tip: "Nennen Sie mindestens eine konkrete Stärke und belegen Sie sie kurz." },
          { label: "Höflicher Abschluss", pattern: "mit freundlichen grüßen|gespräch|freue mich", tip: "Beenden Sie das Schreiben mit Interesse an einem persönlichen Gespräch und Grußformel." }
        ],
        modelB1: "Sehr geehrte Damen und Herren,\n\nich möchte die generalistische Pflegeausbildung in Ihrer Einrichtung machen, weil ich Menschen im Alltag konkret helfen möchte. In meiner Familie und im Praktikum habe ich gelernt, geduldig und zuverlässig zu arbeiten. Ich bin offen für Schichtarbeit und freue mich darauf, in der Schule und auf Station viel Neues zu lernen. Im Team übernehme ich gerne Verantwortung und stelle Fragen, wenn ich etwas noch nicht weiß.\n\nÜber ein persönliches Gespräch freue ich mich sehr.\n\nMit freundlichen Grüßen\nNadia Benali",
        modelB2: "Sehr geehrte Damen und Herren,\n\nan der generalistischen Pflegeausbildung fasziniert mich besonders die Verbindung aus medizinisch-pflegerischem Fachwissen und echter Menschlichkeit. In einem vierwöchigen Praktikum in einem Pflegeheim durfte ich ältere Menschen bei der Morgenpflege und beim Essen begleiten. Dabei konnte ich meine Geduld, Empathie und Teamfähigkeit unter Beweis stellen – selbst an stressigen Vormittagen blieb ich ruhig und freundlich.\n\nMir ist bewusst, dass Schichtdienste und Wochenendarbeit zum Beruf gehören, und ich organisiere meinen Alltag entsprechend zuverlässig. Besonders schätze ich an Ihrer Einrichtung die strukturierte Praxisanleitung und die enge Verzahnung mit der Pflegeschule. Ich möchte mich fachlich weiterentwickeln und langfristig in Deutschland in der Pflege arbeiten.\n\nIch freue mich sehr darauf, Sie in einem persönlichen Gespräch von meiner Motivation zu überzeugen.\n\nMit freundlichen Grüßen\nNadia Benali",
        mistakes: [
          { wrong: "Ich bin perfekt und habe gar keine Schwächen.", right: "Ich arbeite zuverlässig, bleibe ruhig und stelle offen Fragen, wenn ich etwas neu lerne.", reason: "Unrealistische Aussagen wirken unglaubwürdig; Lernbereitschaft überzeugt mehr." },
          { wrong: "Ich will nach Deutschland kommen, egal welche Arbeit.", right: "Mich fasziniert die Verbindung aus Fachwissen und Menschlichkeit in der Pflege.", reason: "Arbeitgeber möchten echte Motivation für den Pflegeberuf sehen." }
        ]
      },
      {
        id: "wr-03",
        title: "Vorstellungsgespräch höflich verschieben",
        cat: "Arbeitgeber-Kommunikation",
        level: "B1",
        scenario: "Dein Vorstellungsgespräch ist für Dienstag um 10:00 Uhr geplant, aber du hast genau dann einen unverschiebbaren Behördentermin bei der Ausländerbehörde. Bitte höflich um einen Ersatztermin.",
        requiredPoints: [
          "Dank für die Einladung",
          "Kurze, sachliche Begründung ohne zu viele Details",
          "Konkrete Alternativzeiten anbieten",
          "Um kurze Bestätigung bitten"
        ],
        phrases: [
          { de: "leider bin ich zum vorgeschlagenen Termin verhindert", en: "unfortunately I am unavailable at the proposed time" },
          { de: "wäre es möglich, das Gespräch auf … zu verschieben?", en: "would it be possible to reschedule the interview to …?" },
          { de: "vielen Dank für Ihr Verständnis", en: "thank you very much for your understanding" }
        ],
        checks: [
          { label: "Formelle Anrede", pattern: "sehr geehrte|guten tag frau|guten tag herr", tip: "Sprechen Sie Ihre Ansprechperson höflich an." },
          { label: "Klare Bitte um Verschiebung", pattern: "verschieben|ersatztermin|anderen termin|verhindert", tip: "Machen Sie deutlich, dass Sie den ursprünglichen Termin nicht wahrnehmen können." },
          { label: "Alternativvorschlag genannt", pattern: "mittwoch|donnerstag|freitag|alternativ|uhr", tip: "Bieten Sie direkt 1–2 konkrete Alternativtermine oder Zeitfenster an." },
          { label: "Dank & Grußformel", pattern: "mit freundlichen grüßen|vielen dank", tip: "Bedanken Sie sich für das Verständnis und grüßen Sie formell." }
        ],
        modelB1: "Betreff: Rückfrage zu meinem Vorstellungsgespräch am Dienstag\n\nSehr geehrte Frau Weber,\n\nvielen Dank für Ihre Einladung zum Vorstellungsgespräch am Dienstag um 10:00 Uhr. Leider habe ich genau zu dieser Zeit einen wichtigen Termin bei der Behörde, den ich nicht verschieben kann.\n\nWäre es möglich, unser Gespräch auf Mittwoch oder Donnerstag ab 11:00 Uhr zu verschieben? Vielen Dank für Ihr Verständnis und eine kurze Rückmeldung.\n\nMit freundlichen Grüßen\nDavid Okafor",
        modelB2: "Betreff: Bitte um Terminverschiebung – Vorstellungsgespräch am Dienstag, 10:00 Uhr\n\nSehr geehrte Frau Weber,\n\nherzlichen Dank noch einmal für die freundliche Einladung zum Vorstellungsgespräch. Ich freue mich sehr über die Möglichkeit, Ihre Klinik persönlich kennenzulernen.\n\nLeider muss ich Sie bitten, unseren Termin am Dienstag um 10:00 Uhr zu verschieben, da ich einen unverschiebbaren Termin bei der Ausländerbehörde wahrnehmen muss. Alternativ stehe ich Ihnen am Dienstag ab 14:30 Uhr, am Mittwoch ganztags oder am Donnerstagvormittag ab 9:00 Uhr sehr gerne zur Verfügung.\n\nVielen Dank für Ihr Verständnis und Ihre Flexibilität. Über eine kurze Bestätigung des neuen Termins freue ich mich sehr.\n\nMit freundlichen Grüßen\nDavid Okafor",
        mistakes: [
          { wrong: "Ich kann Dienstag nicht kommen, sagen Sie neuen Termin.", right: "Leider bin ich am Dienstag verhindert. Wäre ein Ersatztermin am Mittwoch möglich?", reason: "Der Imperativ wirkt unhöflich; Konjunktiv („wäre“) und Alternativen zeigen Respekt." },
          { wrong: "Keine Nachricht schicken und einfach zu spät kommen.", right: "Rechtzeitig vorab per E-Mail oder Telefon informieren.", reason: "Unentschuldigtes Fehlen führt fast immer zur Absage." }
        ]
      },
      {
        id: "wr-04",
        title: "Formelle E-Mail: Fehlende Unterlagen nachreichen",
        cat: "Formelle E-Mail",
        level: "B2",
        scenario: "Die Personalabteilung hat dir mitgeteilt, dass noch dein aktuelles B2-Sprachzertifikat und der Nachweis über den Masernschutz fehlen. Sende beide Dokumente nach.",
        requiredPoints: [
          "Kurzer Bezug auf die vorherige E-Mail / das Gespräch",
          "Genaue Benennung der nachgereichten Dateien",
          "Hinweis auf den Status (falls ein Dokument noch in Bearbeitung ist)",
          "Höfliche Frage, ob noch etwas fehlt + Grußformel"
        ],
        phrases: [
          { de: "wie telefonisch besprochen, sende ich Ihnen heute…", en: "as discussed by phone, I am sending you today…" },
          { de: "sollten Sie weitere Nachweise benötigen, geben Sie mir gerne Bescheid", en: "should you need any further proof, please feel free to let me know" },
          { de: "vielen Dank für die schnelle Bearbeitung", en: "thank you very much for the prompt processing" }
        ],
        checks: [
          { label: "Formelle Anrede", pattern: "sehr geehrte|guten tag", tip: "Starten Sie mit einer formellen Anrede." },
          { label: "Bezug zu Unterlagen / Nachreichen", pattern: "nachreichen|wie besprochen|bezug|zertifikat|masernschutz|nachweis", tip: "Nennen Sie konkret, welche Unterlagen Sie nachsenden." },
          { label: "Hinweis auf Anhang", pattern: "anhang|beigefügt|pdf|datei", tip: "Bestätigen Sie, dass die Dateien im Anhang beigefügt sind." },
          { label: "Höfliche Schlussformel", pattern: "mit freundlichen grüßen", tip: "Schließen Sie mit „Mit freundlichen Grüßen“ und Ihrem Namen." }
        ],
        modelB1: "Betreff: Nachreichung meiner Unterlagen – Bewerbung Pflegeausbildung\n\nSehr geehrte Frau Kaya,\n\nvielen Dank für Ihre Nachricht. Wie besprochen sende ich Ihnen im Anhang mein aktuelles B2-Sprachzertifikat und den Nachweis über den Masernschutz als PDF-Dateien.\n\nBitte geben Sie mir kurz Bescheid, ob noch etwas fehlt. Vielen Dank für Ihre Hilfe!\n\nMit freundlichen Grüßen\nLeila Mansour",
        modelB2: "Betreff: Nachreichung fehlender Unterlagen – Ausbildungsstart 01.10. (Leila Mansour)\n\nSehr geehrte Frau Kaya,\n\nvielen Dank für Ihre freundliche Rückmeldung vom Montag und die schnelle Bearbeitung meiner Bewerbung.\n\nWie gewünscht reiche ich Ihnen hiermit die noch fehlenden Nachweise nach: Im Anhang finden Sie mein aktuelles B2-Sprachzertifikat sowie die ärztliche Bescheinigung über meinen Masernschutz übersichtlich benannt als PDF-Dateien.\n\nSollten Sie darüber hinaus noch weitere Unterlagen benötigen, stehe ich Ihnen selbstverständlich jederzeit zur Verfügung. Vielen Dank im Voraus für eine kurze Eingangsbestätigung.\n\nMit freundlichen Grüßen\nLeila Mansour",
        mistakes: [
          { wrong: "Hier sind die Sachen.", right: "Im Anhang finden Sie mein B2-Sprachzertifikat sowie den Masernschutznachweis.", reason: "Unklare Bezeichnungen wie „Sachen“ wirken unprofessionell." },
          { wrong: "Dateinamen wie IMG_4821.jpg", right: "2026_Mansour_B2_Zertifikat.pdf", reason: "Ordentliche PDF-Dateinamen erleichtern der Personalabteilung die Arbeit." }
        ]
      },
      {
        id: "wr-05",
        title: "Nachfass-Nachricht nach dem Vorstellungsgespräch",
        cat: "Nachfass-Nachricht",
        level: "B2",
        scenario: "Vor zehn Tagen hattest du ein sehr gutes Vorstellungsgespräch. Die Pflegedienstleitung wollte sich „Ende letzter Woche“ melden, aber du hast noch keine Antwort erhalten. Frage höflich nach dem Stand.",
        requiredPoints: [
          "Dank für das angenehme Gespräch und Bezug auf das Datum",
          "Bestätigung deines weiterhin großen Interesses",
          "Höfliche, geduldige Frage nach dem aktuellen Stand",
          "Kein Druck, keine Ungeduld + formelle Grußformel"
        ],
        phrases: [
          { de: "nochmals herzlichen Dank für das angenehme Gespräch am…", en: "thank you again warmly for the pleasant conversation on…" },
          { de: "ich möchte mich höflich nach dem aktuellen Stand erkundigen", en: "I would like to politely inquire about the current status" },
          { de: "mein Interesse an der Ausbildung in Ihrem Haus hat sich weiter bestärkt", en: "my interest in the training at your facility has been further strengthened" }
        ],
        checks: [
          { label: "Dank für das Gespräch", pattern: "danke|dank.*gespräch|angenehme.*gespräch", tip: "Knüpfen Sie positiv an das Vorstellungsgespräch an." },
          { label: "Höfliche Status-Frage", pattern: "aktuellen stand|erkundigen|rückmeldung|entscheidung", tip: "Fragen Sie freundlich und ohne Druck nach dem Stand des Auswahlverfahrens." },
          { label: "Weiterhin starkes Interesse", pattern: "weiterhin|interesse|sehr gerne|freue mich", tip: "Zeigen Sie, dass Sie sich weiterhin sehr für die Stelle begeistern." },
          { label: "Formelle Grußformel", pattern: "mit freundlichen grüßen", tip: "Schließen Sie formell mit vollem Namen ab." }
        ],
        modelB1: "Betreff: Nachfrage nach dem Vorstellungsgespräch am 12. Mai\n\nSehr geehrte Frau Weber,\n\nvielen Dank noch einmal für das freundliche Gespräch am 12. Mai. Es hat mir sehr gut gefallen und ich habe weiterhin großes Interesse an der Ausbildung in Ihrem Klinikum.\n\nIch möchte mich höflich nach dem aktuellen Stand erkundigen. Über eine kurze Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nKarim Haddad",
        modelB2: "Betreff: Freundliche Nachfrage zum Stand meiner Bewerbung – Gespräch am 12.05.\n\nSehr geehrte Frau Weber,\n\nnochmals herzlichen Dank für das angenehme und offene Vorstellungsgespräch am 12. Mai. Die Einblicke in die Stationen und das Konzept der Praxisanleitung haben mein Interesse an einer Ausbildung in Ihrem Klinikum weiter bestärkt.\n\nDa bisher noch keine Nachricht bei mir eingegangen ist, möchte ich mich höflich nach dem aktuellen Stand des Auswahlverfahrens erkundigen. Selbstverständlich habe ich Verständnis dafür, dass die Entscheidung manchmal etwas mehr Zeit in Anspruch nimmt. Falls Sie noch weitere Informationen benötigen, melde ich mich gerne umgehend.\n\nMit freundlichen Grüßen\nKarim Haddad",
        mistakes: [
          { wrong: "Warum antworten Sie nicht? Ich brauche sofort eine Antwort!", right: "Ich möchte mich höflich nach dem aktuellen Stand des Auswahlverfahrens erkundigen.", reason: "Druck und Vorwürfe schaden Ihrem professionellen Eindruck sofort." },
          { wrong: "Jeden Tag eine neue E-Mail schicken.", right: "Einmal höflich nach einigen Tagen über dem genannten Termin nachfragen.", reason: "Geduld und Timing gehören zu guter Kommunikation." }
        ]
      },
      {
        id: "wr-06",
        title: "Schriftliche Krankmeldung an Station & Pflegeschule",
        cat: "Krankmeldung & Abwesenheit",
        level: "B1",
        scenario: "Du bist während eines Theorieblocks erkrankt und kannst heute nicht in die Pflegeschule kommen. Nach dem Telefonat auf Station schreibst du dem Schulsekretariat und deiner Praxisanleitung eine kurze, klare E-Mail.",
        requiredPoints: [
          "Klare Information, dass du heute arbeitsunfähig/krank bist",
          "Keine detaillierten medizinischen Diagnosen nennen",
          "Hinweis auf Arztbesuch und eAU / voraussichtliche Dauer",
          "Hinweis, dass beide Seiten (Schule & Träger) informiert sind"
        ],
        phrases: [
          { de: "leider muss ich mich für heute krankmelden", en: "unfortunately I have to call in sick for today" },
          { de: "meine voraussichtliche Abwesenheit dauert bis…", en: "my expected absence lasts until…" },
          { de: "die elektronische Arbeitsunfähigkeitsbescheinigung (eAU) liegt ab heute vor", en: "the electronic sick note (eAU) is available starting today" }
        ],
        checks: [
          { label: "Formelle Anrede", pattern: "sehr geehrte|guten tag", tip: "Grüßen Sie das Sekretariat oder die Leitung höflich." },
          { label: "Klare Krankmeldung", pattern: "krankmelden|krank|arbeitsunfähig|nicht teilnehmen", tip: "Sagen Sie im ersten Satz klar, dass Sie heute aus gesundheitlichen Gründen fehlen." },
          { label: "Arztbesuch / eAU oder Dauer", pattern: "arzt|eau|bescheinigung|voraussichtlich|krankschreibung", tip: "Geben Sie an, wann Sie zum Arzt gehen und wie lange Sie voraussichtlich ausfallen." },
          { label: "Grußformel", pattern: "mit freundlichen grüßen|freundliche grüße", tip: "Beenden Sie die Nachricht sauber mit Grußformel und Kurs/Station." }
        ],
        modelB1: "Betreff: Krankmeldung – Kurs P26A – Amira Yusuf\n\nSehr geehrte Damen und Herren,\n\nleider bin ich krank und kann heute nicht am Unterricht teilnehmen. Ich gehe heute Vormittag zum Arzt und informiere Sie danach über die Dauer der Krankschreibung (eAU). Meinen Ausbildungsbetrieb habe ich ebenfalls bereits informiert.\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAmira Yusuf",
        modelB2: "Betreff: Krankmeldung für den 14.10. – Kurs P26A (Amira Yusuf)\n\nSehr geehrte Damen und Herren,\n\nleider muss ich mich aus gesundheitlichen Gründen für den heutigen Unterrichtstag krankmelden. Ich habe heute um 10:00 Uhr einen Termin in meiner Hausarztpraxis und werde Ihnen umgehend mitteilen, für welchen Zeitraum eine Arbeitsunfähigkeitsbescheinigung (eAU) ausgestellt wird.\n\nDen Praxisträger bzw. meine Station habe ich ebenfalls bereits telefonisch informiert. Die verpassten Unterrichtsinhalte werde ich nach meiner Rückkehr selbstständig nachholen.\n\nMit freundlichen Grüßen\nAmira Yusuf (Kurs P26A)",
        mistakes: [
          { wrong: "Ich habe starken Durchfall und musste mich fünfmal übergeben.", right: "Ich muss mich aus gesundheitlichen Gründen für heute krankmelden.", reason: "Intime Diagnosen und Details gehen den Arbeitgeber aus Datenschutzgründen nichts an." },
          { wrong: "Nur der Schule schreiben und die Station vergessen.", right: "Sowohl die Pflegeschule als auch den Praxisträger rechtzeitig informieren.", reason: "Beide Stellen müssen über Abwesenheiten Bescheid wissen." }
        ]
      },
      {
        id: "wr-07",
        title: "Fragen an die Pflegeschule zum Blockunterricht",
        cat: "Fragen an die Pflegeschule",
        level: "B2",
        scenario: "Vor dem Start deines ersten Theorieblocks hast du drei konkrete Fragen an die Klassenleitung: zu benötigten Büchern, zur Lernplattform und zur Sprach-Lerngruppe.",
        requiredPoints: [
          "Freundlicher Bezug auf deinen Kurs und Ausbildungsstart",
          "Klar strukturierte Fragen (z. B. 1., 2., 3. oder Aufzählung)",
          "Kein fordernder Ton, sondern höfliche Bitten",
          "Dank im Voraus und formelle Grußformel"
        ],
        phrases: [
          { de: "vor Beginn des ersten Theorieblocks hätte ich noch einige kurze Fragen", en: "before the start of the first theory block I have a few brief questions" },
          { de: "könnten Sie mir kurz mitteilen, ob…?", en: "could you briefly let me know whether…?" },
          { de: "vielen Dank im Voraus für Ihre Unterstützung", en: "thank you in advance for your support" }
        ],
        checks: [
          { label: "Formelle Anrede", pattern: "sehr geehrte|guten tag", tip: "Sprechen Sie die Lehrkraft oder das Sekretariat formell an." },
          { label: "Bezug zur Pflegeschule / Theorieblock", pattern: "theorieblock|unterricht|pflegeschule|kurs|lehrbuch", tip: "Erklären Sie kurz, um welchen Kurs oder Block es geht." },
          { label: "Konkrete Frageformulierungen", pattern: "könnten sie|möchte ich fragen|hätte ich|wäre es|frage|\\?", tip: "Stellen Sie mindestens zwei klare, höfliche Fragen." },
          { label: "Dank & Grußformel", pattern: "mit freundlichen grüßen|vielen dank", tip: "Bedanken Sie sich im Voraus und schließen Sie mit Ihrem Namen." }
        ],
        modelB1: "Betreff: Kurze Fragen vor dem Start – Kurs P26A\n\nSehr geehrter Herr Hartmann,\n\nich freue mich schon sehr auf den Start in der Pflegeschule. Vor dem ersten Theorieblock habe ich drei kurze Fragen:\n1. Welche Bücher muss ich vorab kaufen?\n2. Wann bekomme ich die Zugangsdaten für die Lernplattform?\n3. Wie kann ich mich für die Lerngruppe ‚Deutsch für die Pflege‘ anmelden?\n\nVielen Dank im Voraus für Ihre Antwort!\n\nMit freundlichen Grüßen\nHannah Bauer",
        modelB2: "Betreff: Rückfragen zum ersten Theorieblock – Kurs P26A\n\nSehr geehrter Herr Hartmann,\n\nmit großer Vorfreude blicke ich auf den Beginn meines ersten Theorieblocks am 1. Oktober. Damit ich gut vorbereitet starten kann, hätte ich noch drei kurze Fragen:\n\n1. Werden die benötigten Fachbücher von der Schule gestellt, oder erhalten wir in der Einführungswoche eine Literaturliste?\n2. Ab wann und über welchen Weg erhalte ich meine Zugangsdaten für die digitale Lernplattform?\n3. Ist für die kostenlose Lerngruppe ‚Deutsch für die Pflege‘ eine vorherige Anmeldung erforderlich?\n\nVielen Dank im Voraus für Ihre Mühe und eine kurze Rückmeldung. Ich wünsche Ihnen eine angenehme Woche.\n\nMit freundlichen Grüßen\nHannah Bauer (Kurs P26A)",
        mistakes: [
          { wrong: "Schicken Sie mir Bücherliste und Passwort sofort.", right: "Könnten Sie mir kurz mitteilen, wann ich die Literaturliste und Zugangsdaten erhalte?", reason: "Höfliche Fragen wirken kollegial und respektvoll." },
          { wrong: "Einen langen Absatz ohne Struktur schreiben.", right: "Drei nummerierte Fragen kurz und übersichtlich gliedern.", reason: "Nummerierte Punkte lassen sich im Schulbüro viel schneller beantworten." }
        ]
      },
      {
        id: "wr-08",
        title: "Kurzbericht & sachliche Pflegedokumentation nach Beinahe-Sturz",
        cat: "Kurzbericht & Pflegedokumentation",
        level: "B2+",
        scenario: "Du warst im Spätdienst um 17:20 Uhr dabei, als Herr König (Zimmer 209, anonymisiert als ‚Bew. Hr. K.‘) im Flur ohne Rollator und in Socken beinahe ausgerutscht ist. Du hast ihn aufgefangen; er hat keine Schmerzen und ist unverletzt. Schreibe einen kurzen, sachlichen Pflegebericht.",
        requiredPoints: [
          "Datum/Uhrzeit und neutrale Beobachtung ohne Schuldzuweisung",
          "Konkreter Zustand & Vitalzeichen/Schmerzabfrage nach dem Ereignis",
          "Ergriffene Sofortmaßnahmen (z. B. Schuhe, Rollator, Begleitung)",
          "Information an zuständige Pflegefachkraft / Praxisanleitung"
        ],
        phrases: [
          { de: "klagt über keine Schmerzen / gibt NRS 0/10 an", en: "reports no pain / states NRS 0/10" },
          { de: "äußerlich keine Verletzungen erkennbar", en: "no external injuries visible" },
          { de: "zuständige Pflegefachkraft umgehend informiert", en: "responsible registered nurse informed immediately" }
        ],
        checks: [
          { label: "Uhrzeit angegeben", pattern: "\\d{1,2}[:.]\\d{2}|17:20|uhr", tip: "Eine Dokumentation braucht immer eine genaue Uhrzeit." },
          { label: "Beobachtung & Hilfsmittel", pattern: "rollator|socken|ausgerutscht|beinahe|flur", tip: "Beschreiben Sie sachlich, was passiert ist und welche Situation vorlag." },
          { label: "Zustand / Schmerz / Verletzung geprüft", pattern: "unverletzt|keine verletzung|schmerz|nrs|rr|blutdruck", tip: "Halten Sie fest, ob Schmerzen, Verletzungen oder Auffälligkeiten vorlagen." },
          { label: "Maßnahme & Meldung an Fachkraft", pattern: "informiert|fachkraft|praxisanleitung|begleitet|pflegeplanung|sturzprophylaxe", tip: "Notieren Sie, was Sie getan haben und wen Sie informiert haben." }
        ],
        modelB1: "17:20 Uhr, Spätdienst: Bew. Hr. K. (Zi. 209) wollte ohne Rollator und nur in Socken über den Flur zur Toilette gehen und ist dabei beinahe ausgerutscht. Ich habe ihn rechtzeitig am Arm gestützt. Er war orientiert, unverletzt und gab keine Schmerzen an. Ich habe ihn zurück ins Zimmer begleitet, feste Schuhe angezogen und den Rollator neben das Bett gestellt. Die zuständige Pflegefachkraft Fr. Schulz wurde sofort informiert.",
        modelB2: "17:20 Uhr, Spätdienst (Zi. 209, Hr. K.): Beim Gang vom Zimmer Richtung Toilette war Bew. ohne Rollator und in dünnen Socken unterwegs und rutschte auf dem Flurboden beinahe aus. Sofortiges Stützen am Oberarm verhinderte einen Sturz. Bew. ist wach, orientiert, äußerlich unverletzt und gibt keine Schmerzen an (NRS 0/10). RR sitzend 126/78 mmHg, Puls 78/min. Zurückbegleitung ins Zimmer, Anziehen geschlossener Schuhe, Rollator griffbereit neben dem Bett positioniert. Verantwortliche Pflegefachkraft Fr. Schulz wurde umgehend mündlich informiert; Prüfung/Anpassung der Sturzprophylaxe und Rücksprache mit Angehörigen wegen rutschfester Hausschuhe eingeleitet.",
        mistakes: [
          { wrong: "Hr. K. war wieder total unvernünftig und hat nicht gehört.", right: "Bew. war ohne Rollator und in dünnen Socken unterwegs und rutschte beinahe aus.", reason: "Persönliche Bewertungen („unvernünftig“) sind unprofessionell und gehören nie in eine Akte." },
          { wrong: "Kein Problem, nichts passiert, nicht dokumentiert.", right: "Uhrzeit, Ablauf, Zustand (unverletzt, NRS 0/10), Maßnahme und Meldung festhalten.", reason: "Auch ein Beinahe-Sturz liefert wichtige Hinweise für die Sturzprophylaxe." },
          { wrong: "Irgendwann abends fast gefallen.", right: "17:20 Uhr, Spätdienst: präzise Zeit, Ort und gemessene Werte.", reason: "Unklare Zeitangaben machen Berichte nicht nachvollziehbar." }
        ]
      }
    ]
  };
})();
