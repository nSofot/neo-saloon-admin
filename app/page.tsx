
"use client";

import { useState } from "react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";
import axios from "axios";
import api from "@/lib/api";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const response = await api.post("/api/auth", {
        email: email,
        password: password,
      });

      toast.success("Login successful!");
      window.location.href = "/dashboard"; // Redirect to dashboard after successful login

    } catch (error) {
      console.error("Login error:", error);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">

      <div className="mx-auto grid w-full max-w-sm gap-4">

        {/* Login Card */}
        <Card>

          {/* <CardHeader>
            <CardTitle>Login to your account</CardTitle>

            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader> */}

          {/* <form onSubmit={handleLogin}> */}

            <CardContent>
              <div className="flex flex-col gap-6">

                {/* Email */}
                <div className="grid gap-2">
                  <Label htmlFor="email-spacing">
                    Email
                  </Label>

                  <Input
                    id="email-spacing"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Password */}
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password-spacing">
                      Password
                    </Label>

                    <a
                      href="/forgot-password"
                      className="text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>

                  <Input
                    id="password-spacing"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

              </div>
            </CardContent>

            <CardFooter className="mt-2 flex-col gap-2">

              <Button
                type="button"
                className="w-full"
                onClick={handleLogin}
              >
                Login
              </Button>

            </CardFooter>

          {/* </form> */}

        </Card>
      </div>
    </div>
  );
}
