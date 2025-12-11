// src/components/auth/ForgotPassword.tsx
"use client";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useState } from "react";

export const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Call your backend
    setSent(true);
  };

  return (
    <div className="max-w-md mx-auto text-center">
      {sent ? (
        <p className="text-green-400">Check your email — a reset link has been sent.</p>
      ) : (
        <>
          <h2 className="text-2xl font-bold mb-6">Forgot Password?</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" className="w-full">Send Reset Link</Button>
          </form>
        </>
      )}
    </div>
  );
};