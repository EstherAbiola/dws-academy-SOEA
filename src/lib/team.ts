/** The core SOEA team, shown on the homepage and the Our Team page. */
export const CORE_TEAM = [
  { name: "Adesuwa Olanrewaju-Dada", role: "Founder and Creative Director", photo: "/profiles/adesuwa.jpg" },
  { name: "Esther Adebiyi", role: "Operations and Technical Lead", photo: "/profiles/esther.jpg" },
  { name: "Debbie Falade", role: "Community Manager", photo: "/profiles/debbie.jpg" },
];

/** True when a faculty record from the admin is one of the core team (by first name). */
export const isCoreTeam = (name: string) => {
  const first = name.trim().split(/\s+/)[0]?.toLowerCase();
  return CORE_TEAM.some((p) => p.name.split(" ")[0].toLowerCase() === first);
};
