// All site content lives here. Edit this file to update the text.

export const person = {
  name: 'Mohammed Ratlam Wala',
  email: 'mohammedratlam53@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohammedratlamwala',
  github: 'https://github.com/m-ratlam53',
  resume: '/Mohammed-Ratlam-Wala-Resume.pdf',
}

export const projects = [
  {
    slug: 'tameem-naturalz',
    name: 'Tameem Naturalz',
    kind: 'Herbal e-commerce platform',
    summary: 'Storefront, admin dashboard and Razorpay checkout, designed and built solo for a freelance client.',
    highlights: ['200+ end-to-end tests', '100 Lighthouse accessibility', 'WCAG 2.2 AA'],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    url: 'https://www.tameemnaturals.com',
    role: 'Solo freelance developer',
    timeline: 'Mar – Jun 2026',
    stack: 'React 18, Node.js, Express, MongoDB, Razorpay',
    color: '#12402a',
    glow: '#8fe0ae',
    face: '/work/face-tameem.webp',
    layers: { api: 'Node.js, Express, Razorpay', db: 'MongoDB' },
    cover: { src: '/work/tameem-shop.webp', w: 1600, h: 1000, alt: 'Tameem Naturalz shop page with product categories, benefit filters and a grid of herbal products' },
    phone: { src: '/work/tameem-mobile.webp', w: 600, h: 1298, alt: 'Tameem Naturalz home page on a phone' },
    sections: [
      {
        title: 'What I built',
        body: ['A complete online shop for a herbal products brand. Customers can browse by category or by benefit, sort the catalogue, and order from the product page or over WhatsApp.', 'Behind it is an admin dashboard for the business.'],
        image: { src: '/work/tameem-product.webp', w: 1600, h: 1000, alt: 'Product page for dried hibiscus flowers with price, quantity, Buy Now and Order on WhatsApp buttons' },
      },
      {
        title: 'Payments',
        body: ['Checkout runs on Razorpay and accepts UPI, cards, net banking and wallets. Cash on delivery is available too.'],
        image: { src: '/work/tameem-payment.webp', w: 1890, h: 869, alt: 'Razorpay payment window listing UPI, cards, net banking and wallet options. Private details are blurred.' },
      },
      {
        title: 'Testing and accessibility',
        body: ['I wrote more than 200 Playwright tests covering the customer journey, admin, API, security and performance. They run on Chromium, Firefox and WebKit.', 'The site meets WCAG 2.2 AA, scores 100 for accessibility on all major pages in Lighthouse and 100 for SEO, and keeps layout shift under 0.04.'],
        image: { src: '/work/tameem-desktop.webp', w: 1600, h: 1000, alt: 'Tameem Naturalz home page with the headline Nature’s Wellness, Rooted in 80 Years of Herbal Heritage' },
      },
      {
        title: 'Security',
        body: ['The API is hardened with a Helmet content security policy and rate limiting. Input is validated on the server with Zod, and HTML is sanitized with DOMPurify.'],
      },
    ],
  },
  {
    slug: 'cargolink',
    name: 'CargoLink',
    kind: 'Logistics booking platform',
    summary: 'Customers book full or shared cargo loads, drivers accept and deliver them, and everyone follows each shipment’s status on a map.',
    highlights: ['Shared load matching', 'Price shown before booking', 'Customer, driver and admin roles'],
    tags: ['React', 'Spring Boot', 'MySQL'],
    // No live site yet. When there is one, add: url: 'https://...',
    code: 'https://github.com/m-ratlam53/CargoLink',
    role: 'Solo full-stack developer',
    timeline: 'Feb – Apr 2026',
    stack: 'React, Tailwind CSS, Spring Boot, Spring Security (JWT), MySQL, Leaflet',
    color: '#5c2212',
    glow: '#ffb68f',
    face: '/work/face-cargolink.webp',
    layers: { api: 'Spring Boot, Security, JWT', db: 'MySQL' },
    cover: { src: '/work/cargolink-booking.webp', w: 1890, h: 868, alt: 'CargoLink booking page with a map of Indore, goods and weight fields, and a choice between a full vehicle and a shared load' },
    phone: { src: '/work/cargolink-mobile.webp', w: 342, h: 742, alt: 'CargoLink home page on a phone' },
    sections: [
      {
        title: 'Booking a load',
        body: ['Customers search for an address or drop a pin on the map, then enter what they’re sending and its weight. CargoLink works out the distance, suggests a bike, mini truck or pickup truck, and shows the full price before they confirm.', 'Each shipment then has its own page with the route on a map and a status that updates by itself.'],
        image: { src: '/work/cargolink-home.webp', w: 1890, h: 830, alt: 'CargoLink home page with the headline Book local transport for your goods' },
      },
      {
        title: 'For drivers',
        body: ['Drivers switch themselves on when they’re free, see open loads with the distance to each pickup, and accept the ones they want. The dashboard tracks active deliveries and earnings.', 'Admins get their own view of every booking, user and driver, with CSV export.'],
        image: { src: '/work/cargolink-driver.webp', w: 1885, h: 868, alt: 'CargoLink driver dashboard with earnings, active deliveries and a list of loads to accept' },
      },
      {
        title: 'Matching shared loads',
        body: ['A shared booking costs 20% less. The backend looks for other shared loads with a pickup and drop-off within about 2 km, and groups them up to 500 kg. One driver then takes the whole group.', 'The group is locked and checked again before a booking joins it, in case a driver accepts it at the same moment.'],
      },
      {
        title: 'Security',
        body: ['Spring Security protects the API with JWT sign-in and separate permissions for customers, drivers and admins. Customers can only track their own shipments, and drivers only the ones assigned to them. Passwords are hashed with BCrypt.'],
      },
    ],
  },
  {
    slug: 'nexevent',
    name: 'NexEvent',
    kind: 'Event discovery and registration platform',
    summary: 'Organizers publish and manage events. Participants find them, reserve a seat or join the waitlist.',
    highlights: ['25+ secured API endpoints', 'Waitlist that fills open seats', 'AI-generated posters'],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: 'https://nexevent-a3yp.onrender.com',
    urlNote: 'You’ll need to sign up to look around. The first load can take a minute.',
    role: 'Solo full-stack developer',
    timeline: 'Sep – Nov 2026',
    stack: 'React, Tailwind CSS, Node.js, Express, MongoDB, MapLibre, Recharts',
    color: '#35176b',
    glow: '#cdb6ff',
    face: '/work/face-nexevent.webp',
    layers: { api: 'Node.js, Express', db: 'MongoDB' },
    cover: { src: '/work/nexevent-desktop.webp', w: 1600, h: 1000, alt: 'NexEvent home page with the headline Discover events. Register in seconds.' },
    phone: { src: '/work/nexevent-mobile.webp', w: 600, h: 1298, alt: 'NexEvent home page on a phone' },
    sections: [
      {
        title: 'Two kinds of user',
        body: ['People sign up as a participant or an organizer, and each gets their own side of the app. They can use an email and password, with email verification and password reset, or sign in with Google.'],
        image: { src: '/work/nexevent-signup.webp', w: 1600, h: 884, alt: 'NexEvent sign-up form with a choice between participant and organizer' },
      },
      {
        title: 'For participants',
        body: ['Participants search and filter events, see recommended ones, and check how many seats are left before registering. If an event is full, they join the waitlist automatically.', 'In-person events show an interactive map with directions to the venue.'],
      },
      {
        title: 'A waitlist that fills itself',
        body: ['The waitlist is first come, first served. When a seat opens up, the next person in line gets it automatically.', 'The app also sends email confirmations, calendar invites and a reminder 24 hours before the event.'],
      },
      {
        title: 'For organizers',
        body: ['Organizers draft, publish, edit and cancel events, set the capacity and see who has registered. Lists can be exported as CSV, and charts show registrations and attendance.'],
        image: { src: '/work/nexevent-dashboard.webp', w: 1890, h: 870, alt: 'NexEvent organizer dashboard with totals for events, registrations and available seats above a list of events' },
      },
      {
        title: 'Posters made with AI',
        body: ['Organizers can upload their own event poster or generate one. They pick a style, such as corporate, festive or retro, and can add instructions of their own.', 'An image model (FLUX) creates the artwork. The event’s name, date, time and venue are added on top in the browser, so they stay accurate.'],
        image: { src: '/work/nexevent-poster.webp', w: 1360, h: 816, alt: 'NexEvent poster generator with six style choices and a finished poster for an AI Founders Meetup' },
      },
      {
        title: 'Security',
        body: ['More than 25 REST API endpoints are protected with JWT and Google sign-in. Participants and organizers have separate permissions, email addresses are verified, and each route has its own rate limit.'],
      },
    ],
  },
  {
    slug: 'badshah-trading',
    name: 'Badshah Trading',
    kind: 'Sourcing company website',
    summary: 'Product showcase, company profile and client enquiry flow for a sourcing company in Guangzhou.',
    highlights: [],
    tags: ['MERN stack'],
    url: 'https://www.badshahtrading.com',
    role: 'Full-stack developer',
    timeline: 'Feb – Mar 2025',
    stack: 'MongoDB, Express, React, Node.js',
    color: '#4a3307',
    glow: '#f7c04a',
    face: '/work/face-badshah.webp',
    layers: { api: 'Node.js, Express', db: 'MongoDB' },
    cover: { src: '/work/badshah-products.webp', w: 1600, h: 1000, alt: 'Badshah Trading product range page showing mobile accessories with minimum order quantities' },
    phone: { src: '/work/badshah-mobile.webp', w: 600, h: 1298, alt: 'Badshah Trading home page on a phone' },
    sections: [
      {
        title: 'What I built',
        body: ['A full-stack site where buyers can browse the product range by category, learn how sourcing works and send an enquiry. It is live and brings in enquiries every month.'],
        image: { src: '/work/badshah-desktop.webp', w: 1600, h: 1000, alt: 'Badshah Trading home page with the headline Leading Sourcing Company in Guangzhou, China' },
      },
      {
        title: 'One layout for every screen',
        body: ['The interface is responsive across mobile, tablet and desktop, so buyers get the same experience on whichever device they use.'],
      },
      {
        title: 'Release',
        body: ['I owned the full production release: setting up the live environment, deploying the site and configuring the domain.'],
      },
    ],
  },
  {
    slug: 'spendwise',
    name: 'SpendWise',
    kind: 'Expense management app',
    summary: 'Track income and spending, split expenses and see where the money goes.',
    highlights: [],
    tags: ['MERN stack'],
    url: 'https://spend-wise-r929.onrender.com',
    urlNote: 'You’ll need to register to look around. The first load can take a minute.',
    role: 'Full-stack developer',
    timeline: 'Feb – Apr 2025',
    stack: 'MongoDB, Express, React, Node.js, Formik',
    color: '#0f1a33',
    glow: '#8db8ff',
    face: '/work/face-spendwise.webp',
    layers: { api: 'Node.js, Express, JWT', db: 'MongoDB' },
    cover: { src: '/work/spendwise-chart.webp', w: 1918, h: 874, alt: 'SpendWise analytics view with income and expense totals, progress rings and category bars' },
    sections: [
      {
        title: 'What I built',
        body: ['An app for recording income and expenses, splitting costs and reviewing them as a list or as charts. Entries can be filtered by type, frequency and date range.'],
        image: { src: '/work/spendwise-home.webp', w: 1894, h: 870, alt: 'SpendWise transaction list with income and expense cards' },
      },
      {
        title: 'Accounts and security',
        body: ['Sign-in uses JWT authentication, with input validation and an MVC structure on the backend.'],
        image: { src: '/work/spendwise-desktop.webp', w: 1600, h: 1000, alt: 'SpendWise login page' },
      },
      {
        title: 'Forms and queries',
        body: ['Formik handles form state and validation. I also optimized the MongoDB queries behind the app.'],
      },
    ],
  },
]

