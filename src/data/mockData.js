export const ITEMS = [
  { id: 1, title: 'Black Lenovo ThinkPad', type: 'found', cat: 'Electronics', loc: 'ISTAD Building — Floor 2', time: '2 hours ago', match: 94, status: 'Match Found', expiresInDays: 28, extended: false },
  { id: 2, title: 'Blue Student Backpack', type: 'found', cat: 'Bag', loc: 'Library', time: '2 hours ago', match: null, status: 'Held at ISTAD Office', expiresInDays: 28, extended: false },
  { id: 3, title: 'Student ID Card — S. Pheakdey', type: 'found', cat: 'ID Card', loc: 'Building A', time: '5 hours ago', match: null, status: 'Claim Pending', expiresInDays: 25, extended: false },
  { id: 4, title: 'Black Wallet', type: 'found', cat: 'Wallet', loc: 'Cafeteria', time: '1 day ago', match: null, status: 'Unclaimed', expiresInDays: 6, extended: false },
  { id: 5, title: 'Silver Keys (3 keys, red tag)', type: 'lost', cat: 'Keys', loc: 'Building B — Floor 1', time: '1 day ago', match: 72, status: 'Searching', expiresInDays: 3, extended: false },
  { id: 6, title: 'Casio Scientific Calculator', type: 'lost', cat: 'Electronics', loc: 'Lab 3', time: '2 days ago', match: null, status: 'Searching', expiresInDays: 22, extended: false },
  { id: 7, title: 'Grey Hoodie (size M)', type: 'found', cat: 'Clothing', loc: 'Gymnasium', time: '2 days ago', match: null, status: 'Unclaimed', expiresInDays: 1, extended: false },
  { id: 8, title: 'Physics Textbook — Vol. 2', type: 'lost', cat: 'Books', loc: 'Library', time: '3 days ago', match: 87, status: 'Match Found', expiresInDays: 19, extended: false },
]

// ===================== ITEM DISCUSSION =====================
// Community comments/questions directly on a Lost & Found post — the same
// interaction pattern as a forum answer, scoped to one item.
export const COMMENTS_BY_ITEM = {
  1: [
    { id: 901, author: 'Vanna K.', time: '1h ago', body: 'Does it have any stickers on the lid? Mine had a small ISTAD robotics club sticker.' },
    { id: 902, author: 'Sokha L. (finder)', time: '45m ago', body: 'Yes, there\'s a round sticker on the back near the vents. Feel free to submit a claim with more detail.' },
  ],
  3: [
    { id: 903, author: 'Ratha P.', time: '3h ago', body: 'Is this being held at the Building A front desk or the main ISTAD office?' },
  ],
  5: [
    { id: 904, author: 'Dara Chan', time: '20h ago', body: 'If anyone finds keys with a red tag near Building B, please post here or report as found — thank you!' },
  ],
}
// Claimed items moving through the physical handover process. Mirrors the
// item lifecycle: Claim approved → Held at office → Handover scheduled → Returned.
export const HANDOVER_QUEUE = [
  { id: 2, title: 'Blue Student Backpack', claimant: 'Vanna K.', stage: 'held', scheduledFor: null },
  { id: 3, title: 'Student ID Card — S. Pheakdey', claimant: 'Pheakdey S.', stage: 'scheduled', scheduledFor: 'Aug 24, 10:00 AM' },
  { id: 1, title: 'Black Lenovo ThinkPad', claimant: 'Dara Chan', stage: 'approved', scheduledFor: null },
]

