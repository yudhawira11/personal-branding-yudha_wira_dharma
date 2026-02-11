import { useEffect, useMemo, useState } from "react";
import {
  getBrandingData,
  sendContactMessage,
  type BrandingData,
  type ContactPayload,
  type Project,
} from "../models/branding";

type ThemeMode = "light" | "dark";
type ContactStatus = "idle" | "sending" | "success" | "error";

type BrandingControllerState = {
  data: BrandingData | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  theme: ThemeMode;
  toggleTheme: () => void;
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  filteredProjects: Project[];
  contactStatus: ContactStatus;
  contactFeedback: string | null;
  submitContact: (payload: ContactPayload) => Promise<boolean>;
};

function resolveInitialTheme(): ThemeMode {
  const stored = window.localStorage.getItem("theme-mode");
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useBrandingController(): BrandingControllerState {
  const [data, setData] = useState<BrandingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => resolveInitialTheme());
  const [activeCategory, setActiveCategory] = useState("All");
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle");
  const [contactFeedback, setContactFeedback] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme-mode", theme);
  }, [theme]);

  const refresh = async () => {
    setLoading(true);
    setError(null);

    try {
      const brandingData = await getBrandingData();
      setData(brandingData);
      setActiveCategory("All");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const categories = useMemo(() => {
    if (!data) {
      return ["All"];
    }

    return ["All", ...new Set(data.projects.map((project) => project.category))];
  }, [data]);

  const filteredProjects = useMemo(() => {
    if (!data) {
      return [];
    }

    if (activeCategory === "All") {
      return data.projects;
    }

    return data.projects.filter((project) => project.category === activeCategory);
  }, [data, activeCategory]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const submitContact = async (payload: ContactPayload) => {
    setContactStatus("sending");
    setContactFeedback(null);

    try {
      const response = await sendContactMessage(payload);
      setContactStatus("success");
      setContactFeedback(response.message);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal mengirim pesan.";
      setContactStatus("error");
      setContactFeedback(message);
      return false;
    }
  };

  return {
    data,
    loading,
    error,
    refresh,
    theme,
    toggleTheme,
    categories,
    activeCategory,
    setActiveCategory,
    filteredProjects,
    contactStatus,
    contactFeedback,
    submitContact,
  };
}
