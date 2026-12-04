/*
  Språk: norsk (standard) eller engelsk.
  Teksten i koden er norsk og brukes som nøkkel. t("Tid igjen: {s} sek", { s: 42 })
  gir den engelske utgaven når engelsk er valgt. Faste tekster i index.html
  oversettes av applyLanguage(). Valget huskes i nettleseren.
*/

const LANGUAGE_KEY = "jeopardyLanguage";

const ENGLISH = {
  // Forside og innlogging
  "Lag spill": "Create game",
  "Bli med på spill": "Join game",
  "Skriv inn passordet for å lage et spill.": "Enter the password to create a game.",
  "Passord": "Password",
  "Fortsett": "Continue",
  "Tilbake til forsiden": "Back to the front page",
  "Skriv inn passordet.": "Enter the password.",
  "Sjekker …": "Checking …",
  "Fikk ikke kontakt med serveren. Prøv igjen.": "Could not reach the server. Try again.",
  "Feil passord.": "Wrong password.",

  // Bli med
  "Skriv inn den firesifrede koden du fikk av spillverten.": "Enter the four-digit code you got from the host.",
  "Firesifret spillkode": "Four-digit game code",
  "Bli med": "Join",
  "Skriv inn en gyldig firesifret kode.": "Enter a valid four-digit code.",
  "Fant ikke et aktivt spill med denne koden.": "Could not find an active game with this code.",
  "Spillet har ingen lag ennå.": "The game has no teams yet.",
  "Kunne ikke koble til spillet. Prøv igjen.": "Could not connect to the game. Try again.",
  "Spillet finnes ikke lenger eller er avsluttet.": "The game no longer exists or has ended.",
  "Velg hvordan du vil bli med": "Choose how you want to join",
  "Du er koblet til spill": "You are connected to game",
  "Den røde knappen": "The red button",
  "Spilloversikt": "Game overview",
  "Tilbake": "Back",

  // Den røde knappen
  "Velg hvilket lag du er med på.": "Choose which team you are on.",
  "Velg laget ditt": "Choose your team",
  "Velg lag...": "Choose team...",
  "Klar?": "Ready?",
  "Knappen låses opp når spørsmålets 60 sekunder har gått. Etter hvert trykk er den låst for alle i 20 sekunder.":
    "The button unlocks when the question's 60 seconds are up. After each press it is locked for everyone for 20 seconds.",
  "Spillkode:": "Game code:",
  "Lag: {team}": "Team: {team}",
  "TRYKK!": "PRESS!",
  "VENT": "WAIT",
  "Venter på at spillverten åpner et spørsmål.": "Waiting for the host to open a question.",
  "Sender …": "Sending …",
  "For sent – et annet lag rakk å trykke først.": "Too late – another team pressed first.",
  "Kunne ikke sende. Trykk på nytt.": "Could not send. Press again.",
  "Kunne ikke hente spørsmålsstatus.": "Could not fetch the question status.",
  "Førstemann! Laget ditt ble nummer {n}.": "First to press! Your team came in number {n}.",
  "Førstemann! Trykk så fort du kan!": "First to press! Press as fast as you can!",
  "Knappen er låst – åpner om {s} sekunder.": "The button is locked – opens in {s} seconds.",
  "Registrert! Dere har ordet. Knappen åpner igjen om {s} sek.":
    "Registered! You have the floor. The button opens again in {s} sec.",
  "{team} trykket – knappen åpner igjen om {s} sek.": "{team} pressed – the button opens again in {s} sec.",
  "Knappen er åpen igjen – trykk nå!": "The button is open again – press now!",
  "Knappen er åpen – trykk nå!": "The button is open – press now!",

  // Spilloversikt
  "Scan for å bli med": "Scan to join",
  "Tilbake til valgene": "Back to the choices",
  "Regler": "Rules",
  "Åpne kameraet på mobilen og scan koden.": "Open the camera on your phone and scan the code.",
  "QR-kode for å bli med": "QR code to join",
  "Lukk": "Close",

  // Spørsmål
  "{category} - {value} poeng": "{category} - {value} points",
  "Spørsmål": "Question",
  "Svar: {answer}": "Answer: {answer}",
  "Bilde til spørsmålet": "Image for the question",
  "🔍 Trykk på bildet for å forstørre": "🔍 Tap the image to enlarge",
  "Tid igjen: 60 sek": "Time left: 60 sec",
  "Tid igjen: {s} sek": "Time left: {s} sec",
  "{team} har ordet: {s} sek": "{team} has the floor: {s} sec",
  "Den røde knappen er åpen!": "The red button is open!",
  "Resultatet vises her når den røde knappen åpner.": "The result is shown here when the red button opens.",
  "Den røde knappen er fortsatt låst.": "The red button is still locked.",
  "Knappen er åpen igjen – venter på neste trykk …": "The button is open again – waiting for the next press …",
  "Knappen er åpen – venter på første trykk …": "The button is open – waiting for the first press …",
  "🏆 {team} trykket først!": "🏆 {team} pressed first!",
  "🏆 {team} trykket!": "🏆 {team} pressed!",
  "{t} sekunder etter at knappen åpnet · åpner igjen om {s} sek":
    "{t} seconds after the button opened · opens again in {s} sec",
  "Spørsmålet styres av spillverten.": "The question is controlled by the host.",
  "Forstørret bilde": "Enlarged image",
  "Forstørret bilde til spørsmålet": "Enlarged image for the question",
  "Lukk forstørret bilde": "Close enlarged image",
  "Trykk eller knip for å zoome inn og ut": "Tap or pinch to zoom in and out",

  // Spesialrunder
  "Ekstraordinær stemming!": "Extraordinary vote!",
  "Førstemann!": "First to press!",
  "SKÅL!": "CHEERS!",
  "Rekkefølge:": "Order:",
  "Den røde knappen er åpen – trykk!": "The red button is open – press!",

  // Regler
  "📋 Spilleregler": "📋 Game rules",
  "Ingen regler er lagt inn.": "No rules have been added.",
  "Mål": "Goal",
  "Få så mange poeng som mulig ved å svare riktig på spørsmål.":
    "Get as many points as possible by answering questions correctly.",
  "60 sekunders tenketid": "60 seconds to think",
  "Alle lag kan diskutere spørsmålet i 60 sekunder. Den røde knappen er låst fram til tiden er ute.":
    "All teams can discuss the question for 60 seconds. The red button is locked until the time is up.",
  "Førstemann til knappen": "First to the button",
  "Etter 60 sekunder får laget som trykker først på den røde knappen, svare. Knappen låses da for alle i 20 sekunder mens laget svarer.":
    "After 60 seconds, the team that presses the red button first gets to answer. The button is then locked for everyone for 20 seconds while the team answers.",
  "Neste lag får sjansen": "The next team gets a chance",
  "Hvis laget svarer feil, åpner knappen igjen etter de 20 sekundene, og laget som trykker først da, får svare. Slik fortsetter det til spillverten lukker spørsmålet.":
    "If the team answers wrong, the button opens again after the 20 seconds, and the team that presses first then gets to answer. This continues until the host closes the question.",
  "Én svarkarantene": "One answer quarantine",
  "Et lag som svarer feil, får én svarkarantene og kan ikke svare på neste svarmulighet i samme spørsmål.":
    "A team that answers wrong gets one answer quarantine and cannot take the next chance to answer on the same question.",
  "Kun ett svar": "Only one answer",
  "Når laget har gitt sitt endelige svar, kan det ikke endres etter at spillverten har vurdert det.":
    "Once the team has given its final answer, it cannot be changed after the host has judged it.",
  "Rimelig svartid": "Reasonable answer time",
  "Laget som får ordet, må svare innen rimelig tid. Spillverten kan sende turen videre hvis laget bruker for lang tid.":
    "The team that gets the floor must answer within a reasonable time. The host can pass the turn on if the team takes too long.",
  "Ingen hjelpemidler": "No aids",
  "Mobil, nettsøk, KI og andre hjelpemidler er ikke tillatt med mindre spillverten sier noe annet.":
    "Phones, web searches, AI and other aids are not allowed unless the host says otherwise.",
  "Ikke vær en bitch": "Don't be a bitch",
  "Vis respekt, ikke ødelegg for andre lag, ikke rop ut svar og ikke krangle med spillverten og generelt: Ikke vær en bitch.":
    "Show respect, don't ruin it for other teams, don't shout out answers and don't argue with the host, and in general: Don't be a bitch.",
  "Spillverten bestemmer": "The host decides",
  "Spillvertens vurdering av svar, trykkerekkefølge og poeng er endelig.":
    "The host's judgement of answers, press order and points is final.",
  "Minuspoeng": "Minus points",
  "Regelbrudd, juks, forstyrrelser eller dårlig oppførsel kan gi minuspoeng. Spillverten bestemmer hvor mange.":
    "Breaking the rules, cheating, disruptions or bad behaviour can give minus points. The host decides how many.",
  "Poeng": "Points",
  "Riktig svar gir spørsmålets poengverdi. Feil svar kan gi null eller minuspoeng etter spillvertens vurdering.":
    "A correct answer gives the question's point value. A wrong answer can give zero or minus points at the host's discretion.",
  "Ha det gøy": "Have fun",
  "Konkurrer hardt, men vær grei med de andre spillerne.": "Compete hard, but be nice to the other players.",
  "Ikke si i mot": "Don't talk back",
  "Dersom du sier imot spillederen, kan du bli trukket poeng, helt opp til 300 minuspoeng.":
    "If you talk back to the host, you can lose points, up to 300 minus points.",
  "MØ!-bonus": "MØ! bonus",
  "Hvis du roper «MØ!» av full hals, får du 200 ekstra poeng.":
    "If you shout “MØ!” at the top of your lungs, you get 200 extra points.",
  "Isak-regelen": "The Isak rule",
  "Dersom Isak gjør det vanskelig for spillmesteren mens reglene forklares, vil laget hans bli holdt ansvarlig. De vil kunne få minuspoeng, måtte stå over neste oppgave og/eller chugge en liter øl, fordelt innad i laget.":
    "If Isak makes things difficult for the game master while the rules are being explained, his team will be held responsible. They may get minus points, have to sit out the next task and/or chug a litre of beer, shared within the team.",
  "Bravida reglen": "The Bravida rule",
  "Ansatte i Bravida-konsernet må drikke tre slurker dersom flertallet stemmer ja under en ekstraordinær avstemning":
    "Employees of the Bravida group must drink three sips if the majority votes yes in an extraordinary vote",
  "Dysleksi-regelen": "The dyslexia rule",
  "Dersom en spiller påpeker skrivefeil i spillet, skal spilleren irettesettes av laget sitt og drikke tre slurker.":
    "If a player points out a typo in the game, the player shall be reprimanded by their team and drink three sips.",

  // Standardsettet med spørsmål (egne sett kan få engelsk tekst i redigeringen)
  "Geografi": "Geography",
  "Hva er hovedstaden i Canada?": "What is the capital of Canada?",
  "Hva er hovedstaden i Brasil?": "What is the capital of Brazil?",
  "Brasília": "Brasília",
  "Hvilken hovedstad ligger lengst vest i Europa etter Reykjavik?":
    "Which capital is the westernmost in Europe after Reykjavik?",
  "Lisboa": "Lisbon",
  "Knytt Finland til Scotland, mist antall land": "Connect Finland to Scotland, fewest number of countries",
  "Sverige - Danmark - Tyskland - Frankrike - England": "Sweden - Denmark - Germany - France - England",
  "Hvis du flyr rett sør fra Oslo, hvilket land kommer du til sist før Antarktis?":
    "If you fly straight south from Oslo, which country do you reach last before Antarctica?",
  "Sport": "Sports",
  "Hvilken sport spiller man i Wimbledon?": "Which sport is played at Wimbledon?",
  "Hvor mange ringer er det i OL-logoen?": "How many rings are there in the Olympic logo?",
  "Hvilken bokser var kjent som “The Greatest”?": "Which boxer was known as “The Greatest”?",
  "I hvilken idrett konkurrerer man i øvelsene støt og rykk?":
    "In which sport do athletes compete in the clean and jerk and the snatch?",
  "Vektløfting": "Weightlifting",
  "Sorter fra færrest til flest spillere på banen: fotball, håndball, hockey, basketball":
    "Sort from fewest to most players on the field: football, handball, ice hockey, basketball",
  "Basketball, hockey, håndball, fotball": "Basketball, ice hockey, handball, football",
  "Kontor": "Office",
  "Hva heter Microsofts samarbeidsverktøy for chat og møter?":
    "What is the name of Microsoft's collaboration tool for chat and meetings?",
  "Hva står KPI for?": "What does KPI stand for?",
  "Hva heter selskapet Michael Scott jobber i?": "What is the name of the company Michael Scott works for?",
  "Hva står CC for i mail-sammenheng?": "What does CC stand for in emails?",
  "Hva står PDF for?": "What does PDF stand for?",
  "Blandet": "Mixed",
  "Hva kalles frosset vann?": "What is frozen water called?",
  "Is": "Ice",
  "Hvilken planet er nærmest solen?": "Which planet is closest to the sun?",
  "Merkur": "Mercury",
  "Hva er Norges nasjonalfugl?": "What is Norway's national bird?",
  "Fossekall": "The white-throated dipper",
  "Hvem regisserte filmen Titanic fra 1997?": "Who directed the 1997 film Titanic?",
  "Hvilket år kom den første iPhone?": "In which year did the first iPhone come out?",
  "Gåter": "Riddles",
  "Hva blir våtere og våtere jo mer det tørker?": "What gets wetter and wetter the more it dries?",
  "Et håndkle": "A towel",
  "Hva blir større jo mer du tar bort?": "What gets bigger the more you take away?",
  "Et hull": "A hole",
  "Hva har nøkler, men ingen låser?": "What has keys but no locks?",
  "Et piano": "A piano",
  "Hva har byer, veier og elver, men ingen mennesker, biler eller båter?":
    "What has cities, roads and rivers, but no people, cars or boats?",
  "Et kart": "A map",
  "Hva har flere hjerter, men ingen andre organer?": "What has several hearts but no other organs?",
  "En kortstokk": "A deck of cards"
};

