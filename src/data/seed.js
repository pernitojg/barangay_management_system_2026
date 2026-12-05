export const seedData = {
  residents: [
    { id: 'r-1001', residentId: 'BRG-2026-001', firstName: 'Maria', middleName: 'Santos', lastName: 'Reyes', birthdate: '1989-04-12', gender: 'Female', civilStatus: 'Married', address: 'Blk 4 Lot 8, Mabini St.', contact: '0917 123 4567', occupation: 'Public school teacher' },
    { id: 'r-1002', residentId: 'BRG-2026-002', firstName: 'Juan', middleName: 'Dela Cruz', lastName: 'Santos', birthdate: '1978-11-03', gender: 'Male', civilStatus: 'Married', address: 'Purok 2, Rizal Avenue', contact: '0918 234 5678', occupation: 'Tricycle driver' },
    { id: 'r-1003', residentId: 'BRG-2026-003', firstName: 'Ana', middleName: 'Garcia', lastName: 'Mendoza', birthdate: '2001-02-20', gender: 'Female', civilStatus: 'Single', address: 'Sitio Maligaya, Phase 1', contact: '0920 345 6789', occupation: 'College student' },
    { id: 'r-1004', residentId: 'BRG-2026-004', firstName: 'Roberto', middleName: 'Lim', lastName: 'Aquino', birthdate: '1966-08-15', gender: 'Male', civilStatus: 'Widowed', address: 'Purok 5, Bonifacio St.', contact: '0919 456 7890', occupation: 'Retired' },
    { id: 'r-1005', residentId: 'BRG-2026-005', firstName: 'Liza', middleName: 'Cruz', lastName: 'Villanueva', birthdate: '1995-06-08', gender: 'Female', civilStatus: 'Single', address: 'Blk 2 Lot 11, Sampaguita St.', contact: '0921 567 8901', occupation: 'Small business owner' },
    { id: 'r-1006', residentId: 'BRG-2026-006', firstName: 'Emmanuel', middleName: 'Ramos', lastName: 'Garcia', birthdate: '1983-01-27', gender: 'Male', civilStatus: 'Married', address: 'Purok 1, Mabini St.', contact: '0922 678 9012', occupation: 'Barangay health worker' },
  ],
  households: [
    { id: 'h-1', householdNo: 'HH-2026-001', head: 'Maria Santos Reyes', address: 'Blk 4 Lot 8, Mabini St.', members: 'Maria Santos Reyes, Pedro Reyes, Sofia Reyes', contact: '0917 123 4567' },
    { id: 'h-2', householdNo: 'HH-2026-002', head: 'Juan Dela Cruz Santos', address: 'Purok 2, Rizal Avenue', members: 'Juan Dela Cruz Santos, Pilar Santos', contact: '0918 234 5678' },
    { id: 'h-3', householdNo: 'HH-2026-003', head: 'Roberto Lim Aquino', address: 'Purok 5, Bonifacio St.', members: 'Roberto Lim Aquino', contact: '0919 456 7890' },
  ],
  documents: [
    { id: 'd-1', requestNo: 'DR-2026-018', resident: 'Ana Garcia Mendoza', type: 'Certificate of Residency', date: '2026-04-08', purpose: 'School enrollment', status: 'Pending' },
    { id: 'd-2', requestNo: 'DR-2026-017', resident: 'Liza Cruz Villanueva', type: 'Barangay Clearance', date: '2026-04-07', purpose: 'Employment requirement', status: 'Processing' },
    { id: 'd-3', requestNo: 'DR-2026-016', resident: 'Juan Dela Cruz Santos', type: 'Business Clearance', date: '2026-04-06', purpose: 'Sari-sari store renewal', status: 'Approved' },
    { id: 'd-4', requestNo: 'DR-2026-015', resident: 'Maria Santos Reyes', type: 'Certificate of Indigency', date: '2026-04-05', purpose: 'Medical assistance', status: 'Released' },
  ],
  complaints: [
    { id: 'c-1', complainant: 'Roberto Lim Aquino', subject: 'Late-night noise', details: 'Loud music from a nearby residence after 10 PM.', date: '2026-04-06', status: 'Under Investigation', resolution: '' },
    { id: 'c-2', complainant: 'Maria Santos Reyes', subject: 'Uncollected waste', details: 'Waste has not been collected on Mabini Street for two days.', date: '2026-04-04', status: 'Pending', resolution: '' },
    { id: 'c-3', complainant: 'Juan Dela Cruz Santos', subject: 'Blocked drainage', details: 'Drainage near Purok 2 is blocked and causing flooding.', date: '2026-04-01', status: 'Resolved', resolution: 'Cleared by the barangay maintenance team on April 3.' },
  ],
  announcements: [
    { id: 'an-1', title: 'Community Clean-up Drive', description: 'Join us for our monthly clean-up drive. Volunteers are welcome; gloves and bags will be provided.', date: '2026-04-12', category: 'Community' },
    { id: 'an-2', title: 'Free Health Check-up', description: 'Free blood pressure and wellness checks at the barangay hall. Please bring your health record booklet.', date: '2026-04-15', category: 'Health' },
    { id: 'an-3', title: 'Office Schedule Advisory', description: 'The barangay office will close at noon on Friday for staff training.', date: '2026-04-17', category: 'Advisory' },
  ],
};
