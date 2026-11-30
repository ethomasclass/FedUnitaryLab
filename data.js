// =====================================================================
// The Centralization Dial: AP Human Geography 4.7 (Unitary vs Federal)
// All lab content lives here so it can be edited without touching app.js
// Dial: 1 = National decree ... 5 = Every region on its own
// ideal: [low, high] range of dial settings that fit the country
// Each option is [headline, practical steps, example rule]
// =====================================================================

const DIAL_LABELS = [
  { n: 1, short: "National decree", long: "The capital decides. Every region does the same thing." },
  { n: 2, short: "National rules, regional enforcement", long: "The capital sets the policy. Regions carry it out." },
  { n: 3, short: "National framework, regional choices", long: "The capital sets minimums. Regions choose within them." },
  { n: 4, short: "Regional lead, national support", long: "Regions decide. The capital offers money and guidance." },
  { n: 5, short: "Every region on its own", long: "No national coordination at all." }
];

const SITUATIONS = [
  {
    id: "pandemic",
    title: "A New Virus Arrives",
    bulletin: "BREAKING: A fast-spreading respiratory virus has been confirmed in three cities. Hospitals in the largest city are filling up, while some rural regions report no cases yet. Leaders must decide who sets the rules on lockdowns, school closures, and masks.",
    options: [
      ["The national government orders the same rules everywhere.",
       "The capital announces one lockdown date, closes every school, and requires masks in every region. National police and health inspectors enforce the rules. Regions cannot loosen or tighten anything on their own.",
       "\"Starting Monday, all schools nationwide close for 3 weeks. Masks are required in every store, bus, and office. Anyone breaking the rules pays a national fine.\""],
      ["National rules, enforced by regional officials.",
       "The capital writes the rules and sets the dates. Regional governors and local police carry them out and send daily case reports back to the national health ministry. Regions can choose how to enforce the rules, but not what the rules are.",
       "\"The Health Ministry orders all restaurants to close at 8 p.m. Each regional governor must post police at major markets and report case numbers to the capital by noon every day.\""],
      ["National minimums; regions can go further.",
       "The capital sets a floor, such as masks in hospitals and limits on large crowds. Regions with many cases can add stricter rules, like closing schools or restaurants. A national agency buys masks and tests and shares them based on need.",
       "\"Nationwide: masks in hospitals and no crowds over 500. Regions with more than 100 new cases a week may also close schools, gyms, or restaurants.\""],
      ["Regions decide; the national government supports them.",
       "Each regional government writes its own rules for schools, businesses, and masks. The capital sends money, test kits, and supplies when regions ask. National scientists give advice, but regions do not have to follow it.",
       "\"The capital will send 2 million test kits to any region that requests them. Each region sets its own rules on schools, masks, and businesses.\""],
      ["Every region on its own.",
       "Each region writes its own rules and buys its own masks, tests, and ventilators. There is no national plan and no shared supplies. Regions may compete with each other for the same equipment.",
       "\"Northern Region closes all schools; Southern Region keeps them open. Each region must buy its own masks and ventilators on the open market.\""]
    ],
    tooCentral: "Regions with few cases were forced to shut down anyway. Local leaders complained that the capital ignored conditions on the ground.",
    tooRegional: "Regions passed conflicting rules and bid against each other for masks and ventilators. The virus crossed regional lines anyway."
  },
  {
    id: "language",
    title: "Which Language in the Classroom?",
    bulletin: "BREAKING: Parents in several regions are demanding that schools teach in their local language. Business leaders warn that students need a shared national language to find jobs anywhere in the country.",
    options: [
      ["One national language and one curriculum everywhere.",
       "Every school teaches only in the national language. The national education ministry writes one curriculum and one set of tests for the whole country. Local languages are not taught in public schools.",
       "\"All classes in every public school must be taught in the national language. The national exam is given only in the national language.\""],
      ["The national language is required; local languages are electives.",
       "All core classes are taught in the national language. Regions may offer their local language as an elective, like a foreign language class. National tests are given only in the national language.",
       "\"Math, science, and history are taught in the national language. Schools may offer the local language for up to 3 hours a week as an elective.\""],
      ["The national language plus a regional language.",
       "Students learn the national language AND a second language chosen by their region. Regions decide how many hours to give each language. National tests check the national language; regional tests check the local one.",
       "\"Every student studies the national language and one regional language from 1st grade on. Each region chooses its own second language.\""],
      ["Regions choose the main language of instruction.",
       "Each region picks the language used for most classes. The national language is still taught as one required subject so students can work anywhere in the country. Regions write their own tests and curriculum.",
       "\"In the Eastern Region, all classes are taught in the regional language. The national language is a required subject for 5 hours a week.\""],
      ["Each region controls its schools completely.",
       "Regions decide the language, the curriculum, and the tests with no national rules at all. A student who moves to another region may have to start over in a new language. There is no national diploma.",
       "\"Each region writes its own school laws. The Western Region bans teaching in the national language, and its diplomas are not accepted in other regions.\""]
    ],
    tooCentral: "Minority-language communities protested that their culture was being erased. Support for regional autonomy grew.",
    tooRegional: "Students who moved between regions fell behind, and the country lost a shared language for jobs and government."
  },
  {
    id: "disaster",
    title: "Disaster in a Remote Region",
    bulletin: "BREAKING: A major earthquake has struck a mountainous region far from the capital. Roads are blocked and thousands are without shelter. Local officials know the terrain, but the national government controls most heavy equipment.",
    options: [
      ["The capital takes full command.",
       "A national emergency headquarters runs everything: rescue teams, supplies, shelters, and rebuilding. Regional officials wait for orders before acting. All aid money flows through the capital.",
       "\"The National Emergency Command takes control of the quake zone. No regional official may move rescue teams or spend aid money without written approval from the capital.\""],
      ["The national agency leads; regional officials follow its orders.",
       "The national disaster agency sends a commander to the region. Regional police, firefighters, and local leaders carry out the commander's plan. The capital pays for most of the response.",
       "\"A national commander will arrive within 24 hours. Regional police and firefighters must report to the commander and follow the national rescue plan.\""],
      ["Shared command between the capital and the region.",
       "National and regional leaders form one joint team and plan together. The region picks where help goes first because it knows the roads and towns. The capital sends heavy equipment, troops, and money.",
       "\"A joint team of 3 national and 3 regional leaders will meet twice a day. The region chooses which villages get help first. The capital sends 40 trucks and 6 helicopters.\""],
      ["The region leads; national help comes when asked.",
       "The regional government runs the rescue and decides where to send teams. When it needs helicopters, troops, or extra money, it asks the capital. National teams then follow the region's plan.",
       "\"The regional governor directs all rescue work. National army units and 50 million in aid will arrive when the governor formally asks for them.\""],
      ["The region handles it alone.",
       "The region uses only its own police, hospitals, and budget. The capital does not send teams, equipment, or money. Other regions may help as neighbors, but only if they choose to.",
       "\"The region must use its own emergency budget and rescue crews. No national troops, equipment, or money will be sent.\""]
    ],
    tooCentral: "Orders from the distant capital arrived slowly and did not match conditions on the ground. Locals felt ignored.",
    tooRegional: "The region ran out of equipment and money. Help from the rest of the country came late."
  },
  {
    id: "defense",
    title: "Troops at the Border",
    bulletin: "BREAKING: Troops from a neighboring country have crossed the border and seized a frontier town. Leaders have hours, not weeks, to respond.",
    options: [
      ["The commander-in-chief directs everything.",
       "The national leader orders the military into action within hours. Every region follows one battle plan and one chain of command. Regions must allow national troops to move freely through their territory.",
       "\"The President orders all armed forces to the border tonight. Every region must open its roads and railways to national troops.\""],
      ["National military leads; regional police help.",
       "The national army fights the invasion. Regional police guard bridges, power plants, and airports under national orders. Regional leaders help with evacuations but do not make military decisions.",
       "\"The national army will defend the border. Regional police must guard all bridges, power plants, and airports under army command.\""],
      ["National military plus regional militias.",
       "The national army and regional volunteer forces both fight. Each regional force has its own commander, and they meet with national generals to coordinate. Decisions take longer because more leaders must agree.",
       "\"The national army and the regional militias will each defend their own sectors. Commanders will meet every 48 hours to coordinate.\""],
      ["Border regions raise their own forces.",
       "The regions closest to the attack recruit and command their own troops. The capital sends money and weapons but does not give orders. Regions far from the border decide for themselves whether to help.",
       "\"The three border regions may recruit and command their own forces. The capital will send funding and weapons but will not give orders.\""],
      ["Each region defends itself.",
       "Every region has its own army and its own plan. There is no national commander. A region that is not under attack may stay out of the fight completely.",
       "\"Each region is responsible for its own defense. Regions not under attack are not required to send any troops.\""]
    ],
    tooCentral: "",
    tooRegional: "Regional forces failed to coordinate, and the invader exploited the gaps between them."
  },
  {
    id: "resources",
    title: "Striking It Rich in One Region",
    bulletin: "BREAKING: Huge oil and gas deposits have been confirmed in a single region. Leaders there say the wealth belongs to the people who live on top of it. Other regions say it belongs to the whole nation.",
    options: [
      ["All revenue goes to the national treasury.",
       "Every dollar from the oil and gas goes to the capital. The national government decides how to spend it across the whole country, on things like roads, schools, and the military. The producing region gets the same share as everyone else.",
       "\"All oil and gas income goes to the national treasury. The national budget decides how it is spent across all regions.\""],
      ["Mostly national, with a small bonus for the producing region.",
       "Most of the money goes to the national treasury. The producing region gets a small extra share, maybe 5 percent, to repair damage from drilling. The capital still makes the big spending decisions.",
       "\"95% of oil income goes to the national treasury. 5% goes to the producing region to repair roads and land damaged by drilling.\""],
      ["A split: a national pool plus a large guaranteed share.",
       "The money is divided by law. A large fixed share, such as 30 percent, goes to the producing region, and the rest goes to a national fund shared by all regions. Neither side can change the split without the other agreeing.",
       "\"By law, 30% of oil income goes to the producing region. 70% goes into a national fund shared by all regions. Changing the split requires both sides to agree.\""],
      ["The region keeps most of it and pays a fee.",
       "The producing region collects the money and controls the oil fields. It pays the capital a yearly fee for national services like defense. The rest of the country gets far less.",
       "\"The producing region controls the oil fields and collects all income. It pays the capital 15% each year for national services like defense.\""],
      ["The region keeps all of it.",
       "The producing region owns the oil and every dollar it earns. It pays nothing to the capital or to other regions. It can spend the money however it wants, including on its own police or army.",
       "\"The producing region owns 100% of its oil. It pays nothing to the capital or to other regions.\""]
    ],
    tooCentral: "The producing region felt robbed. Protests broke out and calls for independence grew louder.",
    tooRegional: "Other regions saw no benefit. Inequality soared and the rich region began acting like its own country."
  },
  {
    id: "law",
    title: "Legal Here, Illegal There?",
    bulletin: "BREAKING: One region wants to make its own criminal laws, legalizing something the rest of the country bans and banning something others allow. Travelers worry they could be arrested just for crossing a regional line.",
    options: [
      ["One national criminal code.",
       "The same laws apply in every region, written by the national legislature. National courts handle all serious crimes. Crossing from one region to another changes nothing.",
       "\"One Criminal Code applies in every region. Possession of alcohol, drugs, or weapons is judged the same way everywhere.\""],
      ["A national code with minor local rules.",
       "All crimes are defined by national law. Regions can only set small local rules, like fines for littering or what time stores must close. A traveler will not be arrested for something legal back home.",
       "\"The national Criminal Code applies everywhere. Regions may only set local rules, such as fines for littering or store closing times.\""],
      ["National law for serious crimes; regions decide some issues.",
       "Crimes like murder and theft follow national law everywhere. Regions can make their own rules on a few issues, such as alcohol, gambling, or drugs. Signs at regional borders warn travelers when the rules change.",
       "\"Theft, assault, and murder follow national law. Regions may decide whether alcohol and gambling are legal within their borders.\""],
      ["Regions write most of their own criminal laws.",
       "Each region writes its own criminal code and runs its own courts. The national government sets only a few limits, such as banning cruel punishments. Something legal in one region can lead to arrest in the next.",
       "\"Each region writes its own Criminal Code. The only national limit: no region may use the death penalty. A drug legal in one region may bring 5 years in prison in the next.\""],
      ["Each region writes all of its own laws.",
       "Regions write every law and run every court with no national limits. Punishments can be very different from region to region. A region could ban things that are a basic right everywhere else.",
       "\"Each region writes all of its own laws and runs its own courts. There are no national limits on what a region can ban or how it punishes crimes.\""]
    ],
    tooCentral: "Regions with different values felt the national law ignored them, and resentment toward the capital grew.",
    tooRegional: "Travelers were arrested for things that were legal one region over. Confusion and unequal treatment spread."
  }
];

