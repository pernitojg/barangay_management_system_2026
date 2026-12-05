const residentFields = [
  { name: 'firstName', label: 'First name', required: true },
  { name: 'middleName', label: 'Middle name' },
  { name: 'lastName', label: 'Last name', required: true },
  { name: 'birthdate', label: 'Birthdate', type: 'date', required: true },
  { name: 'gender', label: 'Gender', type: 'select', options: ['Female', 'Male', 'Prefer not to say'], required: true },
  { name: 'civilStatus', label: 'Civil status', type: 'select', options: ['Single', 'Married', 'Widowed', 'Separated'], required: true },
  { name: 'address', label: 'Complete address', required: true, wide: true },
  { name: 'contact', label: 'Contact number', type: 'tel' },
  { name: 'occupation', label: 'Occupation' },
];

export const pageConfigs = {
  residents: {
    title: 'Residents', singular: 'Resident', collection: 'residents',
    description: 'Manage your barangay resident registry.',
    search: ['firstName', 'middleName', 'lastName', 'residentId', 'address'],
    filters: [
      { name: 'gender', label: 'All genders', options: ['Female', 'Male', 'Prefer not to say'] },
      { name: 'civilStatus', label: 'All civil statuses', options: ['Single', 'Married', 'Widowed', 'Separated'] },
    ],
    fields: residentFields,
    columns: [
      { label: 'Resident', render: (r) => <><b>{r.firstName} {r.middleName} {r.lastName}</b><small>{r.residentId}</small></> },
      { label: 'Age / Gender', render: (r) => `${getAge(r.birthdate)} yrs · ${r.gender}` },
      { label: 'Address', key: 'address' }, { label: 'Contact', key: 'contact' }, { label: 'Civil status', key: 'civilStatus' },
    ],
  },
  households: {
    title: 'Households', singular: 'Household', collection: 'households',
    description: 'Register households and manage their family members.',
    search: ['householdNo', 'head', 'address', 'members'],
    fields: [
      { name: 'householdNo', label: 'Household number', required: true },
      { name: 'head', label: 'Household head', required: true },
      { name: 'address', label: 'Complete address', required: true, wide: true },
      { name: 'members', label: 'Family members (comma separated)', type: 'textarea', required: true, wide: true },
      { name: 'contact', label: 'Contact number', type: 'tel' },
    ],
    columns: [
      { label: 'Household', render: (r) => <><b>{r.householdNo}</b><small>{(r.members || '').split(',').filter(Boolean).length} family members</small></> },
      { label: 'Household head', key: 'head' }, { label: 'Address', key: 'address' }, { label: 'Contact', key: 'contact' },
    ],
  },
  documents: {
    title: 'Document Requests', singular: 'Document request', collection: 'documents',
    description: 'Track certificates and clearances requested by residents.',
    search: ['requestNo', 'resident', 'type', 'purpose'],
    filters: [
      { name: 'type', label: 'All document types', options: ['Barangay Clearance', 'Certificate of Residency', 'Certificate of Indigency', 'Business Clearance'] },
      { name: 'status', label: 'All statuses', options: ['Pending', 'Processing', 'Approved', 'Released', 'Rejected'] },
    ],
    fields: [
      { name: 'requestNo', label: 'Request number', required: true }, { name: 'resident', label: 'Resident name', required: true },
      { name: 'type', label: 'Document type', type: 'select', options: ['Barangay Clearance', 'Certificate of Residency', 'Certificate of Indigency', 'Business Clearance'], required: true },
      { name: 'date', label: 'Request date', type: 'date', required: true }, { name: 'purpose', label: 'Purpose', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Processing', 'Approved', 'Released', 'Rejected'], required: true },
    ],
    columns: [
      { label: 'Request', render: (r) => <><b>{r.requestNo}</b><small>{r.resident}</small></> },
      { label: 'Document type', key: 'type' }, { label: 'Purpose', key: 'purpose' }, { label: 'Date', key: 'date' }, { label: 'Status', status: true },
    ],
  },
  complaints: {
    title: 'Complaints', singular: 'Complaint', collection: 'complaints',
    description: 'Record concerns and follow them through resolution.',
    search: ['complainant', 'subject', 'details'],
    filters: [{ name: 'status', label: 'All statuses', options: ['Pending', 'Under Investigation', 'Resolved', 'Rejected'] }],
    fields: [
      { name: 'complainant', label: 'Complainant', required: true }, { name: 'subject', label: 'Complaint subject', required: true },
      { name: 'date', label: 'Date filed', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Under Investigation', 'Resolved', 'Rejected'], required: true },
      { name: 'details', label: 'Details', type: 'textarea', required: true, wide: true },
      { name: 'resolution', label: 'Resolution notes', type: 'textarea', wide: true },
    ],
    columns: [
      { label: 'Complaint', render: (r) => <><b>{r.subject}</b><small>Filed by {r.complainant}</small></> },
      { label: 'Date filed', key: 'date' }, { label: 'Resolution notes', render: (r) => r.resolution || '—' }, { label: 'Status', status: true },
    ],
  },
  announcements: {
    title: 'Announcements', singular: 'Announcement', collection: 'announcements',
    description: 'Share important barangay updates with the community.',
    search: ['title', 'description', 'category'],
    fields: [
      { name: 'title', label: 'Announcement title', required: true, wide: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Community', 'Health', 'Advisory', 'Public Safety', 'Events'], required: true },
      { name: 'date', label: 'Publication date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true, wide: true },
    ],
    columns: [
      { label: 'Announcement', render: (r) => <><b>{r.title}</b><small>{r.description}</small></> },
      { label: 'Category', key: 'category' }, { label: 'Date', key: 'date' },
    ],
  },
};

function getAge(value) {
  if (!value) return '—';
  const birth = new Date(value);
  let age = new Date().getFullYear() - birth.getFullYear();
  if (new Date() < new Date(new Date().setFullYear(birth.getFullYear()))) age--;
  return age;
}