export const INITIAL_NOTIFS = [
  { id: 1, kind: 'match', title: 'New possible match found', titleKm: 'រកឃើញការផ្គូផ្គងថ្មី', body: 'For your report "Black Lenovo Laptop"', bodyKm: 'សម្រាប់របាយការណ៍ "Black Lenovo Laptop" របស់អ្នក', time: '5m', unread: true },
  { id: 2, kind: 'answer', title: 'New answer to your question', titleKm: 'មានចម្លើយថ្មីលើសំណួររបស់អ្នក', body: '"How do I reset my ISTAD student portal password?" got a new answer', bodyKm: '"តើធ្វើដូចម្តេចដើម្បីកំណត់ពាក្យសម្ងាត់ portal សិស្សឡើងវិញ?" មានចម្លើយថ្មី', time: '20m', unread: true },
  { id: 3, kind: 'claim', title: 'Your claim was approved', titleKm: 'ការទាមទាររបស់អ្នកត្រូវបានអនុម័ត', body: 'Blue Student Backpack is ready for pickup', bodyKm: 'កាបូបសិស្សពណ៌ខៀវរួចរាល់សម្រាប់មករើក', time: '1h', unread: true },
  { id: 4, kind: 'accepted', title: 'Your answer was accepted', titleKm: 'ចម្លើយរបស់អ្នកត្រូវបានទទួលយក', body: 'Sokha marked your answer as the accepted solution', bodyKm: 'Sokha បានសម្គាល់ចម្លើយរបស់អ្នកថាជាដំណោះស្រាយដែលបានទទួលយក', time: '2h', unread: true },
  { id: 5, kind: 'expire', title: 'Your item will expire in 3 days', titleKm: 'របាយការណ៍របស់អ្នកជិតផុតកំណត់ក្នុង ៣ ថ្ងៃ', body: 'Silver Keys report — extend to keep it active', bodyKm: 'របាយការណ៍កូនសោ — សូមបន្តដើម្បីរក្សាភាពសកម្ម', time: '3h', unread: true },
  { id: 6, kind: 'flag', title: 'Your post requires moderation', titleKm: 'ប្រកាសរបស់អ្នកត្រូវការត្រួតពិនិត្យ', body: 'Casio Scientific Calculator is under review', bodyKm: 'ម៉ាស៊ីនគិតលេខ Casio កំពុងត្រូវបានពិនិត្យ', time: '1d', unread: false },
  { id: 7, kind: 'match', title: 'New possible match found', titleKm: 'រកឃើញការផ្គូផ្គងថ្មី', body: 'For your report "Physics Textbook — Vol. 2"', bodyKm: 'សម្រាប់របាយការណ៍សៀវភៅរូបវិទ្យា វ.២ របស់អ្នក', time: '2d', unread: false },
]

// ===================== FORUM (AskKh) =====================
// A question/answer knowledge board that shares auth, notifications, search
// and profile/reputation with the Lost & Found side of the platform.
export const TAGS = ['Academics', 'IT & Portal', 'Scholarships', 'Campus Life', 'Career', 'Admin', 'Lost & Found']

export const QUESTIONS = [
  {
    id: 1,
    views: 79,
    title: 'How do I reset my ISTAD student portal password?',
    titleKm: 'តើធ្វើដូចម្តេចដើម្បីកំណត់ពាក្យសម្ងាត់ portal សិស្សឡើងវិញ?',
    body: "I forgot my student portal password and the 'forgot password' link isn't sending an email. Anyone dealt with this?",
    bodyKm: 'ខ្ញុំភ្លេចពាក្យសម្ងាត់ portal សិស្ស ហើយតំណភ្ជាប់ "ភ្លេចពាក្យសម្ងាត់" មិនផ្ញើអ៊ីមែលមកទេ។ មានអ្នកណាធ្លាប់ជួបបញ្ហានេះទេ?',
    tag: 'IT & Portal',
    author: 'Ratha P.',
    time: '20m ago',
    votes: 8,
    answerCount: 2,
    resolved: true,
  },
  {
    id: 2,
    views: 116,
    title: 'Best way to prepare for the Year 2 Data Structures exam?',
    titleKm: 'វិធីល្អបំផុតដើម្បីត្រៀមប្រឡង Data Structures ឆ្នាំទី២?',
    body: 'Looking for study tips or past papers for the Data Structures & Algorithms final. Which topics are usually emphasized?',
    bodyKm: 'កំពុងស្វែងរកគន្លឹះសិក្សា ឬកិច្ចប្រឡងចាស់សម្រាប់ការប្រឡងចុងក្រោយ Data Structures & Algorithms។ ប្រធានបទណាដែលតែងតែសង្កត់ធ្ងន់?',
    tag: 'Academics',
    author: 'Vanna K.',
    time: '2h ago',
    votes: 15,
    answerCount: 4,
    resolved: false,
  },
  {
    id: 3,
    views: 153,
    title: 'Deadline for the ISTAD merit scholarship this semester?',
    titleKm: 'កាលកំណត់សម្រាប់អាហារូបករណ៍ ISTAD ឆមាសនេះ?',
    body: "Couldn't find the exact date on the announcement board — does anyone know when applications close?",
    bodyKm: 'រកមិនឃើញកាលបរិច្ឆេទច្បាស់លាស់នៅលើក្តារប្រកាសទេ — មានអ្នកណាដឹងទេថាកាលបរិច្ឆេទផុតកំណត់ដាក់ពាក្យនៅពេលណា?',
    tag: 'Scholarships',
    author: 'Sokha L.',
    time: '5h ago',
    votes: 21,
    answerCount: 3,
    resolved: true,
  },
  {
    id: 4,
    views: 190,
    title: 'Any study groups for the React front-end track?',
    titleKm: 'មានក្រុមសិក្សាសម្រាប់ផ្នែក React front-end ទេ?',
    body: "New to the React track this term and would love to join or start a study group that meets on campus.",
    bodyKm: 'ថ្មីចូលរៀនផ្នែក React ឆមាសនេះ ចង់ចូលរួម ឬបង្កើតក្រុមសិក្សានៅ campus។',
    tag: 'Campus Life',
    author: 'Dara Chan',
    time: '1d ago',
    votes: 6,
    answerCount: 1,
    resolved: false,
  },
  {
    id: 5,
    views: 227,
    title: 'How competitive is the ISTAD internship placement process?',
    titleKm: 'តើដំណើរការចាត់តាំងកម្មសិក្សារបស់ ISTAD មានការប្រកួតប្រជែងកម្រិតណា?',
    body: 'Curious what past students experienced — GPA cutoffs, interview rounds, that sort of thing.',
    bodyKm: 'ចង់ដឹងបទពិសោធន៍សិស្សពីមុន — កម្រិត GPA ដែលត្រូវការ វគ្គសម្ភាសន៍ ជាដើម។',
    tag: 'Career',
    author: 'Pheakdey S.',
    time: '2d ago',
    votes: 11,
    answerCount: 0,
    resolved: false,
  },
]

