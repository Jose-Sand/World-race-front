"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleEdit = () => setIsEditing(true);
  const handleSave = () => setIsEditing(false);
  const handleDelete = () => {
    // Lógica para eliminar la cuenta (API call o backend request)
    alert("Account deleted");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <div className="bg-gray-800 p-6 rounded-lg shadow-md w-96">
        {isEditing ? (
          <>
            <input
              type="text"
              className="w-full p-2 mb-3 bg-gray-700 rounded"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
            <input
              type="email"
              className="w-full p-2 mb-3 bg-gray-700 rounded"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
            <button
              onClick={handleSave}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg"
            >
              Save Changes
            </button>
          </>
        ) : (
          <>
            <p className="mb-2"><strong>Name:</strong> {user.name}</p>
            <p className="mb-4"><strong>Email:</strong> {user.email}</p>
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
