
import React from 'react';

export default function LeadList({ leads, loading, onDelete, onEdit }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">
      <h2 className="text-lg font-semibold p-4 border-b">Lead List</h2>
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Phone</th>
            <th className="px-4 py-2 text-left">Notes</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} className="p-4 text-center">Loading…</td>
            </tr>
          ) : leads.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-4 text-center">No leads yet.</td>
            </tr>
          ) : (
            leads.map((l, idx) => (
              <tr key={l.id} className={`${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-t`}>
                <td className="p-2 px-4 ">{l.name}</td>
                <td className="p-2 px-4 ">{l.email}</td>
                <td className="p-2 px-4 ">{l.phone || '—'}</td>
                <td className="p-2 px-4 ">{l.notes || '—'}</td>
                <td className="p-2 px-4  space-x-2">
                 
                  <button onClick={() => onEdit(l)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition">Edit</button>
                  <button onClick={() => onDelete(l.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
