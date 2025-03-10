"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { UserResponse } from "../lib/definitions";
import { useAuth } from "@/context/auth.context";
import { toast } from "nextjs-toast-notify";

export default function ProfilePage() {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [userChanged, setUserChanged] = useState<UserResponse | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const {logout} = useAuth();

  const handleEdit = () => setIsEditing(true);
  const handleDelete = useCallback(async () => {
    // Lógica para eliminar la cuenta (API call o backend request)
    try {
      await fetch("/api/auth/user", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: user?.id }),
      });
      toast.success("Account deleted");
      logout();
      setShowConfirm(false);
    } catch {
      toast.error("Error deleting account");
    }

  }, [logout, user?.id]);

  const loadUser = useCallback(async () => {
    const userRequest = fetch("/api/auth/user");
    const userResponse = await userRequest;
    const userData = await userResponse.json();
    setUser(userData);
    setUserChanged(userData);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const lastName = formData.get("lastName");
    const email = formData.get("email");

    const response = await fetch("/api/auth/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, lastName, email, id: userChanged?.id }),
    });

    if (response.ok) {
      loadUser();
      setIsEditing(false);
      toast.success("Profile updated");
    } else {
      // Handle errors
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <div className="bg-gray-800 p-6 rounded-lg shadow-md w-96">
        {isEditing ? (
          <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={userChanged?.name}
              onChange={(e) => setUserChanged({ ...userChanged!, name: e.target.value })}
              className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="John"
              required
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Your Last Name
            </label>
            <input
              type="text"
              name="lastName"
              onChange={(e) => setUserChanged({ ...userChanged!, lastName: e.target.value })}
              value={userChanged?.lastName}
              id="lastName"
              className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Smith"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Your email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              onChange={(e) => setUserChanged({ ...userChanged!, email: e.target.value })}
              value={userChanged?.email}
              className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="name@company.com"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300"
          >
            Save Changes
          </button>

        </form>
        ) : (
          <>
            <p className="mb-2"><strong>Name:</strong> {user?.name}</p>
            <p className="mb-2"><strong>Last Name:</strong> {user?.lastName}</p>
            <p className="mb-4"><strong>Email:</strong> {user?.email}</p>
            <button
              onClick={handleEdit}
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded-lg mb-3"
            >
              Edit Profile
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
            >
              Delete Account
            </button>
          </>
        )}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-gray-800 p-6 rounded-lg shadow-md text-center">
            <p className="mb-4">Are you sure you want to delete your account?</p>
            <div className="flex gap-4">
              <button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