// diversity: how strongly regions react to being overruled (multiplies Unity losses)
// actual: the real system, revealed at the end
// spectrum: where the real country sits on the class spectrum (1 to 5)
const COUNTRIES = [
  {
    id: "france",
    name: "France",
    color: "#2f5fa8",
    tagline: "A compact country run from one powerful capital",
    diversity: 0.6,
    facts: [
      { id: "size", label: "Size", text: "About 68 million people on roughly 550,000 sq km of mainland territory, a compact, roughly six-sided shape." },
      { id: "people", label: "People and language", text: "French is the only official language. Small regional identities exist (Brittany, Corsica), but most people share one national culture." },
      { id: "core", label: "Core and periphery", text: "Paris is a primate city: the center of government, money, media, and transportation." },
      { id: "history", label: "History", text: "Power has been concentrated in Paris for centuries. Since Napoleon, prefects appointed by the capital have run each department." },
      { id: "terrain", label: "Terrain", text: "Mostly connected lowlands and river valleys, with mountains (Alps, Pyrenees) along the edges." },
      { id: "tension", label: "Regional tension", text: "Low. A small Corsican nationalist movement exists, but most regions do not seek autonomy." }
    ],
    ideal: { pandemic: [1, 2], language: [1, 2], disaster: [1, 2], defense: [1, 1], resources: [1, 2], law: [1, 1] },
    real: {
      pandemic: "In March 2020 the president announced a national lockdown on TV, and prefects enforced it everywhere. (West Aeroland in the COVID scenarios was France.)",
      language: "French is the sole official language, and the national Education Ministry sets the curriculum. Regional languages like Breton are mostly electives.",
      disaster: "France's civil-protection system runs through prefects appointed by Paris, who coordinate disaster response.",
      defense: "The president commands the armed forces directly.",
      resources: "Natural resources and their revenue are managed nationally and spent through the national budget.",
      law: "France has one criminal code for the whole country. Driving from Normandy into Brittany changes nothing."
    },
    actual: "Unitary",
    actualNote: "France is the classic unitary state: power flows from Paris down to regions that mostly carry out national policy.",
    spectrum: 1.3
  },
  {
    id: "japan",
    name: "Japan",
    color: "#b23a48",
    tagline: "A crowded island chain with one shared culture",
    diversity: 0.5,
    facts: [
      { id: "size", label: "Size", text: "About 124 million people on roughly 378,000 sq km, spread across four main islands and thousands of smaller ones." },
      { id: "people", label: "People and language", text: "One of the most ethnically uniform countries on Earth. Japanese is spoken nearly everywhere." },
      { id: "core", label: "Core and periphery", text: "Tokyo is the political and economic core, home to over a third of the population in its metro area." },
      { id: "regions", label: "Regions", text: "47 prefectures run local services like transportation, zoning, and public health." },
      { id: "terrain", label: "Terrain", text: "Very mountainous and prone to earthquakes, tsunamis, and typhoons. Some areas are cut off when disaster strikes." },
      { id: "tension", label: "Regional tension", text: "Low. No major separatist movements, though Okinawa has long-running disputes with Tokyo over U.S. military bases." }
    ],
    ideal: { pandemic: [1, 2], language: [1, 2], disaster: [2, 3], defense: [1, 1], resources: [1, 2], law: [1, 1] },
    real: {
      pandemic: "The national government declared a state of emergency, and prefectural governors used it to ask businesses to close.",
      language: "Japanese is spoken nearly everywhere, and the national ministry sets the school curriculum.",
      disaster: "After the 2011 earthquake and tsunami, prefectures led local relief while the national government sent in the Self-Defense Forces.",
      defense: "The Self-Defense Forces are controlled from Tokyo.",
      resources: "Japan has few natural resources of its own. Energy and resource policy are set nationally.",
      law: "Japan has one national criminal code. Prefectures can only add minor local ordinances."
    },
    actual: "Unitary",
    actualNote: "Japan is unitary: prefectures deliver local services, but Tokyo can override them and holds most political power.",
    spectrum: 1.5
  },
  {
    id: "germany",
    name: "Germany",
    color: "#c58a00",
    tagline: "A powerful economy split into 16 strong states",
    diversity: 0.8,
    facts: [
      { id: "size", label: "Size", text: "About 84 million people on roughly 357,000 sq km in the center of Europe." },
      { id: "people", label: "People and language", text: "German is spoken almost everywhere, though regions like Bavaria have strong local identities and dialects." },
      { id: "regions", label: "Regions", text: "16 states (Länder), each with its own elected government and constitution. Several were independent kingdoms before 1871." },
      { id: "history", label: "History", text: "After World War II, Germany's constitution deliberately split power among the states to prevent another dictatorship." },
      { id: "economy", label: "Regional differences", text: "Since reunification in 1990, former East German states have been poorer than western states." },
      { id: "tension", label: "Regional tension", text: "Low to moderate. Regions are proud of their identity, but separatism is rare." }
    ],
    ideal: { pandemic: [3, 3], language: [3, 4], disaster: [3, 4], defense: [1, 1], resources: [2, 3], law: [1, 2] },
    real: {
      pandemic: "Germany's states ran most COVID rules, with the federal government and the Robert Koch Institute setting a shared framework. (Zamunda in the COVID scenarios was Germany.)",
      language: "Each state controls its own schools, though German is the language of instruction almost everywhere.",
      disaster: "States handle disasters first. The federal relief agency (THW) and the army help when asked, as in the 2021 floods.",
      defense: "The federal government controls the Bundeswehr (armed forces).",
      resources: "A 'fiscal equalization' system moves tax money from richer states to poorer ones, so no state keeps it all.",
      law: "The criminal code is federal, so most crimes are treated the same in every state."
    },
    actual: "Federal",
    actualNote: "Germany is federal: its 16 states share power with Berlin and control areas like education and policing.",
    spectrum: 2.5
  },
  {
    id: "india",
    name: "India",
    color: "#e07a1f",
    tagline: "The world's largest democracy, with dozens of languages",
    diversity: 1.2,
    facts: [
      { id: "size", label: "Size", text: "About 1.4 billion people on roughly 3.3 million sq km, the most populous country on Earth." },
      { id: "people", label: "People and language", text: "22 officially recognized languages and hundreds more spoken. Many states were drawn along language lines." },
      { id: "religion", label: "Religion", text: "Hindu majority, with large Muslim, Sikh, and Christian minorities concentrated in certain regions." },
      { id: "regions", label: "Regions", text: "28 states and 8 union territories, each with very different economies, from tech hubs to farming villages." },
      { id: "terrain", label: "Terrain", text: "Himalayan mountains, vast river plains, deserts, and tropical coasts with very different climates." },
      { id: "tension", label: "Regional tension", text: "Moderate. Language and religious differences regularly spark debates over regional rights." }
    ],
    ideal: { pandemic: [2, 3], language: [4, 4], disaster: [3, 4], defense: [1, 1], resources: [2, 3], law: [3, 4] },
    real: {
      pandemic: "India announced a sudden national lockdown in March 2020, then handed many decisions back to the states as conditions differed.",
      language: "States choose their own official languages for schools and government, which is why many states follow language lines.",
      disaster: "State governments lead disaster response, backed by the National Disaster Response Force (NDRF).",
      defense: "The armed forces answer to the national government in New Delhi.",
      resources: "The national government controls major minerals and pays royalties to the states where they are mined.",
      law: "Alcohol is a state matter, so states like Gujarat and Bihar ban it while neighboring states allow it."
    },
    actual: "Federal",
    actualNote: "India is federal: states, many organized by language, share power with the national government in New Delhi.",
    spectrum: 2.8
  },
  {
    id: "nigeria",
    name: "Nigeria",
    color: "#1f8a5b",
    tagline: "Africa's most populous country, home to 250+ ethnic groups",
    diversity: 1.3,
    facts: [
      { id: "size", label: "Size", text: "About 230 million people on roughly 924,000 sq km, the most populous country in Africa." },
      { id: "people", label: "People and language", text: "More than 250 ethnic groups. The largest are the Hausa-Fulani (north), Yoruba (southwest), and Igbo (southeast). English is the official language." },
      { id: "religion", label: "Religion", text: "The north is mostly Muslim and the south is mostly Christian." },
      { id: "economy", label: "Regional differences", text: "Oil from the Niger Delta in the south pays for most of the national government, but many Delta communities remain poor." },
      { id: "history", label: "History", text: "Borders were drawn by Britain. From 1967 to 1970 the southeast tried to break away as Biafra, causing a civil war." },
      { id: "tension", label: "Regional tension", text: "High. Ethnic, religious, and oil disputes have all fueled violence and separatist movements." }
    ],
    ideal: { pandemic: [3, 4], language: [3, 4], disaster: [3, 4], defense: [1, 1], resources: [3, 3], law: [3, 4] },
    real: {
      pandemic: "States such as Lagos set their own gathering bans and school closures, while the federal government closed schools nationwide. (Caraway in the COVID scenarios was Nigeria.)",
      language: "English is the language of government, but many states teach early grades in local languages like Hausa, Yoruba, or Igbo.",
      disaster: "State emergency agencies respond first, with help from the National Emergency Management Agency (NEMA).",
      defense: "The federal government controls the military. States cannot have their own armies.",
      resources: "Oil money goes into a federal pool, but oil-producing states get an extra 13% share, a compromise after years of protest and violence in the Niger Delta.",
      law: "Twelve northern states added Islamic (Sharia) criminal law. Southern states did not."
    },
    actual: "Federal",
    actualNote: "Nigeria is federal: 36 states share power with the national government, a design meant to hold a very diverse country together.",
    spectrum: 3.0
  },
  {
    id: "belgium",
    name: "Belgium",
    color: "#7a3fa0",
    tagline: "A tiny country split by language",
    diversity: 1.3,
    facts: [
      { id: "size", label: "Size", text: "About 12 million people on only about 30,700 sq km, smaller than the state of Maryland." },
      { id: "people", label: "People and language", text: "Dutch-speaking Flanders in the north, French-speaking Wallonia in the south, and a small German-speaking area in the east." },
      { id: "core", label: "Capital", text: "Brussels is officially bilingual and also hosts the headquarters of the European Union." },
      { id: "economy", label: "Regional differences", text: "Flanders is now wealthier than Wallonia, and Flemish taxpayers help fund Wallonia." },
      { id: "history", label: "History", text: "Belgium was unitary until language conflicts pushed it to become federal in 1993." },
      { id: "tension", label: "Regional tension", text: "High for its size. Some Flemish parties want independence, and forming a national government can take over a year." }
    ],
    ideal: { pandemic: [2, 3], language: [5, 5], disaster: [2, 3], defense: [1, 1], resources: [2, 3], law: [1, 2] },
    real: {
      pandemic: "Despite being federal, Belgium formed one National Security Council to coordinate COVID rules for the whole country.",
      language: "The Dutch, French, and German-speaking communities each run their own schools completely.",
      disaster: "Because the country is so small, national crisis centers work alongside regional governments, as in the 2021 floods in Wallonia.",
      defense: "Defense stays national in Belgium's federal system.",
      resources: "Taxes are shared between the regions and the federal government, and payments from Flanders to Wallonia are a constant political fight.",
      law: "Criminal law is federal, so it is the same in Flanders and Wallonia."
    },
    actual: "Federal",
    actualNote: "Belgium is federal, but not because it is big. It devolved power to its language communities to keep the country from splitting apart.",
    spectrum: 2.4
  },
  {
    id: "spain",
    name: "Spain",
    color: "#c0392b",
    tagline: "One kingdom with several nations inside it",
    diversity: 1.2,
    facts: [
      { id: "size", label: "Size", text: "About 48 million people on roughly 506,000 sq km on the Iberian Peninsula, plus islands." },
      { id: "people", label: "People and language", text: "Spanish everywhere, but Catalan, Basque, and Galician are co-official in their own regions." },
      { id: "regions", label: "Regions", text: "17 autonomous communities with their own parliaments. Some have far more power than others." },
      { id: "history", label: "History", text: "Under the dictator Franco (1939 to 1975), regional languages were suppressed and power was centralized in Madrid." },
      { id: "economy", label: "Regional differences", text: "Catalonia and the Basque Country are among the wealthiest regions, and some residents resent sending taxes to Madrid." },
      { id: "tension", label: "Regional tension", text: "High. Catalonia held an unauthorized independence referendum in 2017, and a Basque separatist group used violence for decades." }
    ],
    ideal: { pandemic: [1, 3], language: [4, 4], disaster: [3, 4], defense: [1, 1], resources: [3, 3], law: [1, 2] },
    real: {
      pandemic: "Spain declared a national 'state of alarm' in March 2020, took temporary control from the regions, then gave it back in phases.",
      language: "Catalonia, the Basque Country, and Galicia teach in their own languages alongside Spanish.",
      disaster: "Autonomous communities lead emergency response, with the national Military Emergencies Unit (UME) as backup.",
      defense: "Spain's armed forces are national.",
      resources: "The Basque Country and Navarre collect their own taxes and pay Madrid a share. Other regions do not get that deal.",
      law: "The criminal code is national, so crimes are the same in every region."
    },
    actual: "Unitary (but highly devolved)",
    actualNote: "Spain's constitution creates a unitary state, but it has devolved so much power to its autonomous communities that it often acts federal. Geographers still debate how to classify it.",
    spectrum: 2.6
  },
  {
    id: "indonesia",
    name: "Indonesia",
    color: "#0f7c8c",
    tagline: "Thousands of islands held together by one government",
    diversity: 1.2,
    facts: [
      { id: "size", label: "Size", text: "About 280 million people on roughly 1.9 million sq km of land, spread across 17,000+ islands stretching about 5,000 km." },
      { id: "people", label: "People and language", text: "More than 300 ethnic groups. The Javanese are the largest (about 40%). Bahasa Indonesia was chosen as a shared national language." },
      { id: "religion", label: "Religion", text: "The largest Muslim population in the world, with Christian and Hindu majorities on some islands." },
      { id: "core", label: "Core and periphery", text: "Java holds over half the population and the capital, Jakarta. Outer islands often feel ignored." },
      { id: "history", label: "History", text: "East Timor broke away after a violent conflict (1999 to 2002). Aceh fought a separatist war until a 2005 peace deal." },
      { id: "tension", label: "Regional tension", text: "Moderate to high. Papua still has an active independence movement." }
    ],
    ideal: { pandemic: [2, 3], language: [2, 3], disaster: [2, 3], defense: [1, 1], resources: [2, 3], law: [2, 3] },
    real: {
      pandemic: "Regions had to ask the national health ministry for permission before imposing large-scale restrictions.",
      language: "Bahasa Indonesia is the unifying national language in schools. Local languages are taught as extra subjects.",
      disaster: "The national disaster agency (BNPB) works with provincial agencies across thousands of islands.",
      defense: "The national military is controlled from Jakarta.",
      resources: "After long conflicts, Aceh and Papua were given special autonomy and bigger shares of their natural resource revenue.",
      law: "Aceh may enforce Islamic bylaws as part of its peace deal. Most other provinces cannot."
    },
    actual: "Unitary (decentralized)",
    actualNote: "Indonesia is a unitary republic, but after 1999 it devolved many powers to regions, and gave special autonomy to Aceh and Papua to calm separatism.",
    spectrum: 2.2
  }
];

// End-of-lab check questions. Answer choices are ordered on purpose; the
// correct answer is never the longest option.
const CHECK_QUESTIONS = [
  {
    q: "Almost every country in this lab needed the dial at 1 for the border invasion. Which statement best explains why?",
    choices: [
      "Regional governments in most countries are banned from having any police at all",
      "A military threat requires a single, fast chain of command",
      "Federal states do not allow regions to take part in national decisions",
      "Most countries in the lab have only one ethnic group"
    ],
    answer: 1
  },
  {
    q: "Which characteristic pushed a country's dial most strongly toward the federal end?",
    choices: [
      "A compact shape and a single primate city",
      "A single national religion",
      "Distinct language or ethnic groups concentrated in separate regions",
      "A long history of strong rule by one monarch from the same capital city"
    ],
    answer: 2
  },
  {
    q: "Spain's constitution creates a unitary state, yet its regions have their own parliaments, languages, and even tax systems. This best illustrates",
    choices: [
      "irredentism",
      "supranationalism, because Spain is part of the European Union",
      "devolution",
      "centripetal forces overpowering centrifugal forces"
    ],
    answer: 2
  }
];
