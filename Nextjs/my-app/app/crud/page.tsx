'use client';
import { getLocalStorageItem } from '../utils/storage';
import { useEffect, useState } from 'react';
const token = getLocalStorageItem('token');


interface User {
  id: number;
  name: string;
  age: number;
}

const API_BASE = 'http://localhost:3000/crud'; // adjust backend port if needed

export default function CrudPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [editingId, setEditingId] = useState<number | null>(null);


  // Fetch all users on load
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch(API_BASE, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json',    
          'Authorization': `Bearer ${token}`, 
 },});
    const data = await res.json();
    console.log("data", data)
    setUsers(data || []);
  };

  const handleSubmit = async () => {
    if (!name || !age) return alert('Name and age are required');

    if (editingId) {
      await fetch(`${API_BASE}/update/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json',    
          'Authorization': `Bearer ${token}`, 
 },body: JSON.stringify({ name, age })
      });
    } else {
      await fetch(`${API_BASE}/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',    
          'Authorization': `Bearer ${token}`, 
 },
        body: JSON.stringify({ name, age })
      });
    }

    resetForm();
    fetchUsers();
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setAge(user.age);
  };

  const handleDelete = async (id: number) => {
    await fetch(`${API_BASE}/delete/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json',    
          'Authorization': `Bearer ${token}`, 
  }
    });
    fetchUsers();
  };

  const resetForm = () => {
    setName('');
    setAge('');
    setEditingId(null);
  };
return (
  <div className="min-h-screen bg-gray-100 p-10 text-gray-800">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        User CRUD Dashboard
      </h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-2xl shadow-md mb-8 border">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          {editingId ? 'Update User' : 'Create User'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />

          <button
            onClick={handleSubmit}
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition"
          >
            {editingId ? 'Update' : 'Create'}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4 text-gray-700">ID</th>
              <th className="p-4 text-gray-700">Name</th>
              <th className="p-4 text-gray-700">Age</th>
              <th className="p-4 text-gray-700">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-gray-500"
                >
                  No users found
                </td>
              </tr>
            )}

            {users?.map((user) => (
              <tr
                key={user?.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4">{user?.id}</td>
                <td className="p-4">{user?.name}</td>
                <td className="p-4">{user?.age}</td>
                <td className="p-4 flex gap-3">
                  <button
                    onClick={() => handleEdit(user)}
                    className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

}
