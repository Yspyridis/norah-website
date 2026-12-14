// News posts. There's no live CMS, so posts are written here and published with a deploy.
// Newest first is handled by the pages; order here doesn't matter. Images live in
// public/news/ and need permission from anyone pictured before they go online.

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string; portrait?: boolean; medium?: boolean }
  | { type: "gallery"; images: { src: string; alt: string }[]; caption?: string };

export type NewsPost = {
  slug: string;
  title: string;
  date: string; // ISO date of the event the post reports
  excerpt: string;
  image?: { src: string; alt: string };
  body: NewsBlock[];
};

const posts: NewsPost[] = [
  {
    slug: "norah-kick-off",
    title: "NORAH launches with its consortium kick-off at Kingston",
    date: "2026-10-15",
    excerpt:
      "Partners from across the waste, recycling and robotics sectors met at Kingston University, in the room and online, to start the UK's first robotics adoption hub for waste and recycling.",
    image: { src: "/news/kickoff-group.jpg", alt: "NORAH partners at the kick-off meeting at Kingston University" },
    body: [
      {
        type: "p",
        text: "On 15 October 2026 the NORAH consortium met at Kingston University for the project and monitoring kick-off, with partners in the room and online and Innovate UK taking part.",
      },
      {
        type: "image",
        src: "/news/kickoff-group.jpg",
        alt: "NORAH partners at the kick-off meeting at Kingston University",
        caption: "Partners at the kick-off at Kingston University, 15 October 2026.",
      },
      { type: "h2", text: "Who is involved" },
      {
        type: "p",
        text: "Kingston University leads the hub, with the University of Kent, Kapdaa, Autodiscovery, WRAP and OptimalAI Research leading work packages. The Royal Borough of Kingston, West London Waste Authority and the Textile Recycling Association are partners, and Veolia joined the meeting as a supporter of the hub.",
      },
      { type: "h2", text: "What the hub will do" },
      {
        type: "p",
        text: "NORAH gives councils, waste operators and recyclers independent, vendor-neutral support to adopt robotics and AI. Each problem follows a five-stage pathway:",
      },
      {
        type: "list",
        items: [
          "Assess: define the problem and identify candidate technologies and providers.",
          "Design: match the right technology to the problem, with advice that favours no supplier.",
          "Demonstrate: test and validate the technology on real waste at the hub's sites.",
          "Deploy: adapt and run the technology at a live partner site, with measured results.",
          "Scale: publish the evidence and help others replicate what works.",
        ],
      },
      {
        type: "p",
        text: "The programme runs for 43 months, to March 2030, across eight work packages and three delivery sites at Kingston, Kapdaa and Kent.",
      },
      {
        type: "p",
        text: "The meeting set the monthly rhythm for the consortium and agreed the governance framework, which sets out how risks, progress and the stage gates between each step are managed.",
      },
    ],
  },
  {
    slug: "robot-demonstrations-agibot-dobot",
    title: "Robot demonstrations at Kingston: AgiBot and Dobot",
    date: "2026-11-25",
    excerpt:
      "AgiBot and Dobot brought their robots to Kingston University for hands-on demonstrations, as the hub chooses equipment for its testbeds.",
    image: { src: "/news/agibot-humanoids.jpg", alt: "AgiBot humanoid robots in the Kingston robotics lab" },
    body: [
      {
        type: "p",
        text: "In November two robot makers visited Kingston University to demonstrate their robots to the hub team, as part of choosing equipment for NORAH's testbeds.",
      },
      { type: "h2", text: "AgiBot, 18 November" },
      {
        type: "image",
        src: "/news/agibot-humanoids.jpg",
        alt: "AgiBot humanoid robots in the Kingston robotics lab",
        caption: "AgiBot's humanoid robots at Kingston, 18 November.",
      },
      {
        type: "p",
        text: "AgiBot demonstrated its robots and grippers on site. Both are being considered as equipment for the hub's testbeds.",
      },
      { type: "h2", text: "Dobot, 25 November" },
      {
        type: "image",
        src: "/news/dobot-arm.jpg",
        alt: "A Dobot collaborative robot arm being guided by hand",
        caption: "A Dobot collaborative arm being guided by hand, 25 November.",
        portrait: true,
      },
      {
        type: "p",
        text: "A week later Dobot demonstrated its collaborative robot arms, which can be guided by hand to teach them a movement.",
      },
      {
        type: "p",
        text: "The testbeds at Kingston, Kapdaa and Kent are where technologies are tested on real waste before they go to a live site, so the right equipment matters. Robot makers interested in the hub's testbeds can get in touch through the contact page.",
      },
    ],
  },
  {
    slug: "out-and-about-autumn-2026",
    title: "Out and about: NORAH at events this autumn",
    date: "2026-11-30",
    excerpt:
      "From Parliament to Milton Keynes, the hub and its partners have been introducing NORAH to councils, businesses and the wider robotics community.",
    image: {
      src: "/news/kingston-circular-economy.jpg",
      alt: "NORAH presented on the big screen at the Developing a circular economy for Kingston event",
    },
    body: [
      {
        type: "p",
        text: "Since the funding was announced, the hub team and partners have been taking NORAH to events across London and the South East.",
      },
      { type: "h2", text: "Kingston Green Business Community, September" },
      {
        type: "image",
        src: "/news/kgbc-anniversary-kapdaa.jpg",
        alt: "Visitors watching Kapdaa's mobile sorting truck outside its unit",
        caption: "Visitors at Kapdaa's mobile sorting truck during the Kingston Green Business Community anniversary.",
      },
      {
        type: "p",
        text: "Our partner Kapdaa hosted the Kingston Green Business Community's fourth anniversary, with a live demonstration of its mobile textile sorting truck from the Ai4Fibres project.",
      },
      { type: "h2", text: "Sharing the news, October" },
      {
        type: "p",
        text: "On 15 October, at an event in Parliament hosted by ReLove Technology, the Royal Borough of Kingston shared news of the award with Sir Ed Davey, MP for Kingston and Surbiton. The Royal Borough also shared it with the Deputy Mayor of London for Business and Growth, ReLondon and London & Partners at the Green Innovation Demo Day.",
      },
      { type: "h2", text: "Developing a circular economy for Kingston, 11 November" },
      {
        type: "image",
        src: "/news/kingston-circular-economy.jpg",
        alt: "Professor Vasilis Argyriou and Nish Parekh presenting NORAH to a full room at Kingston",
        caption: "Professor Vasilis Argyriou, Kingston University, and Nish Parekh, co-founder of Kapdaa, presenting NORAH.",
      },
      {
        type: "p",
        text: "Kingston Council, Kingston University and Kingston Chamber of Commerce brought local businesses together to talk about the circular economy. Professor Vasilis Argyriou of Kingston University and Nish Parekh, co-founder of Kapdaa, presented NORAH under the title \"Innovation for a Circular Economy: From Ideas to Impact\".",
      },
      { type: "h2", text: "Innovate UK Meet the Hubs and Skills Projects, Milton Keynes, 19 November" },
      {
        type: "gallery",
        images: [
          { src: "/news/meet-the-hubs-team.jpg", alt: "The NORAH team in front of the NORAH project overview slide" },
          { src: "/news/meet-the-hubs-audience.jpg", alt: "The audience at the Innovate UK event" },
          { src: "/news/meet-the-hubs-talk.jpg", alt: "A speaker presenting NORAH at the lectern" },
        ],
        caption: "Presenting NORAH at Innovate UK's Meet the Hubs and Skills Projects event.",
      },
      {
        type: "p",
        text: "We presented NORAH at Innovate UK's event for the Robotics Adoption Programme, and met robotics companies, councils and the other hubs in the programme.",
      },
      { type: "h2", text: "Circular South East, November" },
      {
        type: "p",
        text: "The University of Kent presented NORAH to public sector organisations and businesses across Kent, Surrey and Sussex.",
      },
      {
        type: "p",
        text: "Each event has brought new contacts, from waste operators and councils to robotics providers. If you'd like NORAH to speak at your event, get in touch through the contact page.",
      },
    ],
  },
  {
    slug: "first-discovery-visits",
    title: "First discovery visits: Recycleye, Canenco and Kapdaa",
    date: "2026-12-11",
    excerpt:
      "In early December the hub team made its first discovery visits: a robotics provider, a council waste collection company and our own textile waste testbed.",
    image: { src: "/news/kapdaa-truck.jpg", alt: "Kapdaa's mobile robotic sorting truck" },
    body: [
      {
        type: "p",
        text: "Discovery is the step where we go and see an organisation's technology or operations before any testing. At least two hub managers attend each visit, with the same short list of questions sent beforehand, so every provider and end user is approached the same way.",
      },
      { type: "h2", text: "Recycleye, London, 2 December" },
      {
        type: "image",
        src: "/news/recycleye-picker.jpg",
        alt: "A Recycleye robotic picker on its demo rig",
        caption: "Recycleye's robotic picker on its demo rig.",
        portrait: true,
      },
      {
        type: "p",
        text: "Recycleye's AI sorting robots and optical sorters are already working at customer sites. We saw its sorting systems and demo rig. The technology is a good fit for dry mixed recyclables, WEEE and construction waste, and works best at hard-to-staff or hazardous picking spots, alongside manual pickers.",
      },
      {
        type: "p",
        text: "Next step: a trial on a hub end user's line, using live site data to measure sorting accuracy.",
      },
      { type: "h2", text: "Canenco, Canterbury, 3 December" },
      {
        type: "image",
        src: "/news/canenco-team.jpg",
        alt: "The hub team and Canenco staff in front of a Canenco electric vehicle",
        caption: "The hub team and Canenco staff in Canterbury, a visit arranged by the University of Kent.",
      },
      {
        type: "p",
        text: "Canenco runs waste collection services, with around 200 staff across two sites. The visit, arranged by the University of Kent, looked at its main challenges: contamination at the point of collection, safety, and service reliability.",
      },
      {
        type: "p",
        text: "Next step: Canenco will set out its challenges in writing, and we will start with one, such as spotting contaminated bins at the truck.",
      },
      { type: "h2", text: "Kapdaa, 11 December" },
      {
        type: "image",
        src: "/news/kapdaa-truck.jpg",
        alt: "Kapdaa's mobile robotic sorting truck",
        caption: "Kapdaa's mobile robotic sorting truck.",
      },
      {
        type: "p",
        text: "Our consortium partner Kapdaa hosted a visit to its testbed. We saw its mobile robotic sorting truck, a self-contained sorting line with its own conveyors and lighting, processing live textile waste, and ways to repurpose recycled textiles.",
      },
      {
        type: "image",
        src: "/news/kapdaa-team.jpg",
        alt: "The NORAH team in front of Kapdaa's mobile robotic sorting truck, with garments on the sorting line behind them",
        caption: "The NORAH team at Kapdaa's sorting truck on 11 December, with garments on the sorting line behind.",
      },
      {
        type: "p",
        text: "Kapdaa's testbed is one of the three hub sites, alongside Kingston and Kent, where technologies are demonstrated on real waste before going to a live site.",
      },
      { type: "h2", text: "What's next" },
      {
        type: "p",
        text: "More visits are planned for the new year. If you're a waste operator with a problem robotics could help with, or a provider with technology to test, get in touch through the contact page.",
      },
    ],
  },
];

export function getNewsPosts(): NewsPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return posts.find((post) => post.slug === slug);
}
