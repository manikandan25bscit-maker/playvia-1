import type { CivicModule } from '../types'

export const CIVIC_MODULES: CivicModule[] = [
  {
    id: 'bill-to-law',
    title: 'How a Bill Becomes Law',
    subtitle: 'Follow an idea from a neighborhood concern to an enacted public policy.',
    category: 'Government',
    difficulty: 'Foundational',
    duration: '6 min',
    xp: 120,
    accent: '#D95D39',
    icon: 'FileText',
    didYouKnow:
      'In most democracies, fewer than 1 in 10 introduced bills actually become law — committees filter out ideas to refine language, check budgets, and gather public input.',
    keyTakeaways: [
      'Any citizen can spark a bill by contacting representatives or submitting petitions.',
      'Committees do the deepest work: hearings, amendments, and expert review.',
      'Both legislative chambers and the executive branch check each other before final approval.',
      'Even after enactment, courts can review whether a law respects the constitution.',
    ],
    steps: [
      {
        title: '1. The Spark & Drafting',
        summary: 'A public problem becomes a written proposal.',
        detail:
          'Laws begin as ideas from residents, community groups, researchers, or lawmakers. A sponsor turns the idea into formal legislative text that explains who the law applies to, what changes, and how it will be funded.',
        example:
          'After students report unsafe bike crossings near three schools, a council member drafts a Safe Streets bill adding protected lanes and flashing crosswalks.',
        tip: 'Clear problem statements and cost estimates make a draft much harder to dismiss.',
      },
      {
        title: '2. Committee Review & Hearings',
        summary: 'Specialists debate details and invite the public.',
        detail:
          'The bill goes to a specialized committee (like Transportation or Education). Committee members hold public hearings where citizens, experts, and critics testify. They can amend, pause, or advance the bill.',
        example:
          'Shop owners ask to preserve delivery loading zones while parents ask for lower speed limits. The committee revises the map to satisfy both concerns.',
        tip: 'Public comment periods are often the best moment for everyday citizens to shape a law.',
      },
      {
        title: '3. Floor Debate & Vote',
        summary: 'All elected representatives weigh in.',
        detail:
          'Once out of committee, the bill reaches the full chamber. Lawmakers debate pros and cons, propose final amendments, and cast a recorded vote so voters can see where their representatives stand.',
        example:
          'The Safe Streets bill passes the first chamber 62–38 and moves to the second chamber to ensure broad consensus across regions.',
      },
      {
        title: '4. Executive Action & Review',
        summary: 'Final sign-off, veto checks, and implementation.',
        detail:
          'The executive (president, governor, or mayor) can sign the bill into law or veto it. Legislatures can often override a veto with a supermajority. Agencies then write rules to put the law into action.',
        example:
          'Once signed, the city Department of Transportation schedules construction and publishes a public safety tracker.',
      },
    ],
    quickCheck: {
      question: 'At which stage do citizens typically have the strongest opportunity to testify and suggest specific edits to a bill?',
      options: [
        'Committee hearings',
        'After the final judicial review',
        'During the executive signing ceremony',
        'Once the law expires',
      ],
      correctIndex: 0,
      explanation:
        'Committee hearings are designed for deep scrutiny, expert testimony, and public feedback before a bill reaches the full chamber.',
    },
  },
  {
    id: 'branches-and-checks',
    title: 'Branches & Checks and Balances',
    subtitle: 'Why power is divided across institutions — and how they keep one another accountable.',
    category: 'Government',
    difficulty: 'Foundational',
    duration: '5 min',
    xp: 110,
    accent: '#2A9D8F',
    icon: 'Scale',
    didYouKnow:
      'Separation of powers does not mean total isolation — the three branches deliberately overlap so no single branch can act unchecked.',
    keyTakeaways: [
      'Legislative makes laws, controls the budget, and confirms key appointments.',
      'Executive enforces laws, manages public services, and leads diplomacy.',
      'Judicial interprets laws and guards constitutional rights independently.',
      'Gridlock can be frustrating, yet checks protect minority rights from sudden overreach.',
    ],
    steps: [
      {
        title: '1. Legislative Branch (Make Laws)',
        summary: 'Debates priorities, sets budgets, and passes statutes.',
        detail:
          'Representing diverse districts and communities, legislatures translate public debate into law. Their "power of the purse" lets them decide how public money is raised and spent.',
        example:
          'A parliament approves emergency flood relief funding and requires monthly audits on how agencies spend it.',
      },
      {
        title: '2. Executive Branch (Carry Out Laws)',
        summary: 'Turns written laws into real-world services.',
        detail:
          'Leaders, ministries, and civil servants execute programs, run schools and transit, manage public health, and respond to crises. Executives can propose policy or veto bills, but cannot unilaterally pass permanent laws.',
        example:
          'A governor deploys rescue crews and issues temporary safety directives during a hurricane while coordinating with local mayors.',
      },
      {
        title: '3. Judicial Branch (Interpret Laws)',
        summary: 'Resolves disputes and tests laws against the constitution.',
        detail:
          'Independent courts ensure laws are applied fairly to everyone — including the government itself. Through judicial review, courts can strike down actions that violate fundamental rights.',
        example:
          'A constitutional court overturns a municipal ban on peaceful leafleting because it violates free expression.',
      },
      {
        title: '4. How Checks Work Together',
        summary: 'Mutual accountability keeps democracy resilient.',
        detail:
          'Each branch holds real levers over the others: executives veto bills, legislatures override vetoes and confirm judges, and courts review executive orders and statutes for constitutionality.',
        example:
          'When an agency adopts a rule beyond its legal authority, affected citizens challenge it in court and lawmakers clarify the statute.',
      },
    ],
    quickCheck: {
      question: 'Which power belongs primarily to the legislative branch as a check on the executive?',
      options: [
        'Approving the government budget and overseeing spending',
        'Serving as the final court of appeals',
        'Directly commanding local police departments',
        'Appointing judges without confirmation',
      ],
      correctIndex: 0,
      explanation:
        'The "power of the purse" gives legislatures crucial oversight over how the executive branch funds and executes programs.',
    },
  },
  {
    id: 'elections-and-voting',
    title: 'Elections, Voting & Representation',
    subtitle: 'Understand ballots, electoral systems, and why local turnout shapes everyday life.',
    category: 'Elections',
    difficulty: 'Intermediate',
    duration: '7 min',
    xp: 140,
    accent: '#14213D',
    icon: 'Vote',
    didYouKnow:
      'Local elections — for school boards, mayors, and city councils — often have less than half the turnout of national races, meaning individual votes carry dramatically more weight.',
    keyTakeaways: [
      'Electoral rules (plurality, ranked choice, proportional) shape who wins and how parties cooperate.',
      'Voter registration, nonpartisan guides, and verified polling info reduce barriers to participation.',
      'Representation continues between elections through town halls, calls, and public comment.',
      'Independent election administration safeguards accuracy through audits and transparent counts.',
    ],
    steps: [
      {
        title: '1. Preparing Your Ballot',
        summary: 'Informed voting goes beyond the top of the ticket.',
        detail:
          'Most ballots include national, regional, and local offices plus ballot measures (referendums or initiatives). Comparing nonpartisan voter guides helps you evaluate candidates on issues that matter to your community.',
        example:
          'A library bond measure appears at the bottom of the ballot asking voters whether to fund extended evening hours and free computer labs.',
      },
      {
        title: '2. How Votes Become Seats',
        summary: 'Different voting systems reward different strategies.',
        detail:
          'In plurality (first-past-the-post) races, the candidate with the most votes wins. In ranked-choice voting, voters order preferences so winners need broad majority support. In proportional systems, parties win seats roughly matching their share of votes.',
        example:
          'With ranked-choice voting, if no candidate reaches 50% in round one, the lowest vote-getter is eliminated and those ballots transfer to each voter’s next choice.',
      },
      {
        title: '3. Protecting Fair Districting',
        summary: 'Lines on a map can change who feels heard.',
        detail:
          'District boundaries are periodically redrawn to keep populations roughly equal. When drawn to unfairly favor one party ("gerrymandering"), communities can lose competitive races. Independent commissions aim for compact, fair maps.',
        example:
          'Residents attend redistricting hearings to keep their shared transit corridor inside one district rather than split across three.',
      },
      {
        title: '4. Beyond Election Day',
        summary: 'Democracy is a habit, not a single Tuesday.',
        detail:
          'Holding winners accountable means tracking promises, attending public meetings, joining coalitions, and helping first-time voters register and get to the polls.',
        example:
          'A youth civic club hosts nonpartisan candidate forums and tracks how council members vote on affordable transit.',
      },
    ],
    quickCheck: {
      question: 'In ranked-choice voting, what happens if no candidate wins more than 50% of first-choice votes?',
      options: [
        'The candidate with the fewest votes is eliminated and their ballots transfer to voters’ next choices',
        'The election is immediately cancelled for a year',
        'The incumbent automatically keeps the seat',
        'All second-choice votes are thrown away',
      ],
      correctIndex: 0,
      explanation:
        'Ranked-choice voting uses instant runoffs to redistribute votes until one candidate earns majority support.',
    },
  },
  {
    id: 'local-government',
    title: 'Local Government & Your Neighborhood',
    subtitle: 'See how zoning, city budgets, and school boards shape the streets you walk every day.',
    category: 'Local Civics',
    difficulty: 'Applied',
    duration: '6 min',
    xp: 130,
    accent: '#C99700',
    icon: 'Building2',
    didYouKnow:
      'Over 80% of the public infrastructure you touch daily — sidewalks, parks, water pipes, libraries, and transit stops — is funded or managed locally.',
    keyTakeaways: [
      'Local budgets balance competing needs like roads, parks, housing, safety, and schools.',
      'Zoning rules decide where homes, shops, parks, and factories can be built.',
      'Public meetings are legally open to residents — even a handful of voices can swing a vote.',
      'Participatory budgeting lets residents directly propose and vote on neighborhood projects.',
    ],
    steps: [
      {
        title: '1. Who Runs Your City?',
        summary: 'Mayors, councils, managers, and special districts.',
        detail:
          'Cities generally use either a mayor-council structure (an elected mayor leads daily operations) or a council-manager model (a hired professional manages services while the council sets policy). School boards and transit agencies often operate separately.',
        example:
          'If a bus route is unreliable, the regional transit authority handles it — not the federal ministry of transport.',
      },
      {
        title: '2. Reading a Municipal Budget',
        summary: 'Budgets are moral documents with real numbers.',
        detail:
          'Cities raise revenue through property taxes, sales taxes, fees, and grants. They allocate funds across operating expenses (salaries, libraries, sanitation) and capital projects (bridges, parks, broadband).',
        example:
          'Choosing to resurface 12 miles of roads might mean postponing a new recreation center roof by one fiscal year.',
      },
      {
        title: '3. Zoning & Everyday Space',
        summary: 'Why neighborhoods look and feel the way they do.',
        detail:
          'Zoning ordinances govern building height, land use, parking minimums, and green space. Thoughtful zoning can make neighborhoods walkable and affordable; outdated zoning can lengthen commutes and limit housing.',
        example:
          'Allowing small corner cafés and duplexes near transit stops helps residents reach daily needs without driving.',
      },
      {
        title: '4. Showing Up Effectively',
        summary: 'Practical ways to turn frustration into action.',
        detail:
          'Prepare a 2-minute testimony for city council, bring a neighbor or data point, and follow up with written comments. Coalition building shows officials that an idea has broad community backing.',
        example:
          'A neighborhood association collects 400 signatures and photos of flooded crosswalks, securing storm-drain upgrades within six months.',
      },
    ],
    quickCheck: {
      question: 'What do local zoning rules primarily decide?',
      options: [
        'Where homes, businesses, parks, and industrial buildings can be built and at what scale',
        'How national income tax brackets are calculated',
        'Which countries a nation signs trade treaties with',
        'How supreme court justices are selected',
      ],
      correctIndex: 0,
      explanation:
        'Zoning ordinances shape land use, density, and neighborhood design at the city and county level.',
    },
  },
  {
    id: 'rights-and-responsibilities',
    title: 'Civic Rights & Responsibilities',
    subtitle: 'Rights protect your dignity; civic responsibilities keep those rights alive for everyone.',
    category: 'Rights & Law',
    difficulty: 'Foundational',
    duration: '5 min',
    xp: 120,
    accent: '#2A9D8F',
    icon: 'ShieldCheck',
    didYouKnow:
      'Many constitutions treat rights as paired with responsibilities — freedom of speech flourishes when paired with honest debate and respect for others’ right to speak.',
    keyTakeaways: [
      'Fundamental rights include expression, assembly, due process, privacy, and equal protection.',
      'Due process ensures the government follows fair, transparent rules before limiting freedom.',
      'Civic duties include staying informed, voting, paying taxes, serving on juries, and helping neighbors.',
      'Balancing competing rights (like free speech vs. public safety) requires careful legal standards.',
    ],
    steps: [
      {
        title: '1. Core Democratic Freedoms',
        summary: 'Speaking, assembling, believing, and organizing freely.',
        detail:
          'Open societies protect people’s ability to express opinions, practice or decline religion, report news independently, and gather peacefully to petition for change.',
        example:
          'Citizens organize a weekend march on public sidewalks with a standard city permit to advocate for cleaner drinking water.',
      },
      {
        title: '2. Due Process & Equal Protection',
        summary: 'Fair rules applied consistently to every person.',
        detail:
          'Due process guarantees notice, a fair hearing, and legal representation before penalties are imposed. Equal protection means laws cannot arbitrarily discriminate against groups of people.',
        example:
          'A tenant facing eviction must receive proper written notice and an opportunity to present evidence before a neutral judge.',
      },
      {
        title: '3. Responsibilities That Sustain Rights',
        summary: 'Self-government depends on active stewardship.',
        detail:
          'Rights endure only when citizens maintain the institutions that protect them: obeying just laws, verifying information before sharing, serving when called for jury duty, and listening across disagreement.',
        example:
          'Jurors set aside personal bias and weigh only verified evidence presented in court.',
      },
      {
        title: '4. When Rights Collide',
        summary: 'Democratic courts weigh trade-offs carefully.',
        detail:
          'Rights are rarely absolute. Democracies balance competing principles — such as privacy vs. public health or free speech vs. preventing incitement — using transparent, narrow tests.',
        example:
          'A city allows protest signs in public parks but requires clear emergency vehicle lanes for safety.',
      },
    ],
    quickCheck: {
      question: 'Which principle ensures the government must follow fair, transparent procedures before penalizing someone?',
      options: [
        'Due process',
        'Filibuster',
        'Gerrymandering',
        'Plurality rule',
      ],
      correctIndex: 0,
      explanation:
        'Due process requires notice, fair procedures, and an impartial hearing before the state can deprive someone of liberty or property.',
    },
  },
]
