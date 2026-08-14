import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AuthPage } from "./auth";
import { z } from "zod";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Create your account" },
      { name: "description", content: "Join RBLXTOOLS today." },
    ],
  }),
  validateSearch: z.object({
    ref: z.string().optional(),
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const { ref } = Route.useSearch();

  useEffect(() => {
    if (ref) {
      localStorage.setItem("referral_by", ref);
    }
  }, [ref]);

  return <AuthPage initialView="signup" />;
}