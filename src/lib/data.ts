import coverCoding from "@/assets/cover-coding.jpg";
import coverCulture from "@/assets/cover-culture.jpg";
import coverSports from "@/assets/cover-sports.jpg";
import coverArts from "@/assets/cover-arts.jpg";

export const COLLEGES = [
  "IIT Delhi",
  "IIT Bombay",
  "BITS Pilani",
  "Delhi University",
  "VIT Vellore",
  "NIT Trichy",
  "SRM Chennai",
  "Manipal Institute of Technology",
];

export const CATEGORIES = [
  "Coding",
  "Music",
  "Dance",
  "Sports",
  "Arts",
  "Startup",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COVER: Record<Category, string> = {
  Coding: coverCoding,
  Music: coverCulture,
  Dance: coverCulture,
  Sports: coverSports,
  Arts: coverArts,
  Startup: coverArts,
};

export type EventScope = "Inter-college" | "Own college only";

export interface CollegeEvent {
  id: string;
  title: string;
  college: string;
  category: Category;
  date: string; // YYYY-MM-DD
  time: string;
  venue: string;
  description: string;
  fee: string;
  cover: string;
  photos: string[];
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  scope: EventScope;
  minAge: number;
  maxAge: number;
}

const mk = (
  e: Omit<CollegeEvent, "cover" | "photos"> & { photos?: string[] },
): CollegeEvent => ({
  ...e,
  cover: CATEGORY_COVER[e.category],
  photos: e.photos ?? [CATEGORY_COVER[e.category], coverCulture, coverArts],
});

export const SEED_EVENTS: CollegeEvent[] = [
  mk({
    id: "hack-24",
    title: "Hack The Campus 24h",
    college: "IIT Delhi",
    category: "Coding",
    date: "2026-10-18",
    time: "09:00 AM",
    venue: "Dogra Hall, Main Campus",
    description:
      "A 24 hour hackathon across AI, fintech and climate tracks. Teams of up to four, mentors from the industry on site, and a prize pool of Rs. 2,00,000.",
    fee: "Free",
    contactName: "Aditya Rao, Tech Council",
    contactEmail: "hackathon@iitd.ac.in",
    contactPhone: "+91 98110 22334",
    scope: "Inter-college",
    minAge: 17,
    maxAge: 26,
  }),
  mk({
    id: "cp-sprint",
    title: "Competitive Coding Sprint",
    college: "NIT Trichy",
    category: "Coding",
    date: "2026-10-05",
    time: "06:00 PM",
    venue: "Orion Lab Block C",
    description:
      "Three hour algorithmic contest on graphs and dynamic programming, with an editorial session right after.",
    fee: "Rs. 100",
    contactName: "Coding Club NITT",
    contactEmail: "cc@nitt.edu",
    contactPhone: "+91 90031 55221",
    scope: "Inter-college",
    minAge: 16,
    maxAge: 30,
  }),
  mk({
    id: "ai-workshop",
    title: "Build Your First LLM App",
    college: "VIT Vellore",
    category: "Coding",
    date: "2026-11-02",
    time: "11:00 AM",
    venue: "Tech Tower Auditorium",
    description:
      "Hands on workshop where you ship a working AI assistant by the end of the day. Bring a laptop.",
    fee: "Rs. 250",
    contactName: "Rhea Menon",
    contactEmail: "aiclub@vit.ac.in",
    contactPhone: "+91 87540 11923",
    scope: "Own college only",
    minAge: 17,
    maxAge: 25,
  }),
  mk({
    id: "battle-bands",
    title: "Battle of the Bands",
    college: "BITS Pilani",
    category: "Music",
    date: "2026-10-24",
    time: "07:30 PM",
    venue: "Amphitheatre, BITS Pilani",
    description:
      "Eight student bands, one stage, one trophy. Judged by working musicians from Delhi and Jaipur.",
    fee: "Rs. 150",
    contactName: "Music Society",
    contactEmail: "music@bits-pilani.ac.in",
    contactPhone: "+91 99287 76543",
    scope: "Inter-college",
    minAge: 18,
    maxAge: 28,
  }),
  mk({
    id: "acoustic-night",
    title: "Acoustic Open Mic",
    college: "Delhi University",
    category: "Music",
    date: "2026-10-09",
    time: "05:00 PM",
    venue: "North Campus Lawns",
    description:
      "Unplugged evening for singers, poets and songwriters. Sign up on the spot, ten minutes per act.",
    fee: "Free",
    contactName: "Lit & Music Soc",
    contactEmail: "openmic@du.ac.in",
    contactPhone: "+91 98999 11002",
    scope: "Own college only",
    minAge: 16,
    maxAge: 30,
  }),
  mk({
    id: "dance-off",
    title: "Nrityam Inter-College Dance Off",
    college: "SRM Chennai",
    category: "Dance",
    date: "2026-11-08",
    time: "06:00 PM",
    venue: "Dr. TP Ganesan Auditorium",
    description:
      "Group and solo categories across hip hop, classical and contemporary. Registration closes a week before.",
    fee: "Rs. 300 per team",
    contactName: "Sanjana Iyer",
    contactEmail: "nrityam@srmist.edu.in",
    contactPhone: "+91 88700 45612",
    scope: "Inter-college",
    minAge: 17,
    maxAge: 27,
  }),
  mk({
    id: "salsa-social",
    title: "Campus Salsa Social",
    college: "Manipal Institute of Technology",
    category: "Dance",
    date: "2026-10-12",
    time: "08:00 PM",
    venue: "Student Plaza",
    description:
      "Beginner class for the first hour, open social floor after. No partner needed.",
    fee: "Rs. 120",
    contactName: "Dance Crew MIT",
    contactEmail: "dance@manipal.edu",
    contactPhone: "+91 82910 33445",
    scope: "Own college only",
    minAge: 18,
    maxAge: 30,
  }),
  mk({
    id: "basketball-cup",
    title: "Inter-College Basketball Cup",
    college: "IIT Bombay",
    category: "Sports",
    date: "2026-10-30",
    time: "04:00 PM",
    venue: "Powai Sports Complex",
    description:
      "Sixteen team knockout over three days. Teams must carry valid college ID for every player.",
    fee: "Rs. 1000 per team",
    contactName: "Sports Board IITB",
    contactEmail: "sports@iitb.ac.in",
    contactPhone: "+91 91670 88123",
    scope: "Inter-college",
    minAge: 18,
    maxAge: 25,
  }),
  mk({
    id: "marathon",
    title: "Campus Half Marathon",
    college: "Delhi University",
    category: "Sports",
    date: "2026-11-15",
    time: "06:00 AM",
    venue: "Start: Faculty of Arts Gate",
    description:
      "21K and 10K routes through North Campus with hydration points every 3 kilometres.",
    fee: "Rs. 400",
    contactName: "Runners Club DU",
    contactEmail: "run@du.ac.in",
    contactPhone: "+91 99101 76543",
    scope: "Inter-college",
    minAge: 18,
    maxAge: 40,
  }),
  mk({
    id: "art-expo",
    title: "Student Art Exhibition",
    college: "IIT Delhi",
    category: "Arts",
    date: "2026-10-21",
    time: "10:00 AM",
    venue: "Central Library Atrium",
    description:
      "Paintings, sculpture and photography by students from eight colleges. Free entry all day.",
    fee: "Free",
    contactName: "Fine Arts Club",
    contactEmail: "arts@iitd.ac.in",
    contactPhone: "+91 98188 22119",
    scope: "Inter-college",
    minAge: 15,
    maxAge: 60,
  }),
  mk({
    id: "theatre-night",
    title: "One Act Play Festival",
    college: "BITS Pilani",
    category: "Arts",
    date: "2026-11-20",
    time: "07:00 PM",
    venue: "Auditorium Block A",
    description:
      "Six original one act plays written and staged by student troupes.",
    fee: "Rs. 100",
    contactName: "Drama Club",
    contactEmail: "drama@bits-pilani.ac.in",
    contactPhone: "+91 90019 44556",
    scope: "Own college only",
    minAge: 16,
    maxAge: 30,
  }),
  mk({
    id: "startup-expo",
    title: "Founders Expo & Pitch Day",
    college: "IIT Bombay",
    category: "Startup",
    date: "2026-11-05",
    time: "10:00 AM",
    venue: "Entrepreneurship Cell, Gate 2",
    description:
      "Thirty student startups exhibit, top ten pitch to a panel of angel investors in the afternoon.",
    fee: "Free",
    contactName: "E-Cell IITB",
    contactEmail: "ecell@iitb.ac.in",
    contactPhone: "+91 93210 65432",
    scope: "Inter-college",
    minAge: 18,
    maxAge: 30,
  }),
  mk({
    id: "product-jam",
    title: "Product Design Jam",
    college: "SRM Chennai",
    category: "Startup",
    date: "2026-09-12",
    time: "02:00 PM",
    venue: "Innovation Lab",
    description:
      "A past favourite: teams took a problem statement to a clickable prototype in five hours.",
    fee: "Free",
    contactName: "Design Circle",
    contactEmail: "design@srmist.edu.in",
    contactPhone: "+91 80560 99881",
    scope: "Inter-college",
    minAge: 17,
    maxAge: 28,
  }),
  mk({
    id: "monsoon-fest",
    title: "Monsoon Music Fest",
    college: "VIT Vellore",
    category: "Music",
    date: "2026-08-23",
    time: "06:30 PM",
    venue: "Open Air Theatre",
    description:
      "Our biggest past event of the season, with four headline student acts and a light show.",
    fee: "Rs. 200",
    contactName: "Cultural Board",
    contactEmail: "culture@vit.ac.in",
    contactPhone: "+91 86770 12345",
    scope: "Inter-college",
    minAge: 17,
    maxAge: 30,
  }),
  mk({
    id: "chess-open",
    title: "Campus Chess Open",
    college: "NIT Trichy",
    category: "Sports",
    date: "2026-09-06",
    time: "09:30 AM",
    venue: "Barn Hall",
    description:
      "Swiss format rapid tournament held last month, returning next semester.",
    fee: "Rs. 80",
    contactName: "Chess Club",
    contactEmail: "chess@nitt.edu",
    contactPhone: "+91 94440 33221",
    scope: "Own college only",
    minAge: 15,
    maxAge: 35,
  }),
];

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function isPast(iso: string) {
  return new Date(iso + "T23:59:59").getTime() < Date.now();
}
