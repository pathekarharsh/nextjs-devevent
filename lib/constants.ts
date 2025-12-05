export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2025",
    image: "/images/event1.png",
    slug: "react-conf-2025",
    location: "Las Vegas, NV",
    date: "May 16-17, 2025",
    time: "9:00 AM - 6:00 PM",
  },
  {
    title: "Next.js Summit",
    image: "/images/event2.png",
    slug: "nextjs-summit-2025",
    location: "San Francisco, CA",
    date: "June 12-13, 2025",
    time: "8:30 AM - 5:30 PM",
  },
  {
    title: "Web3 Dev Conference",
    image: "/images/event3.png",
    slug: "web3-dev-conf-2025",
    location: "Austin, TX",
    date: "July 8-10, 2025",
    time: "10:00 AM - 6:00 PM",
  },
  {
    title: "AI & Machine Learning Summit",
    image: "/images/event4.png",
    slug: "ai-ml-summit-2025",
    location: "Seattle, WA",
    date: "August 15-16, 2025",
    time: "9:00 AM - 5:00 PM",
  },
  {
    title: "Node.js Interactive 2025",
    image: "/images/event5.png",
    slug: "nodejs-interactive-2025",
    location: "New York, NY",
    date: "September 22-24, 2025",
    time: "8:00 AM - 6:00 PM",
  },
  {
    title: "Tech Startup Hackathon",
    image: "/images/event6.png",
    slug: "tech-startup-hackathon-2025",
    location: "Boston, MA",
    date: "October 10-12, 2025",
    time: "6:00 PM - 10:00 AM (next day)",
  },
];
