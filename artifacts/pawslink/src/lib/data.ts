export type Pet = {
  id: string;
  name: string;
  breed: string;
  species: "Dog" | "Cat";
  age: string;
  sex: "Male" | "Female";
  ownerName: string;
  ownerContact: string;
  vaxStatus: "Current" | "Expired" | "Due Soon";
  vaxLastDose: string;
  vaxNextDose: string;
  microchipId: string;
  lastSeen: string;
  lastSeenTime: string;
  vectors: { activity: number; noise: number; maintenance: number; space: number };
  bio: string;
  photo: string;
  isAdoptable: boolean;
};

export type VaccinationLog = {
  id: string;
  petId: string;
  vaccine: string;
  date: string;
  vet: string;
  notes: string;
};

export type ScanLog = {
  id: string;
  petId: string;
  location: string;
  time: string;
  scannedBy: string;
};

export const pets: Pet[] = [
  {
    id: "PL-8892",
    name: "Bantay",
    breed: "Aspin Mix",
    species: "Dog",
    age: "3 yrs",
    sex: "Male",
    ownerName: "J. Dela Cruz",
    ownerContact: "0917-555-2891",
    vaxStatus: "Expired",
    vaxLastDose: "Oct 12, 2024",
    vaxNextDose: "Oct 12, 2025",
    microchipId: "PH-NFC-8892-A1",
    lastSeen: "Ampayon, Butuan City",
    lastSeenTime: "Just now",
    vectors: { activity: 4, noise: 3, maintenance: 3, space: 4 },
    bio: "Friendly community dog, knows basic commands. Great with kids.",
    photo: "🐕",
    isAdoptable: false,
  },
  {
    id: "PL-1043",
    name: "Bella",
    breed: "Aspin Mix",
    species: "Dog",
    age: "2 yrs",
    sex: "Female",
    ownerName: "CAVD Shelter",
    ownerContact: "0917-555-1043",
    vaxStatus: "Current",
    vaxLastDose: "Mar 04, 2026",
    vaxNextDose: "Mar 04, 2027",
    microchipId: "PH-NFC-1043-B2",
    lastSeen: "CAVD Shelter, Butuan",
    lastSeenTime: "2 hrs ago",
    vectors: { activity: 3, noise: 2, maintenance: 3, space: 3 },
    bio: "Calm, apartment-friendly. Loves naps and short walks.",
    photo: "🐶",
    isAdoptable: true,
  },
  {
    id: "PL-2210",
    name: "Max",
    breed: "Shih Tzu",
    species: "Dog",
    age: "5 yrs",
    sex: "Male",
    ownerName: "CAVD Shelter",
    ownerContact: "0917-555-2210",
    vaxStatus: "Current",
    vaxLastDose: "Jan 22, 2026",
    vaxNextDose: "Jan 22, 2027",
    microchipId: "PH-NFC-2210-C3",
    lastSeen: "CAVD Shelter, Butuan",
    lastSeenTime: "Yesterday",
    vectors: { activity: 2, noise: 2, maintenance: 4, space: 2 },
    bio: "Low-energy lap dog. Needs grooming twice a month.",
    photo: "🐩",
    isAdoptable: true,
  },
  {
    id: "PL-3344",
    name: "Luna",
    breed: "Puspin",
    species: "Cat",
    age: "1 yr",
    sex: "Female",
    ownerName: "CAVD Shelter",
    ownerContact: "0917-555-3344",
    vaxStatus: "Due Soon",
    vaxLastDose: "Jun 10, 2025",
    vaxNextDose: "Jun 10, 2026",
    microchipId: "PH-NFC-3344-D4",
    lastSeen: "CAVD Shelter, Butuan",
    lastSeenTime: "3 days ago",
    vectors: { activity: 4, noise: 1, maintenance: 2, space: 2 },
    bio: "Independent and quiet. Litter trained. Indoor cat.",
    photo: "🐱",
    isAdoptable: true,
  },
  {
    id: "PL-5567",
    name: "Rocky",
    breed: "Labrador Mix",
    species: "Dog",
    age: "4 yrs",
    sex: "Male",
    ownerName: "CAVD Shelter",
    ownerContact: "0917-555-5567",
    vaxStatus: "Current",
    vaxLastDose: "Feb 15, 2026",
    vaxNextDose: "Feb 15, 2027",
    microchipId: "PH-NFC-5567-E5",
    lastSeen: "CAVD Shelter, Butuan",
    lastSeenTime: "1 hr ago",
    vectors: { activity: 5, noise: 4, maintenance: 4, space: 5 },
    bio: "High-energy, needs space and daily exercise. Great running buddy.",
    photo: "🦮",
    isAdoptable: true,
  },
  {
    id: "PL-7781",
    name: "Coco",
    breed: "Puspin",
    species: "Cat",
    age: "6 yrs",
    sex: "Female",
    ownerName: "M. Reyes",
    ownerContact: "0917-555-7781",
    vaxStatus: "Current",
    vaxLastDose: "Nov 30, 2025",
    vaxNextDose: "Nov 30, 2026",
    microchipId: "PH-NFC-7781-F6",
    lastSeen: "Libertad, Butuan City",
    lastSeenTime: "5 mins ago",
    vectors: { activity: 2, noise: 1, maintenance: 2, space: 1 },
    bio: "Senior cat. Quiet, affectionate, perfect for small spaces.",
    photo: "😺",
    isAdoptable: false,
  },
];

