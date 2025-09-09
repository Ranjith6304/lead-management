
import React, { useState } from 'react';
import { validateLead } from '../utils/validate';



const initial = { name: '', email: '', phone: '', notes: '', company: '', jobTitle: '', source: 'website', status: 'New', priority: 'high' };


export default function LeadForm({ onSubmit }) {
    const [form, setForm] = useState(initial);
    const [errors, setErrors] = useState({});


    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validateLead(form);
        if (Object.keys(errs).length) return setErrors(errs);
        onSubmit(form);
        setForm(initial);
        setErrors({});
    };


    return (
        <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Add New Lead</h2>
            <form onSubmit={handleSubmit} className=" space-y-4">
                
                <input name="name" value={form.name} onChange={handleChange} placeholder="Name *" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}


                <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}


                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}


                <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"/>


                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">Add Lead</button>
            </form>
        </div>
    );
}