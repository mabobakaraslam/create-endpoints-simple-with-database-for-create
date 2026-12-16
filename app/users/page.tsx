// File: page.tsx located in app/users/

"use client";

import { useEffect, useState } from "react";

interface UserItem {
  email: string;
  name: string;
  fname: string;
  status: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let ignore = false;

    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/users/all");

        if (!response.ok) {
          throw new Error("Could not load users");
        }

        const data: UserItem[] = await response.json();

        if (!ignore) {
          setUsers(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error ? err.message : "Something went wrong"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      {loading && <p>Loading users...</p>}

      {!loading && !error && (
        <>
          {users.length === 0 && <p>No users found.</p>}

          {users.length > 0 && (
            // overflow-x-auto lets the table scroll sideways on small screens
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border text-left">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border px-3 py-2">#</th>
                    <th className="border px-3 py-2">Name</th>
                    <th className="border px-3 py-2">Father Name</th>
                    <th className="border px-3 py-2">Email</th>
                    <th className="border px-3 py-2">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.email}>
                      <td className="border px-3 py-2">{index + 1}</td>
                      <td className="border px-3 py-2">{user.name}</td>
                      <td className="border px-3 py-2">{user.fname}</td>
                      <td className="border px-3 py-2">{user.email}</td>
                      <td className="border px-3 py-2">{user.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