export const vaccinationLogs: VaccinationLog[] = [
  { id: "v1", petId: "PL-8892", vaccine: "Rabies", date: "Oct 12, 2024", vet: "Dr. Santos", notes: "Annual booster" },
  { id: "v2", petId: "PL-8892", vaccine: "5-in-1", date: "Oct 12, 2024", vet: "Dr. Santos", notes: "DHPPi + Lepto" },
  { id: "v3", petId: "PL-1043", vaccine: "Rabies", date: "Mar 04, 2026", vet: "Dr. Lim", notes: "Annual booster" },
  { id: "v4", petId: "PL-1043", vaccine: "5-in-1", date: "Mar 04, 2026", vet: "Dr. Lim", notes: "DHPPi + Lepto" },
];

export const scanLogs: ScanLog[] = [
  { id: "s1", petId: "PL-8892", location: "Ampayon Brgy. Hall", time: "Just now", scannedBy: "Tier-1 Civilian" },
  { id: "s2", petId: "PL-8892", location: "Libertad Market", time: "Yesterday 4:12 PM", scannedBy: "Tier-2 Vet (Dr. Lim)" },
  { id: "s3", petId: "PL-8892", location: "CAVD Pound", time: "3 days ago", scannedBy: "Tier-3 Admin" },
];

export const ordinances = [
  {
    title: "Anti-Rabies Act (RA 9482)",
    summary: "All dogs 3 months and older must be vaccinated against rabies annually. Owners are responsible for keeping vaccination records.",
  },
  {
    title: "Animal Welfare Act (RA 8485)",
    summary: "Cruelty, abandonment, and neglect of any animal is punishable. Report violations to the City Veterinary Office.",
  },
  {
    title: "Butuan City Pet Registration Ordinance",
    summary: "All household pets must be registered with the CAVD. Microchip or NFC tag is provided upon registration.",
  },
];

export const biteProtocol = [
  { step: 1, title: "Wash the wound", detail: "Clean with soap and running water for at least 15 minutes." },
  { step: 2, title: "Apply antiseptic", detail: "Use povidone-iodine or 70% alcohol to disinfect." },
  { step: 3, title: "Visit a Bite Center", detail: "Get post-exposure prophylaxis within 24 hours. Bring vaccination history if known." },
  { step: 4, title: "Report the animal", detail: "Scan the pet's tag if available, or report to CAVD with location and description." },
];

export function maskName(name: string): string {
  const parts = name.split(" ");
  return parts.map((p, i) => (i === 0 ? p[0] + "." : p[0] + "***")).join(" ");
}

export function maskContact(contact: string): string {
  return contact.slice(0, 4) + "-***-****";
}
