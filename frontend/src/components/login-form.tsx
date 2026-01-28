"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import Link from "next/link";

/**
 * LoginForm component renders a login form UI for the NBA App.
 *
 * Features:
 * - Title: "NBA App Login"
 * - Username and password fields with validation
 * - Login button with loading state
 * - Remember me checkbox
 * - Forgot password link
 *
 * Uses shadcn/ui components and Tailwind CSS for styling.
 *
 * Accessibility:
 * - Proper labels and aria attributes for error messages
 * - Disabled states for inputs and button during submission
 *
 * Validation:
 * - Username and password are required
 * - User-friendly error messages are displayed below each field
 *
 * Example usage:
 *   <LoginForm />
 */
export default function LoginForm() {
  // State for username input field
  const [username, setUsername] = useState("");
  // State for password input field
  const [password, setPassword] = useState("");
  // State for remember me checkbox
  const [remember, setRemember] = useState(false);
  // State for error messages for each field
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  // State to indicate if form is being submitted
  const [submitting, setSubmitting] = useState(false);

  /**
   * Validates the form fields and returns an object with error messages.
   * @returns {Object} errors - Error messages for username and password fields
   */
  const validate = () => {
    const newErrors: { username?: string; password?: string } = {};
    if (!username.trim()) {
      newErrors.username = "Username is required.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    }
    return newErrors;
  };

  /**
   * Handles form submission, validates fields, and simulates async login.
   * Shows error messages if validation fails.
   * @param e React.FormEvent - Form submit event
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      // Do not submit if there are validation errors
      return;
    }
    setSubmitting(true);
    // Simulate async login (replace with real logic as needed)
    setTimeout(() => {
      setSubmitting(false);
      // Success logic here (e.g., redirect, show toast, etc.)
    }, 1000);
  };

  return (
    <div className="w-full max-w-sm mx-auto mt-20 p-8 bg-white rounded-lg shadow-md">
      {/* Login form title */}
      <h1 className="text-2xl font-bold mb-6 text-center">NBA App Login</h1>
      {/* Login form */}
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Username field */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username
          </label>
          <Input
            id="username"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Enter your username"
            autoComplete="username"
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? "username-error" : undefined}
            disabled={submitting}
          />
          {/* Username error message */}
          {errors.username && (
            <p id="username-error" className="mt-1 text-xs text-red-600">
              {errors.username}
            </p>
          )}
        </div>
        {/* Password field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            disabled={submitting}
          />
          {/* Password error message */}
          {errors.password && (
            <p id="password-error" className="mt-1 text-xs text-red-600">
              {errors.password}
            </p>
          )}
        </div>
        {/* Remember me and forgot password row */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              id="remember"
              checked={remember}
              onCheckedChange={checked => setRemember(!!checked)}
              disabled={submitting}
            />
            Remember me
          </label>
          <Link href="#" className="text-sm text-blue-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        {/* Login button */}
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