const NORWEGIAN_BY_ENGLISH = new Map(Object.entries(ENGLISH).map(([no, en]) => [en, no]));

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "no";

function t(norwegian, values = {}) {
  const template = currentLanguage === "en" && ENGLISH[norwegian] ? ENGLISH[norwegian] : norwegian;
  return template.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
}

// Tekst spillverten har skrevet: egen engelsk tekst hvis den finnes, ellers ordlisten
// (dekker standardsettet), ellers den norske teksten.
function localized(norwegian, english) {
  if (currentLanguage !== "en") return norwegian;
  return (english && english.trim()) || t(norwegian);
}

// Tallformat for desimaler (komma på norsk, punktum på engelsk).
function numberLocale() {
  return currentLanguage === "en" ? "en-GB" : "no-NO";
}

// Finn den norske nøkkelen til en tekst, uansett hvilket språk den står på nå.
function norwegianKeyFor(text) {
  if (Object.prototype.hasOwnProperty.call(ENGLISH, text)) return text;
  return NORWEGIAN_BY_ENGLISH.get(text) || null;
}

const TRANSLATED_ATTRIBUTES = ["placeholder", "aria-label", "alt", "title"];

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "en" ? "en" : "no";

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    // Innhold fra spillverten (lagnavn, brett, spørsmål, regler) håndteres av koden som lager det.
    acceptNode: node => (node.parentElement?.closest("script, style, [data-no-translate]")
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT)
  });

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.nodeValue.trim();
    if (!text) continue;
    const key = norwegianKeyFor(text);
    if (key) node.nodeValue = node.nodeValue.replace(text, t(key));
  }

  document.body.querySelectorAll(TRANSLATED_ATTRIBUTES.map(name => `[${name}]`).join(",")).forEach(element => {
    TRANSLATED_ATTRIBUTES.forEach(name => {
      const value = element.getAttribute(name);
      const key = value && norwegianKeyFor(value);
      if (key) element.setAttribute(name, t(key));
    });
  });

  const toggle = document.getElementById("languageToggle");
  if (toggle) toggle.textContent = currentLanguage === "en" ? "🇳🇴 Norsk" : "🇬🇧 English";
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "en" ? "no" : "en";
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  applyLanguage();
  renderRules();

  const gamePanel = document.getElementById("gamePanel");
  if (gamePanel && !gamePanel.classList.contains("hidden")) renderBoard();
  if (currentQuestion) renderQuestionTexts();
}
