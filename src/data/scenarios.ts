import type { CivicScenario } from '../types'

export const CIVIC_SCENARIOS: CivicScenario[] = [
  {
    id: 'town-budget-crunch',
    title: 'Town Budget Crunch',
    role: 'Acting City Budget Director',
    tagline: 'Allocate $100M across five vital priorities without breaking public trust or fiscal health.',
    description:
      'Your mid-sized city has $100M for the upcoming fiscal year. Residents want safer transit, stronger schools, greener parks, reliable emergency services, and affordable housing. Adjust every slider and see the live civic impact.',
    difficulty: 'Starter',
    duration: '4 min',
    xp: 160,
    accent: '#2A9D8F',
    type: 'budget',
    totalBudget: 100,
    budgetItems: [
      {
        id: 'schools',
        name: 'Public Schools & Libraries',
        category: 'Education',
        description: 'Teacher pay, STEM labs, after-school programs, and weekend library hours.',
        min: 10,
        max: 45,
        step: 5,
        recommended: 25,
        trustWeight: 1.15,
        equityWeight: 1.35,
        fiscalPenalty: 0.9,
      },
      {
        id: 'transit',
        name: 'Public Transit & Safe Streets',
        category: 'Mobility',
        description: 'Electric buses, protected bike lanes, sidewalks, and pothole repair.',
        min: 5,
        max: 35,
        step: 5,
        recommended: 20,
        trustWeight: 1.05,
        equityWeight: 1.15,
        fiscalPenalty: 1.0,
      },
      {
        id: 'safety',
        name: 'Emergency & Fire Services',
        category: 'Safety',
        description: 'Ambulance response times, fire stations, and disaster readiness.',
        min: 10,
        max: 35,
        step: 5,
        recommended: 20,
        trustWeight: 1.3,
        equityWeight: 0.9,
        fiscalPenalty: 1.05,
      },
      {
        id: 'housing',
        name: 'Affordable Housing & Shelter',
        category: 'Housing',
        description: 'Rental assistance, transit-oriented homes, and weatherization grants.',
        min: 5,
        max: 35,
        step: 5,
        recommended: 20,
        trustWeight: 0.95,
        equityWeight: 1.5,
        fiscalPenalty: 0.85,
      },
      {
        id: 'parks',
        name: 'Parks, Trees & Climate Resilience',
        category: 'Environment',
        description: 'Shade trees, stormwater drainage, playgrounds, and community gardens.',
        min: 5,
        max: 30,
        step: 5,
        recommended: 15,
        trustWeight: 1.1,
        equityWeight: 1.05,
        fiscalPenalty: 0.95,
      },
    ],
  },
  {
    id: 'community-park-debate',
    title: 'The Community Park Debate',
    role: 'City Council Chair',
    tagline: 'Mediate a heated town hall over Oakridge Lot — green space, housing, or a civic plaza?',
    description:
      'A vacant 4-acre parcel sits near the town center. Neighbors want a quiet park, young families need affordable apartments, and small businesses want parking and a weekend market. Navigate three rounds of public decisions.',
    difficulty: 'Moderate',
    duration: '5 min',
    xp: 180,
    accent: '#D95D39',
    type: 'branching',
    rounds: [
      {
        prompt:
          'Round 1: Tensions are rising on social media before the first public hearing. How do you launch the decision process?',
        stakeholders: ['Nearby Homeowners', 'Housing Advocates', 'Local Shopkeepers'],
        choices: [
          {
            label: 'Host a facilitated design workshop',
            description: 'Invite all three groups to sketch shared site layouts together with city planners.',
            impact: { trust: 18, equity: 14, fiscal: -6 },
            feedback:
              'Bringing stakeholders to the same table cools hostility and surfaces practical compromises early.',
            civicPrinciple: 'Deliberative Participation',
          },
          {
            label: 'Fast-track a council vote next week',
            description: 'Save planning costs and avoid months of contentious public meetings.',
            impact: { trust: -16, equity: -8, fiscal: 12 },
            feedback:
              'Moving fast saves money on paper, but residents feel shut out — fueling protests and legal appeals.',
            civicPrinciple: 'Procedural Fairness',
          },
          {
            label: 'Publish an open online survey',
            description: 'Collect quick preferences from residents across the city for two weeks.',
            impact: { trust: 6, equity: 4, fiscal: 2 },
            feedback:
              'Surveys broaden reach, though online-only input can under-represent seniors and offline households.',
            civicPrinciple: 'Inclusive Access',
          },
        ],
      },
      {
        prompt:
          'Round 2: Three concrete proposals emerge. Which development blueprint moves forward for budgeting?',
        stakeholders: ['Youth Advisory Board', 'Transit Commission', 'Neighborhood Association'],
        choices: [
          {
            label: 'Mixed-use park + 40 affordable homes',
            description: 'Keep 60% as shaded green space and market plaza while adding low-rise homes near transit.',
            impact: { trust: 12, equity: 20, fiscal: 8 },
            feedback:
              'This compromise addresses housing scarcity while honoring the community’s need for public green space.',
            civicPrinciple: 'Balancing Competing Goods',
          },
          {
            label: '100% nature park with walking trails',
            description: 'Preserve every square foot as green space and pause housing discussions.',
            impact: { trust: 8, equity: -10, fiscal: -8 },
            feedback:
              'Neighbors celebrate the park, yet renters and workers argue the city missed a rare chance for housing.',
            civicPrinciple: 'Environmental Stewardship vs. Equity',
          },
          {
            label: 'Sell the land to a private developer',
            description: 'Use the sale proceeds to patch city roads and require a small corner garden.',
            impact: { trust: -14, equity: -12, fiscal: 22 },
            feedback:
              'The treasury gets a boost, but the city loses long-term civic land and control over affordability.',
            civicPrinciple: 'Short-Term Fiscal Gain vs. Public Commons',
          },
        ],
      },
      {
        prompt:
          'Round 3: A final objection arrives — construction noise and lost street parking could hurt nearby cafés for six months. How do you respond?',
        stakeholders: ['Corner Café Owners', 'Accessibility Advocates', 'City Engineers'],
        choices: [
          {
            label: 'Fund temporary signage & micro-grants',
            description: 'Redirect a small contingency reserve to help small shops weather construction.',
            impact: { trust: 16, equity: 10, fiscal: -6 },
            feedback:
              'Targeted mitigation turns potential opponents into project champions and keeps Main Street alive.',
            civicPrinciple: 'Targeted Mitigation',
          },
          {
            label: 'Acknowledge concerns and proceed unchanged',
            description: 'Point to long-term foot traffic benefits and stick strictly to the baseline budget.',
            impact: { trust: -6, equity: -4, fiscal: 6 },
            feedback:
              'Fiscal discipline holds firm, though small businesses absorb the short-term disruption alone.',
            civicPrinciple: 'Trade-off Transparency',
          },
          {
            label: 'Delay the entire project by two years',
            description: 'Wait for future state grants before beginning any site work.',
            impact: { trust: -12, equity: -14, fiscal: -4 },
            feedback:
              'Inflation raises future building costs, and residents grow skeptical that civic promises get delivered.',
            civicPrinciple: 'Accountability & Momentum',
          },
        ],
      },
    ],
  },
  {
    id: 'viral-civic-rumor',
    title: 'The Viral Civic Rumor',
    role: 'Community Media Fellow',
    tagline: 'A dramatic voting-rule rumor explodes 48 hours before election day. Protect the facts.',
    description:
      'A widely shared video claims the city moved half its polling places overnight. Panic is spreading in student and neighborhood group chats. Make three smart decisions to verify the truth and calm the public.',
    difficulty: 'Complex',
    duration: '4 min',
    xp: 170,
    accent: '#14213D',
    type: 'branching',
    rounds: [
      {
        prompt:
          'Round 1: The video has 80,000 views and no visible date or official logo. What is your very first move?',
        stakeholders: ['First-Time Voters', 'County Election Clerk', 'Local Journalists'],
        choices: [
          {
            label: 'Check the official election portal first',
            description: 'Cross-reference polling addresses and timestamps with the county clerk’s primary record.',
            impact: { trust: 18, equity: 12, fiscal: 4 },
            feedback:
              'Going straight to the primary source confirms only ONE site moved due to a roof leak — not half the city.',
            civicPrinciple: 'Lateral Reading & Primary Sources',
          },
          {
            label: 'Repost with a warning: "Might be fake!"',
            description: 'Warn followers quickly before you finish checking the facts.',
            impact: { trust: -10, equity: -4, fiscal: 0 },
            feedback:
              'Amplifying unverified rumors — even with a skeptical caption — boosts their reach and deepens confusion.',
            civicPrinciple: 'Responsible Amplification',
          },
          {
            label: 'Wait for TV news tonight',
            description: 'Hold off entirely until evening broadcasts cover the story.',
            impact: { trust: -8, equity: -10, fiscal: 0 },
            feedback:
              'In the hours of silence, dozens of voters may cancel their plans out of frustration or fear.',
            civicPrinciple: 'Timely Public Information',
          },
        ],
      },
      {
        prompt:
          'Round 2: You confirmed the exact truth: one elementary school gym is under repair, and voters there move two blocks down to the library. How do you communicate this?',
        stakeholders: ['Multilingual Families', 'Student Volunteers', 'Seniors'],
        choices: [
          {
            label: 'Share a clear, multilingual fact card',
            description: 'Lead with the verified fact, link the official map, and translate into the city’s top three languages.',
            impact: { trust: 20, equity: 18, fiscal: -4 },
            feedback:
              'Leading with the clear truth (instead of repeating the myth) prevents memory errors and reaches every neighborhood.',
            civicPrinciple: 'Truth Sandwich & Accessibility',
          },
          {
            label: 'Argue angrily in the video comments',
            description: 'Call out the original uploader as reckless and dishonest.',
            impact: { trust: -12, equity: -6, fiscal: 0 },
            feedback:
              'Public shaming hardens polarization and drives away undecided readers looking for calm facts.',
            civicPrinciple: 'Constructive Civic Discourse',
          },
          {
            label: 'Post a dense 6-page PDF memo',
            description: 'Upload the full legal notice verbatim so nothing is summarized.',
            impact: { trust: 4, equity: -8, fiscal: 2 },
            feedback:
              'Transparency is good, but dense legalese is hard to scan on a phone for busy voters.',
            civicPrinciple: 'Plain-Language Clarity',
          },
        ],
      },
      {
        prompt:
          'Round 3: After election day, what long-term safeguard do you recommend to the city clerk?',
        stakeholders: ['City Council', 'Civic Tech Group', 'Public Library'],
        choices: [
          {
            label: 'Launch a verified SMS & library alert desk',
            description: 'Pair instant text alerts with trusted neighborhood librarians who can answer questions offline.',
            impact: { trust: 16, equity: 18, fiscal: -6 },
            feedback:
              'Resilient civic infrastructure combines fast digital alerts with trusted human institutions.',
            civicPrinciple: 'Civic Trust Infrastructure',
          },
          {
            label: 'Rely solely on the existing website',
            description: 'Keep costs flat and assume citizens will check the web page themselves.',
            impact: { trust: -6, equity: -10, fiscal: 8 },
            feedback:
              'Passive websites struggle to compete with fast-moving rumor networks during high-stakes weeks.',
            civicPrinciple: 'Proactive Outreach',
          },
          {
            label: 'Ban all residents from posting election info',
            description: 'Propose an ordinance restricting citizens from sharing polling tips online.',
            impact: { trust: -18, equity: -14, fiscal: -6 },
            feedback:
              'Broad bans threaten free expression and undermine democratic legitimacy. Better facts beat censorship.',
            civicPrinciple: 'Free Speech & Proportionality',
          },
        ],
      },
    ],
  },
]
