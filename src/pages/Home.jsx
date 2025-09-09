
import React, { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header';
import LeadForm from '../components/LeadForm';
import LeadList from '../components/LeadList';
import FilterBar from '../components/FilterBar';
import Alert from '../components/Alert';
import EditLeadModal from '../components/EditLeadModal';
import { createLead, deleteLead, fetchLeads, updateLead } from '../utils/api';

export default function Home() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [priority, setPriority] = useState('');

  const [editing, setEditing] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchLeads();
        setLeads(data);
      } catch (e) {
        setAlert({ type: 'error', message: 'Failed to load leads.' });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const addLead = async (lead) => {
    try {
      const created = await createLead(lead);
      setLeads((prev) => [...prev, created]);
      setAlert({ type: 'success', message: 'Lead added successfully.' });


      setSearch('');
      setStatus('');
      setSource('');
      setPriority('');
    } catch (e) {
      setAlert({ type: 'error', message: 'Could not add lead.' });
    }
  };

  const onDelete = async (id) => {
    await deleteLead(id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const onUpdate = async (lead) => {
    const updated = await updateLead(lead);
    setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));


    setEditing(null);
    setAlert({ type: 'success', message: 'Lead updated successfully.' });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      const matchesQ =
        !q || [l.name, l.email, l.phone, l.company].some((v) => v && v.toLowerCase().includes(q));
      const matchesStatus = !status || l.status === status;
      const matchesSource = !source || l.source === source;
      const matchesPriority = !priority || l.priority === priority;
      return matchesQ && matchesStatus && matchesSource && matchesPriority;
    });
  }, [leads, search, status, source, priority]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <div className="container mx-auto p-4 flex flex-col gap-4">
        {alert && (
          <Alert type={alert.type} onClose={() => setAlert(null)}>
            {alert.message}
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1">
            <LeadForm onSubmit={addLead} />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-4">
            <FilterBar
              search={search}
              setSearch={setSearch}
              status={status}
              setStatus={setStatus}
              source={source}
              setSource={setSource}
              priority={priority}
              setPriority={setPriority}
            />
            <LeadList
              leads={filtered}
              loading={loading}
              onDelete={onDelete}
              onEdit={(l) => setEditing(l)}
            />
            {editing && (
              <EditLeadModal
                lead={editing}
                onClose={() => setEditing(null)}
                onSave={onUpdate}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
