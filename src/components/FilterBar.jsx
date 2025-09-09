import React from 'react';


export const STATUS = ['New', 'Contacted', 'Qualified', 'Lost'];
export const PRIORITY = ['High', 'Medium', 'Low'];
export const SOURCE = ['Website', 'Referral', 'Social Media', 'Event', 'Other'];


export default function FilterBar({ search, setSearch, status, setStatus, source, setSource, priority, setPriority }) {
    return (
        <div className="bg-white border rounded-lg p-4 flex flex-col md:flex-row gap-3 md:items-end">
            <input
                placeholder="Search name, email, phone, company"
                className="flex-1 border rounded-md px-3 py-2"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border rounded-md px-3 py-2">
                <option value="">All Status</option>
                {STATUS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={source} onChange={(e) => setSource(e.target.value)} className="border rounded-md px-3 py-2">
                <option value="">All Sources</option>
                {SOURCE.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border rounded-md px-3 py-2">
                <option value="">All Priorities</option>
                {PRIORITY.map((s) => <option key={s}>{s}</option>)}
            </select>
        </div>
    );
}