import { apiGet, apiPost } from "../api/client";

export type Profile = {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
};

export type Stat = {
  label: string;
  value: string;
};

export type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  year: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  detail: string;
};

export type Testimonial = {
  name: string;
  quote: string;
};

export type BrandingData = {
  profile: Profile;
  stats: Stat[];
  skills: string[];
  projects: Project[];
  timeline: TimelineItem[];
  testimonials: Testimonial[];
};

type BrandingResponse = {
  data: BrandingData;
};

export type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

type ContactResponse = {
  data: {
    sent: boolean;
    message: string;
  };
};

export async function getBrandingData(): Promise<BrandingData> {
  const response = await apiGet<BrandingResponse>("/api/v1/branding");
  return response.data;
}

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResponse["data"]> {
  const response = await apiPost<ContactResponse, ContactPayload>("/api/v1/contact", payload);
  return response.data;
}