// Logos for these names are set in src/components/Skills.jsx.
export const skills = [
  ['Frontend', ['React', 'JavaScript', 'HTML5', 'Responsive web design', 'Tailwind CSS', 'CSS3']],
  ['Languages', ['Java', 'SQL']],
  ['Backend', ['Node.js', 'Express', 'Spring Boot', 'REST APIs', 'MVC']],
  ['Security', ['Spring Security', 'JWT', 'Google OAuth']],
  ['Databases', ['MongoDB', 'PostgreSQL', 'Microsoft SQL Server', 'MySQL']],
  ['Tools', ['Git', 'GitHub', 'Docker', 'Postman', 'Playwright', 'Render', 'AI-assisted development (Claude Code)']],
  ['Cloud', ['Cloud computing', 'Microsoft Azure fundamentals']],
]

export const timeline = [
  {
    dates: 'May 2026 – Dec 2026',
    title: 'Backend Developer Intern',
    place: 'ICAR – National Soybean Research Institute, Indore',
    points: [
      'Built the Node.js and Express backend of a portal that replaces PDF and Excel reporting of soybean disease trials for 15 research centres across India, in a team of 10 interns.',
      'Designed a 32-table relational schema covering nine plant-pathology trial modules.',
      'Developed REST APIs with parameterized SQL, role-based access and an approval workflow that locks records.',
      'Migrated the database and backend from MySQL to Microsoft SQL Server, then regression-tested 148 API routes.',
      'Deployed the portal to production on ICAR’s Windows Server and IIS after rehearsing the release on a matching virtual machine.',
    ],
  },
  { dates: 'Aug 2025 – Present', title: 'Master of Computer Applications (MCA)', place: 'SGSITS, Indore' },
  { dates: 'Aug 2022 – May 2025', title: 'Bachelor of Computer Applications (BCA)', place: 'Medi-Caps University, Indore', note: 'CGPA 9.46/10' },
  {
    dates: 'Jun 2024 – Aug 2024',
    title: 'JavaScript Developer Intern',
    place: 'Applatus Technologies Pvt. Ltd., Indore',
    points: [
      'Built and deployed REST API endpoints in Express.js, used across several application modules.',
      'Added regex-based validation and sanitization to user input, so less invalid data reached the database.',
      'Worked on feature branches with pull-request reviews in a 10-person team.',
    ],
  },
  { dates: '2023', title: 'Full-Stack Web Development certificate', place: 'Teachnook' },
]