export const ANSWERS_BY_QUESTION = {
  1: [
    { id: 101, author: 'IT Support Team', time: '15m ago', votes: 6, accepted: true,
      body: 'Please email itsupport@istad.edu.kh from your personal email with your student ID — they can manually reset it within a few hours.',
      bodyKm: 'សូមផ្ញើអ៊ីមែលទៅ itsupport@istad.edu.kh ពីអ៊ីមែលផ្ទាល់ខ្លួនរបស់អ្នកជាមួយលេខសម្គាល់សិស្ស — ពួកគេអាចកំណត់ពាក្យសម្ងាត់ឡើងវិញដោយដៃក្នុងរយៈពេលពីរបីម៉ោង។' },
    { id: 102, author: 'Vanna K.', time: '10m ago', votes: 2, accepted: false,
      body: 'Also double check your spam folder first — the reset email sometimes lands there instead of inbox.',
      bodyKm: 'ក៏គួរពិនិត្យមើលថតសារឥតបានការជាមុនផងដែរ — អ៊ីមែលកំណត់ពាក្យសម្ងាត់ឡើងវិញពេលខ្លះចូលទីនោះ។' },
  ],
  2: [
    { id: 201, author: 'Sokha L.', time: '1h ago', votes: 9, accepted: false,
      body: 'Trees, graphs, and hash tables get the most weight historically. The professor also loves asking about time complexity trade-offs.',
      bodyKm: 'មែក, ក្រាហ្វ, និងតារាង hash ជាធម្មតាមានទម្ងន់ច្រើនបំផុត។ សាស្ត្រាចារ្យក៏ចូលចិត្តសួរអំពី time complexity ផងដែរ។' },
  ],
  3: [
    { id: 301, author: 'Admin Office', time: '4h ago', votes: 12, accepted: true,
      body: 'Applications close at the end of week 6 this semester. Check the scholarships office board for the exact posted date.',
      bodyKm: 'ការដាក់ពាក្យបិទនៅចុងសប្តាហ៍ទី៦ឆមាសនេះ។ សូមពិនិត្យក្តារការិយាល័យអាហារូបករណ៍សម្រាប់កាលបរិច្ឆេទពិតប្រាកដ។' },
  ],
  4: [
    { id: 401, author: 'Ratha P.', time: '22h ago', votes: 3, accepted: false,
      body: "We meet Tuesdays in the library group room — feel free to join, we're working through the same coursework.",
      bodyKm: 'យើងជួបគ្នារៀងរាល់ថ្ងៃអង្គារនៅបន្ទប់ក្រុមបណ្ណាល័យ — សូមចូលរួមបានតាមចិត្ត យើងកំពុងសិក្សាមេរៀនដូចគ្នា។' },
  ],
  5: [],
}

