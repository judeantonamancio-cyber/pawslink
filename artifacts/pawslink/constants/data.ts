export type VaxStatus = "Current" | "Due Soon" | "Expired";
export type Role = "civilian" | "vet" | "admin";

export interface Pet {
  id: string;
  name: string;
  breed: string;
  species: "Dog" | "Cat";
  sex: "Male" | "Female";
  age: string;
  color: string;
  microchip: string;
  owner: string;
  ownerContact: string;
  vaxStatus: VaxStatus;
  vaxLastDose: string;
  vaxNextDose: string;
  bio: string;
  isAdoptable: boolean;
  isMine: boolean;
  vectors: {
    activity: number;
    noise: number;
    maintenance: number;
    space: number;
  };
}

export interface VaxLog {
  petId: string;
  vaccine: string;
  date: string;
  vetName: string;
  clinic: string;
  batchNo: string;
}

export interface ScanLog {
  petId: string;
  location: string;
  scannedBy: string;
  ts: string;
}

export interface Ordinance {
  code: string;
  title: string;
  summary: string;
}

export const PETS: Pet[] = [
  {
    id: "PL-8892",
    name: "Bantay",
    breed: "Aspin Mix",
    species: "Dog",
    sex: "Male",
    age: "3 yrs",
    color: "Brown & White",
    microchip: "PH-NFC-8892-A1",
    owner: "Juan Dela Cruz",
    ownerContact: "0917-552-1188",
    vaxStatus: "Expired",
    vaxLastDose: "2024-08-12",
    vaxNextDose: "Overdue 47 days",
    bio: "Friendly aspin found near Banza. Loves long walks and tricycle rides.",
    isAdoptable: false,
    isMine: true,
    vectors: { activity: 4, noise: 3, maintenance: 2, space: 4 },
  },
  {
    id: "PL-1024",
    name: "Mochi",
    breed: "Shih Tzu",
    species: "Dog",
    sex: "Female",
    age: "2 yrs",
    color: "Cream",
    microchip: "PH-NFC-1024-B2",
    owner: "Juan Dela Cruz",
    ownerContact: "0917-552-1188",
    vaxStatus: "Current",
    vaxLastDose: "2026-02-04",
    vaxNextDose: "2027-02-04",
    bio: "Indoor lapdog, fully vaccinated and spayed.",
    isAdoptable: false,
    isMine: true,
    vectors: { activity: 2, noise: 2, maintenance: 4, space: 2 },
  },
  {
    id: "PL-2210",
    name: "Whiskers",
    breed: "Puspin",
    species: "Cat",
    sex: "Female",
    age: "4 yrs",
    color: "Tabby",
    microchip: "PH-NFC-2210-C3",
    owner: "Juan Dela Cruz",
    ownerContact: "0917-552-1188",
    vaxStatus: "Due Soon",
    vaxLastDose: "2025-06-01",
    vaxNextDose: "2026-06-01",
    bio: "Quiet rescue cat. Prefers calm households.",
    isAdoptable: false,
    isMine: true,
    vectors: { activity: 2, noise: 1, maintenance: 2, space: 2 },
  },
  {
    id: "PL-5501",
    name: "Rocky",
    breed: "Aspin",
    species: "Dog",
    sex: "Male",
    age: "1 yr",
    color: "Black",
    microchip: "PH-NFC-5501-D4",
    owner: "CAVD Shelter",
    ownerContact: "CAVD Hotline",
    vaxStatus: "Current",
    vaxLastDose: "2026-01-10",
    vaxNextDose: "2027-01-10",
    bio: "Energetic young aspin, loves to play. Best with active families and yard space.",
    isAdoptable: true,
    isMine: false,
    vectors: { activity: 5, noise: 4, maintenance: 3, space: 5 },
  },
  {
    id: "PL-5502",
    name: "Luna",
    breed: "Puspin",
    species: "Cat",
    sex: "Female",
    age: "2 yrs",
    color: "Black & White",
    microchip: "PH-NFC-5502-E5",
    owner: "CAVD Shelter",
    ownerContact: "CAVD Hotline",
    vaxStatus: "Current",
    vaxLastDose: "2025-11-22",
    vaxNextDose: "2026-11-22",
    bio: "Calm and affectionate. Perfect apartment companion.",
    isAdoptable: true,
    isMine: false,
    vectors: { activity: 2, noise: 1, maintenance: 2, space: 1 },
  },
  {
    id: "PL-5503",
    name: "Coco",
    breed: "Poodle Mix",
    species: "Dog",
    sex: "Female",
    age: "5 yrs",
    color: "Apricot",
    microchip: "PH-NFC-5503-F6",
    owner: "CAVD Shelter",
    ownerContact: "CAVD Hotline",
    vaxStatus: "Current",
    vaxLastDose: "2025-12-05",
    vaxNextDose: "2026-12-05",
    bio: "Gentle senior. Loves lounging and short walks. Ideal for first-time adopters.",
    isAdoptable: true,
    isMine: false,
    vectors: { activity: 2, noise: 2, maintenance: 4, space: 3 },
  },
];

