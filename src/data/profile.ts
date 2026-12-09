interface Profile {
  name?: string;
  role: string;
  intro: string;
  about: string;
  expertise: string[];
  experience: {
    role: string;
    organization: string;
    period: string;
    summary: string;
  }[];
  cv?: string;
  email?: string;
  github?: string;
  linkedin?: string;
}

export const profile: Profile = {
  role: 'Developer',
  intro: 'Saya belajar teknologi baru dengan membangun proyek.',
  about: 'Saya menggunakan proyek pribadi untuk mencoba teknologi yang berbeda dan memahami kapan masing-masing cocok dipakai.',
  expertise: [],
  experience: [],
};
