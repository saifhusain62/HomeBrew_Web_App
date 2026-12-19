// All sample data for the HomeBrew demo workspace (BrightNest Cleaning).
// Frontend only — nothing here talks to a server.

export const workspace = {
  business: 'BrightNest Cleaning',
  owner: 'Daniel Carter',
  email: 'daniel.carter@demo.homebrew.app',
  today: 'Saturday, 19 December',
}

const tones = ['#fde68a', '#bae6fd', '#ddd6fe', '#bbf7d0', '#fecaca', '#fed7aa', '#c7d2fe', '#d9f99d', '#fbcfe8', '#a7f3d0']
export const toneFor = (s = '') => tones[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length]
export const initials = (name = '') =>
  name.replace(/&|\./g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/* ---------------------------------- Team --------------------------------- */
export const team = [
  { name: 'Maria Lopez', role: 'Team lead', crew: 'Crew A', group: 'Team leads', status: 'On job', today: '3 jobs', rating: 4.9, hours: 32 },
  { name: 'Ivy Chen', role: 'Cleaner', crew: 'Crew A', group: 'Cleaners', status: 'On job', today: '3 jobs', rating: 4.8, hours: 32 },
  { name: 'Jake Parker', role: 'Cleaner', crew: 'Crew A', group: 'Cleaners', status: 'On job', today: '3 jobs', rating: 4.8, hours: 32 },
  { name: 'Leo Martins', role: 'Cleaner', crew: 'Crew A', group: 'Cleaners', status: 'On job', today: '3 jobs', rating: 4.7, hours: 32 },
  { name: 'Sofia Ramirez', role: 'Team lead', crew: 'Crew B', group: 'Team leads', status: 'On job', today: '2 jobs', rating: 5.0, hours: 29 },
  { name: 'Lucas Grant', role: 'Cleaner', crew: 'Crew B', group: 'Cleaners', status: 'On job', today: '2 jobs', rating: 4.7, hours: 29 },
  { name: 'Omar Haddad', role: 'Cleaner', crew: 'Crew B', group: 'Cleaners', status: 'On job', today: '2 jobs', rating: 4.7, hours: 29 },
  { name: 'Zoe Fischer', role: 'Cleaner', crew: 'Crew B', group: 'Cleaners', status: 'On job', today: '2 jobs', rating: 4.8, hours: 29 },
  { name: 'Grace Owusu', role: 'Team lead', crew: 'Crew C', group: 'Team leads', status: 'En route', today: '2 jobs', rating: 4.9, hours: 14 },
  { name: 'Ava Mitchell', role: 'Cleaner', crew: 'Crew C', group: 'Cleaners', status: 'En route', today: '2 jobs', rating: 4.8, hours: 14 },
  { name: 'Noah Kim', role: 'Cleaner', crew: 'Crew C', group: 'Cleaners', status: 'En route', today: '2 jobs', rating: 4.7, hours: 14 },
  { name: 'Chloe Martin', role: 'Dispatcher', crew: 'No crew', group: 'Office', status: 'Available', today: 'In office', rating: 5.0, hours: 0 },
  { name: 'Owen Price', role: 'Office manager', crew: 'No crew', group: 'Office', status: 'Available', today: 'In office', rating: 4.9, hours: 0 },
  { name: 'Kofi Mensah', role: 'Team lead', crew: 'Crew D', group: 'Team leads', status: 'Available', today: '3 jobs', rating: 4.9, hours: 15 },
  { name: 'Daniel Lee', role: 'Window specialist', crew: 'Crew D', group: 'Specialists', status: 'Available', today: '3 jobs', rating: 4.9, hours: 15 },
  { name: 'Hana Sato', role: 'Cleaner', crew: 'Crew D', group: 'Cleaners', status: 'Available', today: '3 jobs', rating: 4.8, hours: 15 },
  { name: 'Elena Rossi', role: 'Cleaner', crew: 'Crew E', group: 'Cleaners', status: 'Available', today: '3 jobs', rating: 4.7, hours: 36 },
  { name: 'Priya Shah', role: 'Cleaner', crew: 'Crew E', group: 'Cleaners', status: 'Available', today: '3 jobs', rating: 4.6, hours: 36 },
  { name: 'Tom Becker', role: 'Cleaner', crew: 'Crew E', group: 'Cleaners', status: 'Available', today: '3 jobs', rating: 4.7, hours: 36 },
  { name: 'Marcus Bell', role: 'Cleaner', crew: 'Crew F', group: 'Cleaners', status: 'Available', today: 'No jobs', rating: 4.6, hours: 17 },
  { name: 'Mia Turner', role: 'Cleaner', crew: 'Crew F', group: 'Cleaners', status: 'Available', today: 'No jobs', rating: 4.6, hours: 17 },
  { name: 'Ryan Cole', role: 'Carpet specialist', crew: 'Crew F', group: 'Specialists', status: 'On leave', today: 'Back Dec 26', rating: 4.8, hours: 0 },
]

export const crews = {
  A: { name: 'Crew A', lead: 'Maria & Jake +2', members: ['ML', 'JP', 'LM', 'IC'], jobs: 3, booked: '8h of 8h booked', next: '2:00 PM', status: 'On job', util: 100, short: 'Maria, Ivy +2 · 3 jobs' },
  B: { name: 'Crew B', lead: 'Sofia & Lucas +2', members: ['SR', 'LG', 'ZF', 'OH'], jobs: 2, booked: '4.5h of 8h booked', next: '1:00 PM', status: 'On job', util: 56, short: 'Sofia, Lucas +2 · 2 jobs' },
  C: { name: 'Crew C', lead: 'Noah & Ava +1', members: ['NK', 'AM', 'GO'], jobs: 2, booked: '7h of 8h booked', status: 'En route', util: 88, short: 'Grace, Ava +1 · 2 jobs' },
  D: { name: 'Crew D', lead: 'Daniel & Hana +1', members: ['DL', 'HS', 'KM'], jobs: 3, booked: '7.5h of 8h booked', next: '3:00 PM', status: 'Available', util: 94, short: 'Kofi, Daniel +1 · 3 jobs' },
  E: { name: 'Crew E', lead: 'Priya & Tom +1', members: ['PS', 'TB', 'ER'], jobs: 3, booked: '7.5h of 8h booked', next: '4:00 PM', status: 'Available', util: 94, short: 'Elena, Priya +1 · 3 jobs' },
  F: { name: 'Crew F', lead: 'Mia & Marcus', members: ['MT', 'MB'], jobs: 0, booked: 'No jobs yet · 8h free', status: 'Available', util: 0, short: 'Marcus & Mia · free', note: 'Ryan on leave · back Fri, 25 Dec' },
}

/* ------------------------------ Today's jobs ----------------------------- */
export const todayJobs = [
  { id: 'JOB-3179', customer: 'Hudson Lofts', address: '99 Hudson St, Manhattan', city: 'Manhattan', service: 'Recurring Clean', detail: 'Commercial · 2,900 sq ft', time: '07:00 AM', jobTime: 'Today, 7:00 AM', dur: '2.5 hrs', status: 'Completed', crew: 'D', amount: 270, commercial: true, plan: 'Weekly plan' },
  { id: 'JOB-3180', customer: 'Olivia Baker', address: '88 Juniper Blvd, Queens', city: 'Queens', service: 'Deep Cleaning', detail: '4 bed · 2 bath · 1,700 sq ft', time: '07:30 AM', jobTime: 'Today, 7:30 AM', dur: '3 hrs', status: 'Completed', crew: 'C', amount: 340, plan: 'Created Dec 16' },
  { id: 'JOB-3181', customer: 'Arjun Patel', address: '52 Summit Ave, Jersey City', city: 'Jersey City', service: 'Standard Clean', detail: '4 bed · 3 bath · 1,300 sq ft', time: '08:00 AM', jobTime: 'Today, 8:00 AM', dur: '2 hrs', status: 'Completed', crew: 'E', amount: 140, plan: 'Bi-weekly plan' },
  { id: 'JOB-3182', customer: 'Emma Richardson', address: '42 Maple Ave, Brooklyn', city: 'Brooklyn', service: 'Deep Cleaning', detail: '4 bed · 2 bath · 2,100 sq ft', time: '08:00 AM', jobTime: 'Today, 8:00 AM', dur: '3 hrs', status: 'Completed', crew: 'A', amount: 320, plan: 'Bi-weekly plan' },
  { id: 'JOB-3183', customer: 'Ethan Morgan', address: '203 Bergen St, Brooklyn', city: 'Brooklyn', service: 'Deep Cleaning', detail: '2 bed · 2 bath · 1,300 sq ft', time: '09:30 AM', jobTime: 'Today, 9:30 AM', dur: '3 hrs', status: 'Completed', crew: 'D', amount: 320, plan: 'Created Dec 8' },
  { id: 'JOB-3184', customer: 'Oakridge Dental Clinic', address: '118 Grand St, Hoboken', city: 'Hoboken', service: 'Office Cleaning', detail: 'Commercial · 2,600 sq ft', time: '09:30 AM', jobTime: 'Today, 9:30 AM', dur: '2.5 hrs', status: 'In progress', crew: 'B', amount: 540, commercial: true, plan: 'Weekly plan' },
  { id: 'JOB-3185', customer: 'Linh Nguyen', address: '7 Clinton St, Brooklyn', city: 'Brooklyn', service: 'Move-in Clean', detail: '3 bed · 3 bath · 1,500 sq ft', time: '10:30 AM', jobTime: 'Today, 10:30 AM', dur: '3.5 hrs', status: 'Completed', crew: 'E', amount: 395, plan: 'Created Dec 15' },
  { id: 'JOB-3186', customer: 'Liam Patel', address: '7 Elm Ct, Jersey City', city: 'Jersey City', service: 'Move-out Cleaning', detail: '3 bed · 2 bath · 1,900 sq ft', time: '11:00 AM', jobTime: 'Today, 11:00 AM', dur: '4 hrs', status: 'En route', crew: 'C', amount: 410, plan: 'Created Dec 15' },
  { id: 'JOB-3187', customer: 'Rosa Rivera', address: '14 Linden St, Queens', city: 'Queens', service: 'Window Cleaning', detail: '4 bed · 1 bath · 1,000 sq ft', time: '11:30 AM', jobTime: 'Today, 11:30 AM', dur: '2 hrs', status: 'In progress', crew: 'A', amount: 245, plan: 'Created Dec 14' },
  { id: 'JOB-3188', customer: 'Carmen Ortiz', address: '61 Ditmars Blvd, Queens', city: 'Queens', service: 'Standard Clean', detail: '3 bed · 1 bath · 2,000 sq ft', time: '01:00 PM', jobTime: 'Today, 1:00 PM', dur: '2 hrs', status: 'Scheduled', crew: 'B', amount: 175, plan: 'Monthly plan' },
  { id: 'JOB-3189', customer: 'Grace Thompson', address: '9 Cedar Ln, Queens', city: 'Queens', service: 'Carpet Cleaning', detail: '4 bed · 1 bath · 1,600 sq ft', time: '01:30 PM', jobTime: 'Today, 1:30 PM', dur: '2 hrs', status: 'Unassigned', crew: null, amount: 185, plan: 'Created Dec 14' },
  { id: 'JOB-3190', customer: 'Brooklyn Bakery', address: '260 Court St, Brooklyn', city: 'Brooklyn', service: 'Commercial Clean', detail: 'Commercial · 1,300 sq ft', time: '02:00 PM', jobTime: 'Today, 2:00 PM', dur: '3 hrs', status: 'Scheduled', crew: 'A', amount: 465, commercial: true, plan: 'Created Dec 16' },
  { id: 'JOB-3191', customer: 'Harper & Co. Studio', address: '55 Water St, Manhattan', city: 'Manhattan', service: 'Window Cleaning', detail: 'Commercial · 2,200 sq ft', time: '03:00 PM', jobTime: 'Today, 3:00 PM', dur: '2 hrs', status: 'Scheduled', crew: 'D', amount: 260, commercial: true, plan: 'Monthly plan' },
  { id: 'JOB-3192', customer: 'Wei Chen', address: '31 Prospect Pl, Brooklyn', city: 'Brooklyn', service: 'Standard Clean', detail: '2 bed · 2 bath · 1,400 sq ft', time: '04:00 PM', jobTime: 'Today, 4:00 PM', dur: '2 hrs', status: 'Scheduled', crew: 'E', amount: 160, plan: 'Bi-weekly plan' },
]

// Jobs page list order (in progress first, then the rest by time)
const order = ['JOB-3184', 'JOB-3186', 'JOB-3187', 'JOB-3179', 'JOB-3180', 'JOB-3181', 'JOB-3182', 'JOB-3183', 'JOB-3185', 'JOB-3188', 'JOB-3189', 'JOB-3190', 'JOB-3191', 'JOB-3192']
export const jobsList = order.map((id) => todayJobs.find((j) => j.id === id))

const upcomingNames = [
  ['Scarlett White', 'Recurring Clean', 'Queens', 'Mon, Dec 21 · 9:00 AM', 'A', 280],
  ['Henry Murphy', 'Standard Clean', 'Brooklyn', 'Mon, Dec 21 · 11:00 AM', 'E', 160],
  ['Turner Gallery', 'Office Cleaning', 'Manhattan', 'Mon, Dec 21 · 1:00 PM', 'B', 540],
  ['Ava Lewis', 'Recurring Clean', 'Hoboken', 'Tue, Dec 22 · 8:00 AM', 'D', 280],
  ['Isabella Perez', 'Deep Cleaning', 'Jersey City', 'Tue, Dec 22 · 10:30 AM', 'E', 320],
  ['Kim Yoga Loft', 'Carpet Cleaning', 'Brooklyn', 'Wed, Dec 23 · 8:30 AM', 'C', 185],
  ['Maya Phillips', 'Recurring Clean', 'Queens', 'Wed, Dec 23 · 1:00 PM', 'C', 280],
  ['Omar Bell', 'Deep Cleaning', 'Jersey City', 'Thu, Dec 24 · 9:00 AM', 'B', 320],
]
export const upcomingJobs = upcomingNames.map(([customer, service, city, jobTime, crew, amount], i) => ({
  id: `JOB-${3193 + i}`, customer, service, city, jobTime, crew, amount, dur: '2.5 hrs', status: 'Scheduled',
  detail: i % 3 === 0 ? 'Commercial · 2,000 sq ft' : '3 bed · 2 bath · 1,500 sq ft', plan: 'Created Dec 18',
}))

export const jobChecklists = {
  'Office Cleaning': ['Reception & waiting area', 'Restrooms sanitised', 'Staff kitchen & breakroom', 'Treatment rooms & offices', 'Trash & recycling out'],
  'Deep Cleaning': ['Kitchen degrease & appliances', 'Bathrooms scrubbed & descaled', 'Baseboards & door frames', 'Inside windows & sills', 'Under furniture', 'Floors mopped & vacuumed'],
  default: ['Dust all surfaces', 'Kitchen counters & sink', 'Bathrooms cleaned', 'Vacuum & mop floors', 'Trash out'],
}

/* -------------------------------- Customers ------------------------------ */
export const customers = [
  ['Wei Chen', '(718) 555-0175', 'Residential', 1, 'Today', 'Standard Clean', 16, 3690, 180, false, true],
  ['Harper & Co. Studio', '(212) 555-0108', 'Commercial', 2, 'Today', 'Window Cleaning', 13, 5300, 520, true, true],
  ['Brooklyn Bakery', '(718) 555-0181', 'Commercial', 1, 'Today', 'Commercial Clean', 2, 200, 0, false, false],
  ['Grace Thompson', '(347) 555-0163', 'Residential', 1, 'Today', 'Carpet Cleaning', 7, 1685, 185, true, false],
  ['Carmen Ortiz', '(347) 555-0147', 'Residential', 1, 'Today', 'Standard Clean', 8, 1880, 0, false, true],
  ['Rosa Rivera', '(347) 555-0139', 'Residential', 1, 'Today', 'Window Cleaning', 5, 1005, 735, true, false],
  ['Liam Patel', '(201) 555-0119', 'Residential', 1, 'Today', 'Move-out Cleaning', 1, 175, 0, false, false],
  ['Linh Nguyen', '(718) 555-0158', 'Residential', 1, 'Today', 'Move-in Clean', 2, 0, 1135, true, false],
  ['Ethan Morgan', '(718) 555-0196', 'Residential', 1, 'Today', 'Deep Cleaning', 4, 935, 320, false, false],
  ['Oakridge Dental Clinic', '(201) 555-0187', 'Commercial', 1, 'Today', 'Office Cleaning', 9, 3825, 250, false, true],
  ['Arjun Patel', '(201) 555-0133', 'Residential', 1, 'Today', 'Standard Clean', 4, 795, 0, false, true],
  ['Emma Richardson', '(718) 555-0142', 'Residential', 2, 'Today', 'Deep Cleaning', 19, 4830, 0, false, true],
  ['Olivia Baker', '(347) 555-0124', 'Residential', 1, 'Today', 'Deep Cleaning', 6, 1240, 650, false, false],
  ['Hudson Lofts', '(212) 555-0170', 'Commercial', 1, 'Today', 'Recurring Clean', 20, 8720, 0, false, true],
  ['Layla Phillips', '(201) 555-0177', 'Residential', 1, 'Yesterday', 'Office Cleaning', 1, 0, 540, false, false],
  ['Scarlett Thomas', '(347) 555-0136', 'Residential', 1, 'Yesterday', 'Standard Clean', 14, 3135, 180, false, true],
  ['Julian Johnson', '(201) 555-0123', 'Residential', 1, 'Yesterday', 'Recurring Clean', 16, 3950, 0, false, true],
  ['Aiden Garcia', '(201) 555-0187', 'Residential', 1, 'Yesterday', 'Move-in Clean', 4, 1335, 0, false, false],
  ['Mateo Lewis', '(347) 555-0104', 'Residential', 1, 'Yesterday', 'Standard Clean', 5, 1110, 0, false, false],
  ['Ethan King', '(212) 555-0158', 'Residential', 1, 'Dec 17', 'Deep Cleaning', 1, 0, 315, false, false],
  ['Hannah Phillips', '(201) 555-0163', 'Residential', 1, 'Dec 17', 'Recurring Clean', 20, 5110, 0, false, true],
  ['Olivia Davis', '(347) 555-0178', 'Residential', 1, 'Dec 17', 'Move-out Cleaning', 1, 0, 400, false, false],
  ['Omar Bell', '(201) 555-0129', 'Residential', 1, 'Dec 17', 'Deep Cleaning', 7, 2320, 0, false, false],
  ['Michael Brown', '(212) 555-0151', 'Residential', 1, 'Dec 17', 'Recurring Clean', 1, 0, 285, false, true],
  ['Isabella Green', '(212) 555-0113', 'Residential', 1, 'Dec 17', 'Standard Clean', 5, 1085, 140, false, false],
].map(([name, phone, type, properties, last, lastService, jobs, ltv, balance, overdue, recurring]) => {
  const j = todayJobs.find((t) => t.customer === name)
  return { name, phone, type, properties, last, lastService, jobs, ltv, balance, overdue, recurring, address: j?.address || `${10 + jobs} Bedford Ave, Brooklyn`, detail: j?.detail || '3 bed · 2 bath · 1,500 sq ft' }
})

/* -------------------------------- Invoices ------------------------------- */
export const invoices = [
  ['INV-4126', 'Card', 'Linh Nguyen', 'Move-in Clean', 'JOB-3185', 'Dec 19', 'Dec 26', 'in 7 days', 395, 'Sent'],
  ['INV-4125', 'Card', 'Ethan Morgan', 'Deep Cleaning', 'JOB-3183', 'Dec 19', 'Dec 26', 'in 7 days', 320, 'Sent'],
  ['INV-4124', 'Card', 'Emma Richardson', 'Deep Cleaning', 'JOB-3182', 'Dec 19', 'Dec 26', 'Paid today', 320, 'Paid'],
  ['INV-4123', 'Card', 'Olivia Baker', 'Deep Cleaning', 'JOB-3180', 'Dec 19', 'Dec 26', 'in 7 days', 340, 'Sent'],
  ['INV-4122', 'Card', 'Arjun Patel', 'Standard Clean', 'JOB-3181', 'Dec 19', 'Dec 26', 'Paid today', 140, 'Paid'],
  ['INV-4121', 'Card', 'Hudson Lofts', 'Recurring Clean', 'JOB-3179', 'Dec 19', 'Dec 26', 'Paid today', 270, 'Paid'],
  ['INV-4120', 'Not sent', 'Liam Patel', 'Move-out Cleaning', 'JOB-3186', 'Draft', '—', 'Send after the job', 410, 'Draft'],
  ['INV-4119', 'Card', 'Layla Phillips', 'Office Cleaning', 'JOB-3178', 'Dec 18', 'Dec 25', 'in 6 days', 540, 'Sent'],
  ['INV-4118', 'Card', 'Liam Patel', 'Standard Clean', 'JOB-3177', 'Dec 18', 'Dec 25', 'Paid yesterday', 175, 'Paid'],
  ['INV-4117', 'Card', 'Olivia Baker', 'Deep Cleaning', 'JOB-3176', 'Dec 18', 'Dec 25', 'in 6 days', 310, 'Sent'],
  ['INV-4116', 'Card', 'Scarlett Thomas', 'Standard Clean', 'JOB-3175', 'Dec 18', 'Dec 25', 'in 6 days', 180, 'Sent'],
  ['INV-4115', 'Card', 'Julian Johnson', 'Recurring Clean', 'JOB-3174', 'Dec 18', 'Dec 25', 'Paid yesterday', 265, 'Paid'],
  ['INV-4114', 'Card', 'Aiden Garcia', 'Move-in Clean', 'JOB-3171', 'Dec 18', 'Dec 25', 'Paid yesterday', 405, 'Paid'],
  ['INV-4113', 'Bank transfer', 'Mateo Lewis', 'Standard Clean', 'JOB-3170', 'Dec 18', 'Dec 25', 'Paid yesterday', 175, 'Paid'],
  ['INV-4112', 'Not sent', 'Carmen Ortiz', 'Standard Clean', 'JOB-3173', 'Draft', '—', 'Send after the job', 160, 'Draft'],
  ['INV-4111', 'Not sent', 'Brooklyn Bakery', 'Commercial Clean', 'JOB-3172', 'Draft', '—', 'Send after the job', 450, 'Draft'],
  ['INV-4110', 'Card', 'Ethan King', 'Deep Cleaning', 'JOB-3168', 'Dec 17', 'Dec 24', 'in 5 days', 315, 'Sent'],
  ['INV-4109', 'Bank transfer', 'Hannah Phillips', 'Recurring Clean', 'JOB-3167', 'Dec 17', 'Dec 24', 'Paid Dec 17', 310, 'Paid'],
  ['INV-4108', 'Card', 'Olivia Davis', 'Move-out Cleaning', 'JOB-3166', 'Dec 17', 'Dec 24', 'in 5 days', 400, 'Sent'],
  ['INV-4107', 'Card', 'Omar Bell', 'Deep Cleaning', 'JOB-3165', 'Dec 17', 'Dec 24', 'Paid yesterday', 350, 'Paid'],
  ['INV-4106', 'Bank transfer', 'Oakridge Dental Clinic', 'Window Cleaning', 'JOB-3164', 'Dec 17', 'Dec 31', 'in 12 days', 250, 'Sent'],
  ['INV-4105', 'Cash', 'Wei Chen', 'Standard Clean', 'JOB-3163', 'Dec 17', 'Dec 24', 'in 5 days', 180, 'Sent'],
  ['INV-4104', 'Cash', 'Michael Brown', 'Recurring Clean', 'JOB-3162', 'Dec 17', 'Dec 24', 'in 5 days', 285, 'Sent'],
  ['INV-4103', 'Card', 'Isabella Green', 'Standard Clean', 'JOB-3161', 'Dec 17', 'Dec 24', 'in 5 days', 140, 'Sent'],
  ['INV-4102', 'Bank transfer', 'Maya Phillips', 'Recurring Clean', 'JOB-3160', 'Dec 16', 'Dec 23', 'Paid yesterday', 280, 'Paid'],
  ['INV-4061', 'Card', 'Rosa Rivera', 'Window Cleaning', 'JOB-3102', 'Dec 5', 'Dec 12', '7 days late', 245, 'Overdue'],
  ['INV-4044', 'Card', 'Harper & Co. Studio', 'Window Cleaning', 'JOB-3088', 'Dec 3', 'Dec 10', '9 days late', 520, 'Overdue'],
  ['INV-4039', 'Card', 'Grace Thompson', 'Carpet Cleaning', 'JOB-3081', 'Dec 2', 'Dec 9', '10 days late', 185, 'Overdue'],
  ['INV-4071', 'Card', 'Linh Nguyen', 'Deep Cleaning', 'JOB-3110', 'Dec 8', 'Dec 15', '4 days late', 740, 'Overdue'],
].map(([id, method, customer, service, job, issued, due, dueNote, amount, status]) => ({ id, method, customer, service, job, issued, due, dueNote, amount, status }))

export const quotes = [
  { id: 'Q-1182', customer: 'Turner Gallery', service: 'Office Cleaning · weekly', sent: 'Dec 18', amount: 540, status: 'Sent' },
  { id: 'Q-1181', customer: 'Noah Brooks', service: 'Deep Cleaning', sent: 'Dec 18', amount: 320, status: 'Approved' },
  { id: 'Q-1180', customer: 'Sara Ahmed', service: 'Move-out Cleaning', sent: 'Dec 17', amount: 410, status: 'Sent' },
  { id: 'Q-1179', customer: 'Kim Yoga Loft', service: 'Carpet Cleaning', sent: 'Dec 16', amount: 185, status: 'Approved' },
  { id: 'Q-1178', customer: 'Park Slope Dental', service: 'Office Cleaning', sent: 'Dec 15', amount: 620, status: 'Declined' },
  { id: 'Q-1177', customer: 'Isaac Walker', service: 'Deep Cleaning', sent: 'Dec 14', amount: 340, status: 'Approved' },
  { id: 'Q-1176', customer: 'Layla Phillips', service: 'Office Cleaning', sent: 'Dec 12', amount: 540, status: 'Approved' },
]

/* ------------------------------- Price book ------------------------------ */
export const services = [
  { name: 'Deep Cleaning', items: 6, category: 'Deep cleaning', price: 320, duration: '3h', booked: 324 },
  { name: 'Move-in Clean', items: 4, category: 'Move-in / move-out', price: 380, duration: '3h 30m', booked: 37 },
  { name: 'Move-out Cleaning', items: 6, category: 'Move-in / move-out', price: 410, duration: '4h', booked: 57 },
  { name: 'Commercial Clean', items: 5, category: 'Office cleaning', price: 450, duration: '3h', booked: 82 },
  { name: 'Office Cleaning', items: 5, category: 'Office cleaning', price: 540, duration: '2h 30m', booked: 313 },
  { name: 'Recurring Clean', items: 5, category: 'Recurring standard', price: 280, duration: '2h 30m', booked: 664 },
  { name: 'Standard Clean', items: 5, category: 'Recurring standard', price: 160, duration: '2h', booked: 656 },
  { name: 'Carpet Cleaning', items: 4, category: 'Windows & carpets', price: 185, duration: '2h', booked: 71 },
  { name: 'Window Cleaning', items: 4, category: 'Windows & carpets', price: 260, duration: '2h', booked: 70 },
]

/* ------------------------------ Week schedule ---------------------------- */
// [day 0=Mon..6=Sun, start hour (decimal), end hour, customer, service, crew, status]
const C = 'Completed'
export const weekJobs = [
  [0, 9, 12, 'Daniel White', 'Deep Cleaning', 'B', C], [0, 9, 11, 'Ella Martin', 'Standard Clean', 'A', C], [0, 9, 11, 'Lily Collins', 'Standard Clean', 'A', C],
  [0, 9.5, 11.5, 'Nora Davis', 'Standard Clean', 'A', C], [0, 10, 12.5, 'Naomi White', 'Recurring Clean', 'E', C], [0, 14, 16.5, 'Scarlett White', 'Recurring Clean', 'B', C],
  [0, 15, 17, 'Henry Murphy', 'Standard Clean', 'E', C], [0, 15.5, 18, 'Grace Hill', 'Recurring Clean', 'E', C],
  [1, 8, 11, 'Yuki Bell', 'Deep Cleaning', 'A', C], [1, 8, 10.5, 'Turner Gallery', 'Office Cleaning', 'B', C], [1, 10, 13, 'Sophia Brown', 'Deep Cleaning', 'F', C],
  [1, 10, 12.5, 'Ava Lewis', 'Recurring Clean', 'D', C], [1, 10.5, 13.5, 'Omar Moore', 'Deep Cleaning', 'B', C], [1, 10.5, 13.5, 'Isabella Perez', 'Deep Cleaning', 'E', C],
  [1, 11, 13, 'Jack Nelson', 'Standard Clean', 'C', C], [1, 12, 15, 'Isaac Walker', 'Deep Cleaning', 'F', C], [1, 14, 16.5, 'Maya Evans', 'Recurring Clean', 'D', C], [1, 14, 16, 'Mia Garcia', 'Standard Clean', 'D', C],
  [2, 8, 10.5, 'Lily Collins', 'Recurring Clean', 'F', C], [2, 8, 10, 'Ethan White', 'Standard Clean', 'E', C], [2, 8, 10, 'Olivia Cooper', 'Carpet Cleaning', 'F', C],
  [2, 8.5, 10.5, 'Kim Yoga Loft', 'Carpet Cleaning', 'E', C], [2, 11.5, 14.5, 'Mason Allen', 'Commercial Clean', 'B', C], [2, 11.5, 13.5, 'Isaac Cook', 'Standard Clean', 'F', C],
  [2, 12, 14, 'Lily King', 'Standard Clean', 'A', C], [2, 13, 15.5, 'Maya Phillips', 'Recurring Clean', 'C', C],
  [3, 7, 9, 'Isabella Green', 'Standard Clean', 'E', C], [3, 9, 11.5, 'Michael Brown', 'Recurring Clean', 'B', C], [3, 12, 14, 'Wei Chen', 'Standard Clean', 'C', C],
  [3, 13, 16, 'Omar Bell', 'Deep Cleaning', 'B', C], [3, 13, 15, 'Oakridge Dental Clinic', 'Window Cleaning', 'F', C], [3, 13.5, 17.5, 'Olivia Davis', 'Move-out Cleaning', 'E', C],
  [3, 14, 16.5, 'Hannah Phillips', 'Recurring Clean', 'B', C], [3, 15, 18, 'Ethan King', 'Deep Cleaning', 'A', C],
  [4, 8.5, 10.5, 'Mateo Lewis', 'Standard Clean', 'F', C], [4, 9, 12.5, 'Aiden Garcia', 'Move-in Clean', 'E', C], [4, 10, 13, 'Brooklyn Bakery', 'Commercial Clean', 'A', C],
  [4, 10, 12, 'Carmen Ortiz', 'Standard Clean', 'A', C], [4, 11.5, 14, 'Julian Johnson', 'Recurring Clean', 'E', C], [4, 12, 14, 'Scarlett Thomas', 'Standard Clean', 'E', C],
  [4, 14, 17, 'Olivia Baker', 'Deep Cleaning', 'A', C], [4, 14, 16, 'Liam Patel', 'Standard Clean', 'A', C], [4, 15, 17.5, 'Layla Phillips', 'Office Cleaning', 'B', C],
  [5, 7, 9.5, 'Hudson Lofts', 'Recurring Clean', 'D', C], [5, 7.5, 10.5, 'Olivia Baker', 'Deep Cleaning', 'C', C], [5, 8, 11, 'Emma Richardson', 'Deep Cleaning', 'A', C],
  [5, 8, 10, 'Arjun Patel', 'Standard Clean', 'E', C], [5, 9.5, 12.5, 'Ethan Morgan', 'Deep Cleaning', 'D', C], [5, 9.5, 12, 'Oakridge Dental Clinic', 'Office Cleaning', 'B', 'In progress'],
  [5, 10.5, 14, 'Linh Nguyen', 'Move-in Clean', 'E', C], [5, 11, 15, 'Liam Patel', 'Move-out Cleaning', 'C', 'En route'], [5, 11.5, 13.5, 'Rosa Rivera', 'Window Cleaning', 'A', 'In progress'],
  [5, 13, 15, 'Carmen Ortiz', 'Standard Clean', 'B', 'Scheduled'], [5, 13.5, 15.5, 'Grace Thompson', 'No crew yet', null, 'Unassigned'], [5, 14, 17, 'Brooklyn Bakery', 'Commercial Clean', 'A', 'Scheduled'],
  [5, 15, 17, 'Harper & Co. Studio', 'Window Cleaning', 'D', 'Scheduled'], [5, 16, 18, 'Wei Chen', 'Standard Clean', 'E', 'Scheduled'],
].map(([day, start, end, customer, service, crew, status], i) => ({ id: `w${i}`, day, start, end, customer, service, crew, status }))

/* ----------------------------- Notifications ----------------------------- */
export const notifications = [
  { title: 'Payment received — $320 by card from Emma Richardson', cat: 'Payments', ago: '5 minutes ago', icon: 'pay', unread: true },
  { title: 'Job completed — Deep Cleaning for Emma Richardson', cat: 'Jobs', ago: '11 minutes ago', icon: 'job', unread: true },
  { title: 'Noah & Ava are en route to Liam Patel · ETA 12 min', cat: 'Jobs', ago: '22 minutes ago', icon: 'job', unread: true },
  { title: 'Sofia R. started Office Cleaning at Oakridge Dental Clinic', cat: 'Jobs', ago: '1 hour ago', icon: 'job', unread: true },
  { title: 'New booking request from Noah Brooks — Deep Cleaning', cat: 'Booking requests', ago: '4 hours ago', icon: 'booking', unread: true },
  { title: 'New booking request from Sara Ahmed — Move-out Cleaning', cat: 'Booking requests', ago: '5 hours ago', icon: 'booking', unread: true },
  { title: 'INV-4071 is 4 days overdue — Linh Nguyen', cat: 'Invoices', ago: '8 hours ago', icon: 'invoice', unread: true },
  { title: 'Ava Mitchell requested a personal day on Mon, 21 Dec', cat: 'Team', ago: 'Yesterday', icon: 'team', unread: true },
  { title: 'Jake Parker requested time off Jan 2 – 4', cat: 'Team', ago: 'Yesterday', icon: 'team', unread: true },
  { title: 'Quote Q-1181 approved by Noah Brooks — $320', cat: 'Quotes', ago: 'Yesterday', icon: 'pay', unread: true },
  { title: 'Payment received — $405 by card from Aiden Garcia', cat: 'Payments', ago: 'Yesterday', icon: 'pay', unread: true },
  { title: 'New 5-star review from Hannah Phillips', cat: 'Reviews', ago: '2 days ago', icon: 'team', unread: true },
]

/* -------------------------------- Revenue -------------------------------- */
// 52 weekly bars (Jan → Dec) for the dashboard chart
export const weeklyRevenue = Array.from({ length: 50 }, (_, i) => {
  const base = 8600 + Math.sin(i * 1.7) * 2200 + Math.cos(i * 0.6) * 1400 + i * 45
  if (i >= 43 && i <= 46) return [11200, 17000, 12800, 16200][i - 43]
  if (i === 49) return 4200
  return Math.round(Math.max(5200, base))
})

export const monthlyRevenue = [
  { m: 'Jan', v: 41.2 }, { m: 'Feb', v: 33.8 }, { m: 'Mar', v: 37.6 }, { m: 'Apr', v: 46.7 }, { m: 'May', v: 46.4 },
  { m: 'Jun', v: 48.1 }, { m: 'Jul', v: 40.5 }, { m: 'Aug', v: 53.0 }, { m: 'Sep', v: 55.4 }, { m: 'Oct', v: 57.5 },
  { m: 'Nov', v: 63.7 }, { m: 'Dec', v: 36.7 },
]
