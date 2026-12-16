// File: page.tsx located in app/users/create/
 
"use client";
 
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
 
interface UserForm {
  name: string;
  fname: string;
  email: string;
  password: string;
  status: string;
}
 
const emptyForm: UserForm = {
  name: "",
  fname: "",
  email: "",
  password: "",
  status: "active",
};
 
export default function CreateUserPage() {
  const [form, setForm] = useState<UserForm>(emptyForm);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
 
  // One function updates every input, using the input's name attribute
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stop the browser from reloading the page
    setError("");
    setSuccess("");
    setSubmitting(true);
 
    try {
      const response = await fetch("/api/users/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
 
      const data = await response.json();
 
      if (!response.ok) {
        throw new Error(data.error ?? "Could not create user");
      }
 
      setSuccess(data.message);
      setForm(emptyForm); // clear the form
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };
 
  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create New User</h1>
 
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="name" className="block mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
 
        <div>
          <label htmlFor="fname" className="block mb-1">
            Father Name
          </label>
          <input
            id="fname"
            name="fname"
            value={form.fname}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
 
        <div>
          <label htmlFor="email" className="block mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
 
        <div>
          <label htmlFor="password" className="block mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>
 
        <div>
          <label htmlFor="status" className="block mb-1">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
 
        {error && <p className="text-red-600">{error}</p>}
        {success && <p className="text-green-600">{success}</p>}
 
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 border rounded disabled:opacity-50 cursor-pointer"
          >
            {submitting ? "Saving..." : "Create User"}
          </button>
 
          <Link href="/users" className="underline">
            View All Users
          </Link>
        </div>
      </form>
    </main>
  );
}