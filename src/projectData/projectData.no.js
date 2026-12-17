// Norwegian (bokmål) texts for the projects, keyed by project id.
// Anything missing here falls back to the English text in projectData.js.
const sharedReactFeatures = [
  "Komponenter",
  "Props",
  "useState",
  "Sideeffekter",
  "Betinget rendering",
  "Hendelseshåndtering",
  "Interaktive UI-elementer",
];

export const projectDataNo = {
  javascript_frameworks: {
    description:
      "Laget en responsiv nettbutikk med React og Noroffs Online Shop API. Appen henter og viser produkter med sanntidssøk, slik at brukerne raskt finner det de leter etter. Hvert produkt har sin egen side med detaljert informasjon, som viser dynamisk ruting og komponentbasert arkitektur.",
    features: [
      "Vis produkter",
      "Legg til vare",
      "Slett vare",
      "Søkefunksjon",
      "Handlekurvlogikk",
      "Betinget logikk for tilbud",
    ],
    reflections:
      "Da jeg startet dette prosjektet, følte jeg at jeg allerede lå bak, og React var helt nytt for meg. Overraskende nok viste React seg å være lettere å forstå enn mange andre temaer vi har hatt. Å bygge nettbutikken lærte meg om ruting, tilstandshåndtering og API-er. Det var krevende, men givende, og det ga meg mer selvtillit som utvikler.",
  },
  Semester_Project: {
    description: "React-basert SPA med dynamisk ruting og tilstandshåndtering.",
    features: ["Opprett bruker", "Opprett lokalansvarlig"],
    reflections:
      "Selv om jeg viser tre ferdige prosjekter i denne porteføljen, er semesterprosjektet ikke med ennå – selv om det fungerte på et tidspunkt. De siste dagene har jeg slitt med versjonsproblemer knyttet til pakker og byggverktøy, som fikk prosjektet til å slutte å virke og gjorde det vanskelig å ferdigstille i tide. Jeg mistet mye tid på å prøve å løse disse problemene, og jeg tror det synes i denne leveransen. Likevel gjorde jeg mitt beste for å knytte alt sammen og presentere en portefølje som viser fremgangen og innsatsen min.",
  },
  Exam_Project: {
    description:
      "Utviklet en responsiv frontend for Holidaze, en fiktiv plattform for booking av overnatting, bygget på Noroff-skolens API. Brukere kan:",
    features: [
      "Se oppføringer",
      "Booke et sted",
      "Opprette et sted",
      "Slette en booking",
      "Slette et sted",
      "Legge til bruker",
      "Legge til lokalansvarlig",
      "Søke etter steder",
      "Administrere profiler",
    ],
    reflections: `Sammenlignet med tidligere prosjekter følte jeg meg bedre forberedt og mindre på etterskudd da jeg startet eksamensprosjektet Holidaze. Strukturert planlegging med Kanban og prototyping i Figma hjalp meg med å holde orden og en tydelig arbeidsflyt.

Teknisk brukte jeg React til å bygge et dynamisk og responsivt brukergrensesnitt, med betinget ruting og tilstandshåndtering basert på brukerroller (besøkende, kunde, lokalansvarlig). Jeg integrerte Holidaze-API-et grundig for oppføringer, bookinger og innlogging, og jobbet med asynkron datahenting og god håndtering av feiltilstander.

Jeg implementerte full CRUD-funksjonalitet for både kunder og lokalansvarlige – det var første gang jeg brukte rollebasert logikk på dette nivået i et frontendprosjekt. Det var givende å se alt fungere fra start til slutt mot API-et, og det ga meg mer trygghet på å håndtere logikk fra virkelige applikasjoner.

Til styling brukte jeg CSS Modules for avgrensede, vedlikeholdbare stiler, og jeg la vekt på universell utforming. Responsivt design var en prioritet hele veien. Å publisere applikasjonen på Netlify ga meg også erfaring med statisk hosting og CI/CD-flyt.

I tillegg laget jeg et enkelt søkefilter for første gang. Selv om det var enkelt, hjalp det meg å forstå utfordringene med filtrering og søk i frontend-apper, og viste hvor mye dybde det er i dette – særlig rundt sortering, kombinerte filtre og ytelse. Det er et område jeg absolutt vil utforske mer.

Alt i alt hjalp prosjektet meg å se hvor mye jeg har lært, og hvor mye mer det er å sette seg inn i. Det føltes som et vendepunkt der jeg begynte å bruke det jeg har lært med mer selvtillit, og så det store bildet i frontendutvikling.`,
  },
  ReactCourse: {
    description:
      "Dette prosjektet er en app for stillingsannonser som jeg bygde under et React-kurs. Merk at backend-serveren på Render kan bruke rundt 20 sekunder på å starte opp :). Det er en fullstack-applikasjon der brukerne kan:",
    features: [
      "Se en liste over stillingsannonser",
      "Legge til nye stillinger",
      "Redigere eksisterende stillinger",
      "Slette stillinger",
      "Se detaljer for hver stilling",
    ],
    reflections: `Dette prosjektet fra React-kurset var min første introduksjon til å sette opp en backend-server. For første gang publiserte jeg en JSON-server på Render, en gratis skytjeneste. Oppsettet var ganske enkelt, men krevde litt feilsøking, særlig rundt å binde verten til 0.0.0.0 og håndtere miljøvariabler som PORT.

Erfaringen ga meg en grunnleggende forståelse av hvordan man publiserer backend-tjenester og kobler dem til en React-frontend. Render har et gratisnivå som er utmerket for læring og testing, men kvaliteten gjenspeiler prisen. Det var tidvis kaldstarter, 502 Bad Gateway-feil og ujevne svartider, noe som lærte meg å feilsøke publiseringsproblemer og planlegge for nedetid i produksjon.

Alt i alt hjalp denne delen av kurset meg å bygge bro mellom frontendutvikling og fullstack-publisering, og ga meg trygghet til å jobbe med hostede API-er og tjenester utover det lokale miljøet.`,
  },
  Endgame: {
    description:
      "Assembly: Endgame er et ordgjettespill (som Hangman) der spilleren prøver å gjette et skjult ord ved å velge bokstaver. Appen holder styr på riktige og feil gjetninger, oppdaterer ordet som vises fortløpende og håndterer når spillet er over (seier eller tap). Gjennom prosjektet øver man på React-konsepter som:",
    features: sharedReactFeatures,
    reflections:
      "Arbeidet med Assembly: Endgame ga meg bedre forståelse av tilstand og betinget rendering i React. Jeg lærte å håndtere brukerinput, følge spillets fremgang og oppdatere grensesnittet dynamisk basert på riktige og feil gjetninger. Prosjektet styrket også problemløsningsevnene mine gjennom spillogikk som seier og tap. Alt i alt ga det meg mer selvtillit til å bygge interaktive React-applikasjoner.",
  },
  Vendorform: {
    description:
      "Dette leverandørskjemaet er laget for at bedrifter skal kunne vurdere leverandører og produktene deres. Prosjektet ble bygget ved hjelp av Claude AI.",
    features: sharedReactFeatures,
    reflections:
      "En sentral funksjon er den automatiske vektede poengberegningen, som regner ut leverandørens totale poengsum av 100 og gir et prestasjonsnivå fra A (partner) til D (i faresonen) basert på resultatet.",
  },
  Hjerterom: {
    description:
      "Nettside i drift for Hjerterom, en ekte bruktbutikk og møteplass i Bergen som gir donerte ting et nytt liv. Den har sin egen backend: et Sanity CMS der butikkens ansatte selv legger inn varer, arrangementer og nyheter, uten en utvikler. Jeg satte også opp butikkens eget domene og flere profesjonelle e-postadresser gjennom Domene.no. Besøkende kan se varene som er til salgs, kjøpe eller reservere dem, se kommende arrangementer og nyheter fra butikken, og finne ut hvordan de kan bli frivillige.",
    features: [
      "Varekatalog med kategorifiltre",
      "Kjøp eller reserver varer",
      "Arrangementer og nyheter fra butikken",
      "Innhold styrt i Sanity CMS",
      "Sider for frivillige og samarbeidspartnere",
      "Kontaktside med kart",
      "Eget domene med profesjonelle e-postadresser (Domene.no)",
    ],
    // reflections: not written yet, so the English TODO shows for now
  },
};
