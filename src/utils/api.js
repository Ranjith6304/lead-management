
import { nextId, readAll, writeAll } from './storage';


const delay = (ms) => new Promise((res) => setTimeout(res, ms));


export async function fetchLeads() {
    await delay(200);
    return readAll();
}


export async function createLead(lead) {
    await delay(200);
    const list = readAll();
    const item = { ...lead, id: nextId(list), createdAt: new Date().toISOString() };
    writeAll([...list, item]);
    return item;
}


export async function updateLead(lead) {
    await delay(200);
    const list = readAll();
    const idx = list.findIndex((x) => x.id === lead.id);
    if (idx === -1) throw new Error('Not found');
    const updated = { ...list[idx], ...lead, updatedAt: new Date().toISOString() };
    list[idx] = updated;
    writeAll(list);
    return updated;
}


export async function deleteLead(id) {
    await delay(200);
    const list = readAll();
    writeAll(list.filter((x) => x.id !== id));
    return { ok: true };
}