export const VAX_LOGS: VaxLog[] = [
  {
    petId: "PL-8892",
    vaccine: "Anti-Rabies (3rd dose)",
    date: "2024-08-12",
    vetName: "Dr. M. Reyes",
    clinic: "CAVD Vet Office",
    batchNo: "RAB-2024-0812",
  },
  {
    petId: "PL-8892",
    vaccine: "5-in-1",
    date: "2024-03-04",
    vetName: "Dr. M. Reyes",
    clinic: "CAVD Vet Office",
    batchNo: "5N1-2024-0304",
  },
  {
    petId: "PL-1024",
    vaccine: "Anti-Rabies",
    date: "2026-02-04",
    vetName: "Dr. L. Tan",
    clinic: "Butuan Pet Clinic",
    batchNo: "RAB-2026-0204",
  },
];

export const SCAN_LOGS: ScanLog[] = [
  { petId: "PL-8892", location: "Brgy. Banza", scannedBy: "Barangay Tanod", ts: "Today 09:42" },
  { petId: "PL-8892", location: "CAVD Office", scannedBy: "Dr. Reyes", ts: "Yesterday 14:10" },
  { petId: "PL-8892", location: "Brgy. Libertad", scannedBy: "Animal Control", ts: "3 days ago" },
];

export const ORDINANCES: Ordinance[] = [
  {
    code: "City Ord. 2891",
    title: "Mandatory Anti-Rabies Vaccination",
    summary: "All dogs and cats over 3 months old must receive annual anti-rabies vaccination.",
  },
  {
    code: "City Ord. 3104",
    title: "Responsible Pet Ownership Act",
    summary: "Owners liable for damages caused by stray pets. Leash law enforced in public areas.",
  },
  {
    code: "RA 9482",
    title: "Anti-Rabies Act of 2007",
    summary: "National law mandating rabies control and bite-victim post-exposure protocol.",
  },
];

export const BITE_PROTOCOL: { step: number; action: string; detail: string }[] = [
  { step: 1, action: "Wash the wound", detail: "Soap and running water for at least 15 minutes." },
  { step: 2, action: "Apply antiseptic", detail: "Use povidone-iodine or 70% alcohol if available." },
  { step: 3, action: "Go to nearest ABTC", detail: "Animal Bite Treatment Center within 24 hours." },
  { step: 4, action: "Report the incident", detail: "Call CAVD hotline so the animal can be tracked and observed." },
];

export const HOTLINES = [
  { name: "CAVD Butuan", number: "(085) 342-XXXX" },
  { name: "Animal Bite Center", number: "0917-555-0102" },
  { name: "Stray Report Line", number: "0998-555-0234" },
];

// ---------- Helpers ----------

export function maskName(name: string): string {
  return name
    .split(" ")
    .map((w) => (w.length > 1 ? w[0] + "***" : w))
    .join(" ");
}

export function maskPhone(num: string): string {
  return num.replace(/-(\d{3})-(\d{4})/, "-***-****");
}

export function getPet(id: string): Pet | undefined {
  return PETS.find((p) => p.id === id);
}

export function getVaxLogs(id: string): VaxLog[] {
  return VAX_LOGS.filter((v) => v.petId === id);
}

export function getScanLogs(id: string): ScanLog[] {
  return SCAN_LOGS.filter((s) => s.petId === id);
}

// Cosine similarity for adoption matching (1-5 scale vectors)
export function cosineSim(a: number[], b: number[]): number {
  const dot = a.reduce((s, v, i) => s + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
  if (magA === 0 || magB === 0) return 0;
  return dot / (magA * magB);
}

export function adoptableMatches(profile: { activity: number; noise: number; maintenance: number; space: number }): { pet: Pet; score: number }[] {
  const userVec = [profile.activity, profile.noise, profile.maintenance, profile.space];
  return PETS.filter((p) => p.isAdoptable)
    .map((pet) => {
      const petVec = [pet.vectors.activity, pet.vectors.noise, pet.vectors.maintenance, pet.vectors.space];
      const score = Math.round(cosineSim(userVec, petVec) * 100);
      return { pet, score };
    })
    .sort((a, b) => b.score - a.score);
}

// Color palette for pet avatars (deterministic from ID)
const AVATAR_COLORS = ["#fca5a5", "#fcd34d", "#86efac", "#93c5fd", "#c4b5fd", "#f9a8d4", "#fdba74"];
export function avatarColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}
