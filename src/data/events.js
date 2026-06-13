// Sample events data for Drone Racing NZ
export const events = [
  {
    id: "nz-open-2024",
    title: "NZ Open Championship 2024",
    summary: "The premier drone racing championship in New Zealand. Join us for the most prestigious racing event of the year with multiple divisions and exciting competition.",
    date: "2025-12-15",
    // time: "9:00 AM - 6:00 PM",
    location: "10 Alloway Street",
    image: "/uploads/events-header-bg.webp",
    registrationRequired: true,
    registrationLink: "#",
    // tags: ["championship", "premier", "competition"]
  },
  {
    id: "twilight-racing",
    title: "Twilight Racing",
    summary: "Weekly twilight racing sessions every Wednesday from 5pm. Perfect for pilots who want to race after work in a relaxed, competitive environment.",
    date: "2025-02-14",
    time: "5:00 PM - 8:00 PM",
    location: "10 Alloway Street",
    image: "/uploads/events-header-bg.webp",
    registrationRequired: false,
    // tags: ["weekly", "twilight", "racing"]
  },
  {
    id: "winter-weekends",
    title: "Winter Weekends",
    summary: "Join us every second Saturday from 10am for our Winter Weekend racing sessions. Great for building skills and staying active during the cooler months.",
    date: "2025-02-17",
    time: "10:00 AM - 2:00 PM",
    location: "10 Alloway Street",
    image: "/uploads/events-header-bg.webp",
    registrationRequired: false,
    // tags: ["winter", "weekends", "bi-weekly"]
  }
];

export function getUpcomingEvents(limit = 3) {
  // Return all events sorted by date, regardless of current date
  return events
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, limit);
}

export function getEventBySlug(slug) {
  return events.find(event => event.id === slug);
}
