import React, { useState, useEffect } from 'react';
import { validateLead } from '../utils/validate';

export default function EditLeadModal({ lead, onClose, onSave }) {
  const [form, setForm] = useState(lead || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(lead || {});
  }, [lead]);

  if (!lead) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateLead(form);
    if (Object.keys(errs).length) return setErrors(errs);
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
        <h2 className="text-lg font-semibold mb-4">Edit Lead</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name *" className="w-full border p-2" />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" className="w-full border p-2" />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full border p-2" />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

          <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="w-full border p-2" />

          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
