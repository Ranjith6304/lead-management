
export function validateLead(lead) {
const errors = {};
if (!lead.name.trim()){
     errors.name = 'Name is required';
    }
if (!lead.email.trim()){
     errors.email = 'Email is required';
    }
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    errors.email = 'Invalid email format';
    }
if (lead.phone && !/^\d{7,15}$/.test(lead.phone)) {
    errors.phone = 'Phone must be 7-15 digits';
    }
return errors;
}