export const INITIAL_MOD_ROWS = [
  { post: 'Black Lenovo ThinkPad', reporter: 'Sokha L.', type: 'Found', flags: 0, status: 'pending' },
  { post: 'Anonymous phone description', reporter: 'Guest User', type: 'Lost', flags: 2, status: 'flagged' },
  { post: 'iPhone 13 — cracked screen', reporter: 'Vanna K.', type: 'Found', flags: 1, status: 'flagged' },
  { post: 'Student ID Card', reporter: 'Ratha P.', type: 'Found', flags: 0, status: 'pending' },
  { post: 'Blue Backpack (contains cash?)', reporter: 'Guest User', type: 'Found', flags: 3, status: 'suspicious' },
]

// Item-type icon paths kept as plain SVG path strings so this file can stay
// framework-agnostic (see components/icons/Icon.jsx for how they're used).
export const TYPE_OPTIONS = [
  { id: 'Electronics', en: 'Electronics', km: 'អេឡិចត្រូនិក', path: '<rect x="4" y="4" width="16" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/>' },
  { id: 'Wallet', en: 'Wallet', km: 'កាបូបលុយ', path: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M16 12h.01"/>' },
  { id: 'ID Card', en: 'ID Card', km: 'ប័ណ្ណសម្គាល់ខ្លួន', path: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><line x1="15" y1="9" x2="19" y2="9"/><line x1="15" y1="13" x2="19" y2="13"/>' },
  { id: 'Keys', en: 'Keys', km: 'កូនសោ', path: '<circle cx="7" cy="15" r="4"/><path d="M10.5 11.5L21 1"/><path d="M17 5l3 3"/>' },
  { id: 'Bag', en: 'Bag', km: 'កាបូប', path: '<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>' },
  { id: 'Clothing', en: 'Clothing', km: 'សម្លៀកបំពាក់', path: '<path d="M6 3L2 7l4 3 2-2v11h8V8l2 2 4-3-4-4-4 2h-4z"/>' },
  { id: 'Books', en: 'Books', km: 'សៀវភៅ', path: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
  { id: 'Accessories', en: 'Accessories', km: 'គ្រឿងបន្លាស់', path: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>' },
  { id: 'Other', en: 'Other', km: 'ផ្សេងទៀត', path: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>' },
]

export const WIZ_STEPS = [
  { en: 'Item Type', km: 'ប្រភេទវត្ថុ' },
  { en: 'Details', km: 'ព័ត៌មានលម្អិត' },
  { en: 'Location', km: 'ទីតាំង' },
  { en: 'Privacy', km: 'ភាពឯកជន' },
  { en: 'Review', km: 'ពិនិត្យ​ឡើងវិញ' },
]

export const LINE_CHART_DATA = [
  { month: 'Mar', reported: 38, returned: 20 },
  { month: 'Apr', reported: 44, returned: 26 },
  { month: 'May', reported: 51, returned: 33 },
  { month: 'Jun', reported: 60, returned: 40 },
  { month: 'Jul', reported: 72, returned: 52 },
  { month: 'Aug', reported: 85, returned: 63 },
]

export const BAR_CHART_DATA = [
  { month: 'Mar', lost: 22, found: 16 },
  { month: 'Apr', lost: 25, found: 19 },
  { month: 'May', lost: 28, found: 23 },
  { month: 'Jun', lost: 31, found: 29 },
  { month: 'Jul', lost: 35, found: 37 },
  { month: 'Aug', lost: 40, found: 45 },
]

export const DONUT_DATA = [
  { name: 'Returned', value: 63, color: '#16A34A' },
  { name: 'Unclaimed', value: 22, color: '#E2E8F0' },
  { name: 'In Progress', value: 15, color: '#F59E0B' },
]

export const HBAR_DATA = [
  { name: 'Electronics', value: 86 },
  { name: 'ID Cards', value: 64 },
  { name: 'Bags', value: 52 },
  { name: 'Keys', value: 41 },
  { name: 'Wallets', value: 33 },
  { name: 'Books', value: 24 },
]

export const MAP_PINS = [
  { c: 'red', x: '28%', y: '38%' },
  { c: 'red', x: '33%', y: '46%' },
  { c: 'amber', x: '62%', y: '62%' },
  { c: 'amber', x: '68%', y: '55%' },
  { c: 'green', x: '80%', y: '28%' },
  { c: 'green', x: '50%', y: '20%' },
]
