"use client";

import { useState } from "react";
import { account } from "@/lib/appwrite";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      await account.createEmailPasswordSession(email, password);
      router.push("/admin");
    } catch (error) {
      alert("Invalid login");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-[350px]"
      >
        <h2 className="text-2xl font-bold mb-6">
          Admin Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="input mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="input mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-[#007bff] hover:bg-[#0056b3] text-white w-full py-3 rounded-lg">
          Login
        </button>
      </form>
    </section>
  );
}