import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Interactive Terminal Portfolio",
  description:
    "Explore Shadhujan Jeyachandran's projects, skills, and software engineering experience in an interactive terminal.",
  alternates: {
    canonical: "/cli",
  },
};

export default function CliLayout({ children }: { children: ReactNode }) {
  return children;
}
