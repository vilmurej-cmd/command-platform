"use client";

export interface UserProfile {
  name: string;
  email: string;
  industry: string;
  biggestStress: string[];
  energyPeak: string;
  balanceTarget: { work: number; home: number; personal: number };
  onboarded: boolean;
}

const DEFAULT_USER: UserProfile = {
  name: "",
  email: "",
  industry: "",
  biggestStress: [],
  energyPeak: "",
  balanceTarget: { work: 50, home: 30, personal: 20 },
  onboarded: false,
};

export function getUser(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_USER;
  try {
    const stored = localStorage.getItem("command_user");
    return stored ? JSON.parse(stored) : DEFAULT_USER;
  } catch {
    return DEFAULT_USER;
  }
}

export function saveUser(user: Partial<UserProfile>) {
  if (typeof window === "undefined") return;
  const current = getUser();
  const updated = { ...current, ...user };
  localStorage.setItem("command_user", JSON.stringify(updated));
  return updated;
}

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  const user = getUser();
  return Boolean(user.email);
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("command_user");
}
