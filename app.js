
/* ============================================================
   SKILLSWAP — app.js
   Sections:
   1.  Data — Students, Sessions, Chat
   2.  State — Current active filters & selections
   3.  Navigation — SPA page switching
   4.  Toast — Notification helper
   5.  Modal — Open / Close helpers
   6.  Home Page — Render skill cards
   7.  Profile Page — Add / Remove skills, Save profile
   8.  Search Page — Render results, filter by category & keyword
   9.  Sessions Page — Render sessions, filter by status
   10. Sessions Page — Book, Confirm, Cancel session
   11. Chat Page — Render contact list, load messages, send
   12. Ratings — Submit review
   13. Init — Run on page load
============================================================ */


/* ============================================================
   1. DATA
============================================================ */

/**
 * students[]
 * Each student has an id, display info, the skill they teach,
 * a category (used for filter chips), rating, review count,
 * a level badge, and a short bio.
 */
const students = [
  {
    id: 1,
    name: 'Arjun Patel',
    initials: 'AP',
    avClass: 'av-purple',
    dept: 'CSE',
    year: '3rd Year',
    skill: 'Java Programming',
    tags: ['OOP', 'DSA', 'Spring'],
    category: 'tech',
    rating: 4.5,
    reviews: 24,
    level: 'Intermediate',
    bio: 'CSE junior passionate about clean code and cracking coding interviews.'
  },
  {
    id: 2,
    name: 'Bhavna Kaur',
    initials: 'BK',
    avClass: 'av-cyan',
    dept: 'Design',
    year: '2nd Year',
    skill: 'Adobe Photoshop',
    tags: ['Editing', 'Branding', 'Posters'],
    category: 'design',
    rating: 5.0,
    reviews: 31,
    level: 'Advanced',
    bio: 'Visual arts student who has worked on college fest branding for 2 years.'
  },
  {
    id: 3,
    name: 'Chirag Shah',
    initials: 'CS',
    avClass: 'av-green',
    dept: 'IT',
    year: '4th Year',
    skill: 'Python & ML Basics',
    tags: ['Pandas', 'NumPy', 'ML'],
    category: 'tech',
    rating: 4.0,
    reviews: 18,
    level: 'Beginner-friendly',
    bio: 'Final-year IT student with a published Kaggle notebook. Loves teaching.'
  },
  {
    id: 4,
    name: 'Divya Mehta',
    initials: 'DM',
    avClass: 'av-orange',
    dept: 'MBA',
    year: '1st Year',
    skill: 'MS Excel & Data Analysis',
    tags: ['Pivot Tables', 'Charts'],
    category: 'business',
    rating: 4.5,
    reviews: 14,
    level: 'Beginner-friendly',
    bio: 'MBA student who uses Excel daily for case analyses and presentations.'
  },
  {
    id: 5,
    name: 'Esha Rane',
    initials: 'ER',
    avClass: 'av-pink',
    dept: 'Arts',
    year: '2nd Year',
    skill: 'Guitar — Beginner',
    tags: ['Acoustic', 'Chords'],
    category: 'music',
    rating: 5.0,
    reviews: 9,
    level: 'Beginner',
    bio: 'Plays guitar since class 8. Happy to teach anyone starting from scratch.'
  },
  {
    id: 6,
    name: 'Farhan Khan',
    initials: 'FK',
    avClass: 'av-purple',
    dept: 'Linguistics',
    year: '3rd Year',
    skill: 'French Language',
    tags: ['Grammar', 'DELF', 'Speaking'],
    category: 'language',
    rating: 4.0,
    reviews: 7,
    level: 'Beginner',
    bio: 'DELF B2 certified, tutored 12 students in the past year.'
  },
  {
    id: 7,
    name: 'Gauri Joshi',
    initials: 'GJ',
    avClass: 'av-green',
    dept: 'CS',
    year: '2nd Year',
    skill: 'HTML & CSS Basics',
    tags: ['Flexbox', 'Responsive'],
    category: 'tech',
    rating: 4.5,
    reviews: 11,
    level: 'Beginner-friendly',
    bio: 'Built 6 static websites. Can take someone from zero to first webpage.'
  },
  {
    id: 8,
    name: 'Harsh Verma',
    initials: 'HV',
    avClass: 'av-orange',
    dept: 'Mech',
    year: '3rd Year',
    skill: 'AutoCAD',
    tags: ['2D Drawing', '3D Modelling'],
    category: 'design',
    rating: 4.0,
    reviews: 5,
    level: 'Intermediate',
    bio: 'Mechanical engineering student with 2 years of AutoCAD practice.'
  }
];

/**
 * sessions[]
 * Mutable — new sessions get pushed here when user books one.
 */
let sessions = [
  {
    id: 1,
    with: 'Arjun Patel',
    skill: 'Java Programming',
    date: '2025-06-20 10:00',
    mode: 'Online',
    status: 'upcoming',
    initials: 'AP',
    avClass: 'av-purple'
  },
  {
    id: 2,
    with: 'Bhavna Kaur',
    skill: 'Adobe Photoshop',
    date: '2025-06-15 14:00',
    mode: 'Offline',
    status: 'pending',
    initials: 'BK',
    avClass: 'av-cyan'
  },
  {
    id: 3,
    with: 'Chirag Shah',
    skill: 'Python Basics',
    date: '2025-05-30 11:00',
    mode: 'Online',
    status: 'completed',
    initials: 'CS',
    avClass: 'av-green'
  }
];

/**
 * chatData[]
 * Each thread has a contact and a messages[] array.
 * messages are appended when the user sends a message.
 */
const chatData = [
  {
    id: 1,
    name: 'Arjun Patel',
    initials: 'AP',
    avClass: 'av-purple',
    skill: 'Java',
    preview: 'See you at 10 AM!',
    time: '10:30',
    messages: [
      { text: "Hi Alex! Ready for tomorrow's session?",               from: 'them', time: '10:15' },
      { text: "Yes, I've revised OOP concepts. Excited!",             from: 'me',   time: '10:20' },
      { text: "Perfect. We'll do 30 mins theory + 30 mins live coding.", from: 'them', time: '10:25' },
      { text: 'See you at 10 AM!',                                    from: 'them', time: '10:30' }
    ]
  },
  {
    id: 2,
    name: 'Bhavna Kaur',
    initials: 'BK',
    avClass: 'av-cyan',
    skill: 'Photoshop',
    preview: "I'll share the files tonight",
    time: 'Yesterday',
    messages: [
      { text: 'Hey Bhavna, when are we doing the Photoshop session?', from: 'me',   time: '9:00' },
      { text: 'This Saturday works for me. Offline in the design lab?', from: 'them', time: '9:15' },
      { text: 'Sounds good! Should I bring my laptop?',               from: 'me',   time: '9:20' },
      { text: "Yes please. I'll share the files tonight so you can install the trial first.", from: 'them', time: '9:30' }
    ]
  },
  {
    id: 3,
    name: 'Chirag Shah',
    initials: 'CS',
    avClass: 'av-green',
    skill: 'Python',
    preview: 'Great session, thanks!',
    time: 'Mon',
    messages: [
      { text: 'Chirag, that Python session was amazing!',                   from: 'me',   time: '15:00' },
      { text: 'Glad it helped! Remember to practice the pandas exercises.', from: 'them', time: '15:10' },
      { text: "Already did 3 of them. One more question—",                  from: 'me',   time: '15:20' },
      { text: 'Great session, thanks!',                                     from: 'me',   time: '15:25' }
    ]
  }
];


/* ============================================================
   2. STATE
============================================================ */
let currentFilter  = 'all';   // active category chip on Search page
let currentSession = 'all';   // active tab on Sessions page
let currentChat    = 0;       // index of active chat thread


/* ============================================================
   3. NAVIGATION — SPA Page Switching
============================================================ */

/**
 * showPage(name)
 * Hides all .page divs, shows only #page-{name}.
 * Updates the active nav link highlight.
 * Triggers page-specific render functions.
 */
function showPage(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show the requested page
  document.getElementById('page-' + name).classList.add('active');

  // Highlight correct nav link
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.getElementById('nav-' + name);
  if (activeLink) activeLink.classList.add('active');

  // Page-specific initialisation
  if (name === 'search')   filterResults();
  if (name === 'sessions') renderSessions('all');
  if (name === 'chat')     renderChat();

  // Scroll to top on page change
  window.scrollTo(0, 0);
}


/* ============================================================
   4. TOAST — Notification Helper
============================================================ */

/**
 * showToast(msg)
 * Shows a bottom-right toast for 3 seconds.
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}


/* ============================================================
   5. MODAL — Open / Close
============================================================ */

function openBookModal() {
  // Pre-fill datetime to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('modal-datetime').value = tomorrow.toISOString().slice(0, 16);

  document.getElementById('modal-book').classList.add('open');
}

function openRatingModal() {
  document.getElementById('modal-rating').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close modal when clicking the dark overlay
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function (e) {
    if (e.target === this) this.classList.remove('open');
  });
});


/* ============================================================
   6. HOME PAGE — Render Skill Cards
============================================================ */

/**
 * renderHomeCards()
 * Builds the 6 featured skill cards on the Home page from students[].
 */
function renderHomeCards() {
  const container = document.getElementById('home-skill-cards');
  if (!container) return;

  // Use first 6 students for the home preview
  const featured = students.slice(0, 6);

  container.innerHTML = featured.map(s => `
    <div class="col-sm-6 col-lg-4">
      <div class="skill-card" onclick="showPage('search')">
        <div class="skill-card-icon">
          <i class="bi ${categoryIcon(s.category)}"></i>
        </div>
        <div class="d-flex align-items-center gap-2 mb-1">
          <div class="avatar ${s.avClass}">${s.initials}</div>
          <div>
            <div style="font-weight:600;font-size:.85rem;">${s.name}</div>
            <div style="font-size:.75rem;color:var(--brand-muted);">${s.dept} • ${s.year}</div>
          </div>
        </div>
        <h6 class="mt-2">${s.skill}</h6>
        <p>${s.bio}</p>
        <div>${s.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}</div>
        <div class="d-flex justify-content-between align-items-center mt-2">
          <div class="star-rating">${starsHtml(s.rating)}
            <span style="color:var(--brand-muted);font-size:.75rem;">(${s.reviews})</span>
          </div>
          <span class="badge-level ${levelClass(s.level)}">${s.level}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/** Returns a Bootstrap Icon class based on skill category */
function categoryIcon(cat) {
  const map = {
    tech:     'bi-code-slash',
    design:   'bi-brush',
    language: 'bi-translate',
    music:    'bi-music-note-beamed',
    business: 'bi-bar-chart-line'
  };
  return map[cat] || 'bi-lightning-charge';
}


/* ============================================================
   7. PROFILE PAGE
============================================================ */

/**
 * addSkill(type)
 * type = 'teach' | 'learn'
 * Reads the corresponding input, creates a pill, appends it.
 */
function addSkill(type) {
  const input     = document.getElementById('new-' + type + '-skill');
  const value     = input.value.trim();
  if (!value) return;

  const container = document.getElementById(type + '-skills-container');

  const pill      = document.createElement('span');
  pill.className  = 'skill-pill-edit' + (type === 'learn' ? ' learn-pill' : '');
  pill.innerHTML  = `${value} <span class="remove" onclick="removeSkill(this)">✕</span>`;

  container.appendChild(pill);
  input.value = '';
  showToast('Skill added!');
}

/**
 * removeSkill(el)
 * Removes the pill that contains the clicked ✕ button.
 */
function removeSkill(el) {
  el.parentElement.remove();
}

/**
 * saveProfile()
 * In a real app this would POST to an API.
 * Here it just shows a success toast.
 */
function saveProfile() {
  showToast('Profile saved successfully!');
}


/* ============================================================
   8. SEARCH PAGE — Render & Filter
============================================================ */

/**
 * setFilter(el, category)
 * Updates the active filter chip and re-renders results.
 */
function setFilter(el, category) {
  document.querySelectorAll('#page-search .filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  currentFilter = category;
  filterResults();
}

/**
 * filterResults()
 * Filters students[] by currentFilter category and the search query,
 * then renders result cards.
 */
function filterResults() {
  const query     = (document.getElementById('search-input')?.value || '').toLowerCase();
  const container = document.getElementById('search-results');
  if (!container) return;

  const filtered = students.filter(s => {
    const matchCat = currentFilter === 'all' || s.category === currentFilter;
    const matchQ   = !query
      || s.name.toLowerCase().includes(query)
      || s.skill.toLowerCase().includes(query)
      || s.tags.some(t => t.toLowerCase().includes(query));
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-search"></i>
        <p>No students found. Try a different search or category.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(s => `
    <div class="user-result-card">
      <div class="avatar ${s.avClass}" style="width:48px;height:48px;font-size:1rem;">${s.initials}</div>
      <div class="user-result-body">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h6>${s.name}</h6>
            <div class="meta">${s.dept} • ${s.year}</div>
          </div>
          <span class="badge-level ${levelClass(s.level)}">${s.level}</span>
        </div>
        <div style="font-weight:600;font-size:.88rem;color:var(--brand-primary);margin-bottom:.35rem;">
          <i class="bi bi-lightning-charge me-1"></i>${s.skill}
        </div>
        <p style="font-size:.82rem;color:var(--brand-muted);margin-bottom:.5rem;">${s.bio}</p>
        <div class="d-flex flex-wrap gap-1 mb-2">
          ${s.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <div class="star-rating">
            ${starsHtml(s.rating)}
            <span style="color:var(--brand-muted);font-size:.75rem;">(${s.reviews} reviews)</span>
          </div>
          <div class="d-flex gap-2">
            <button class="btn-outline-custom" style="padding:.3rem .8rem;font-size:.78rem;"
              onclick="goToChat()">
              <i class="bi bi-chat me-1"></i>Message
            </button>
            <button class="btn-primary-custom" style="padding:.3rem .9rem;font-size:.78rem;"
              onclick="openBookModal()">
              <i class="bi bi-calendar-plus me-1"></i>Request
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/** Navigate to chat page from Search results */
function goToChat() {
  showPage('chat');
}


/* ============================================================
   9. SESSIONS PAGE — Render
============================================================ */

/**
 * renderSessions(filter)
 * filter = 'all' | 'upcoming' | 'pending' | 'completed'
 */
function renderSessions(filter) {
  currentSession  = filter;
  const container = document.getElementById('sessions-list');
  if (!container) return;

  const filtered = filter === 'all'
    ? sessions
    : sessions.filter(s => s.status === filter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-calendar-x"></i>
        <p>No sessions in this category yet.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(s => `
    <div class="session-card">
      <div class="d-flex gap-3 align-items-center">
        <div class="avatar ${s.avClass}" style="width:48px;height:48px;font-size:1rem;">${s.initials}</div>
        <div class="flex-fill">
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <div style="font-weight:700;font-size:.92rem;">${s.with}</div>
              <div style="font-size:.8rem;color:var(--brand-primary);font-weight:600;">
                <i class="bi bi-lightning-charge me-1"></i>${s.skill}
              </div>
            </div>
            <span class="session-status status-${s.status}">${s.status}</span>
          </div>
          <div class="mt-1 d-flex flex-wrap gap-3" style="font-size:.8rem;color:var(--brand-muted);">
            <span><i class="bi bi-calendar3 me-1"></i>${s.date}</span>
            <span><i class="bi bi-geo-alt me-1"></i>${s.mode}</span>
          </div>
        </div>
      </div>
      <div class="d-flex gap-2 mt-2 justify-content-end">
        ${s.status === 'pending' ? `
          <button class="btn-primary-custom" style="font-size:.78rem;padding:.3rem .9rem;"
            onclick="confirmSession(${s.id})">
            <i class="bi bi-check-lg me-1"></i>Confirm
          </button>` : ''}
        ${s.status === 'completed' ? `
          <button class="btn-outline-custom" style="font-size:.78rem;padding:.3rem .9rem;"
            onclick="openRatingModal()">
            <i class="bi bi-star me-1"></i>Rate
          </button>` : ''}
        <button class="btn-outline-custom"
          style="font-size:.78rem;padding:.3rem .9rem;color:var(--brand-muted);border-color:var(--brand-border);"
          onclick="cancelSession(${s.id})">
          <i class="bi bi-x me-1"></i>Cancel
        </button>
      </div>
    </div>
  `).join('');
}

/**
 * filterSessions(type, el)
 * Updates the active filter chip and re-renders the list.
 */
function filterSessions(type, el) {
  document.querySelectorAll('#page-sessions .filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderSessions(type);
}


/* ============================================================
   10. SESSIONS PAGE — Book, Confirm, Cancel
============================================================ */

/**
 * submitSession()
 * Reads the modal form, adds a new session to sessions[], closes modal.
 */
function submitSession() {
  const studentRaw = document.getElementById('modal-student').value;
  const studentName = studentRaw.split('—')[0].trim();
  const studentSkill = studentRaw.split('—')[1]?.trim() || 'Session';
  const mode     = document.getElementById('modal-mode').value.split(' ')[0]; // 'Online' or 'Offline'
  const datetime = document.getElementById('modal-datetime').value.replace('T', ' ');

  // Build initials from name
  const initials = studentName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  sessions.unshift({
    id:       Date.now(),
    with:     studentName,
    skill:    studentSkill,
    date:     datetime,
    mode:     mode,
    status:   'pending',
    initials: initials,
    avClass:  'av-orange'
  });

  closeModal('modal-book');
  showToast('Session request sent to ' + studentName + '!');

  // If the Sessions page is visible, refresh it
  if (document.getElementById('page-sessions').classList.contains('active')) {
    renderSessions(currentSession);
  }
}

/**
 * confirmSession(id)
 * Changes session status from 'pending' → 'upcoming'.
 */
function confirmSession(id) {
  const session = sessions.find(s => s.id === id);
  if (session) {
    session.status = 'upcoming';
    renderSessions(currentSession);
    showToast('Session confirmed!');
  }
}

/**
 * cancelSession(id)
 * Removes the session from the array.
 */
function cancelSession(id) {
  sessions = sessions.filter(s => s.id !== id);
  renderSessions(currentSession);
  showToast('Session cancelled.');
}


/* ============================================================
   11. CHAT PAGE — Render, Load Messages, Send
============================================================ */

/**
 * renderChat()
 * Renders the contact list and loads the active thread.
 */
function renderChat() {
  renderContactList();
  loadMessages(currentChat);
}

/**
 * renderContactList()
 * Builds the left-hand contact list from chatData[].
 */
function renderContactList() {
  const list = document.getElementById('chat-list');
  if (!list) return;

  list.innerHTML = chatData.map((c, i) => `
    <div class="chat-item ${i === currentChat ? 'active' : ''}" onclick="switchChat(${i})">
      <div class="avatar ${c.avClass}">${c.initials}</div>
      <div style="flex:1;min-width:0;">
        <div class="d-flex justify-content-between">
          <span class="name">${c.name}</span>
          <span class="time">${c.time}</span>
        </div>
        <div class="preview">${c.preview}</div>
      </div>
    </div>
  `).join('');
}

/**
 * switchChat(index)
 * Switches the active chat thread.
 */
function switchChat(index) {
  currentChat = index;
  const c = chatData[index];

  // Update contact list highlight
  renderContactList();

  // Update chat header
  const avEl = document.getElementById('chat-av');
  avEl.textContent = c.initials;
  avEl.className   = 'avatar ' + c.avClass;
  document.getElementById('chat-name').textContent  = c.name;
  document.getElementById('chat-skill').textContent = 'Teaching: ' + c.skill;

  loadMessages(index);
}

/**
 * loadMessages(index)
 * Renders all message bubbles for the given thread index.
 */
function loadMessages(index) {
  const box = document.getElementById('chat-messages');
  if (!box) return;

  box.innerHTML = chatData[index].messages.map(m => `
    <div class="msg ${m.from === 'me' ? 'sent' : 'received'}">
      <div class="bubble">${m.text}</div>
      <div class="time">${m.time}</div>
    </div>
  `).join('');

  // Auto-scroll to newest message
  box.scrollTop = box.scrollHeight;
}

/**
 * sendMessage()
 * Appends the user's message then simulates a reply after 1.2 s.
 */
function sendMessage() {
  const input = document.getElementById('chat-inp');
  const text  = input.value.trim();
  if (!text) return;

  const now  = new Date();
  const time = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');

  // Add user's message
  chatData[currentChat].messages.push({ text, from: 'me', time });
  chatData[currentChat].preview = text;
  input.value = '';

  loadMessages(currentChat);
  renderContactList();

  // Simulate a reply
  const replies = [
    'Got it!',
    'Sure, sounds good!',
    'Let me check and get back to you.',
    'Yes, see you then!',
    'Perfect 👍'
  ];
  setTimeout(() => {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    chatData[currentChat].messages.push({ text: reply, from: 'them', time });
    chatData[currentChat].preview = reply;
    loadMessages(currentChat);
    renderContactList();
  }, 1200);
}


/* ============================================================
   12. RATINGS — Submit Review
============================================================ */

/**
 * submitRating()
 * In a real app this would POST rating + review text to an API.
 */
function submitRating() {
  closeModal('modal-rating');
  showToast('Review submitted! Thank you.');
}


/* ============================================================
   13. SHARED HELPERS
============================================================ */

/**
 * starsHtml(rating)
 * Returns Bootstrap Icon star HTML for a numeric rating (0–5, supports .5).
 */
function starsHtml(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i)         html += '<i class="bi bi-star-fill"></i>';
    else if (rating >= i - 0.5) html += '<i class="bi bi-star-half"></i>';
    else                     html += '<i class="bi bi-star"></i>';
  }
  return html;
}

/**
 * levelClass(level)
 * Maps a level label to a CSS class for the badge.
 */
function levelClass(level) {
  if (level === 'Advanced')    return 'lv-advanced';
  if (level === 'Intermediate') return 'lv-intermediate';
  return 'lv-beginner';
}


/* ============================================================
   INIT — Run on DOM Ready
============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  renderHomeCards();   // Populate home page skill cards
  filterResults();     // Pre-render search results (hidden until page shown)
  renderSessions('all'); // Pre-render sessions list
  renderChat();        // Pre-render chat UI
});



//footer year update

function showPage(pageName) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    document.getElementById("page-" + pageName).classList.add("active");

    // Update active navbar link
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    let activeNav = document.getElementById("nav-" + pageName);
    if(activeNav){
        activeNav.classList.add("active");
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ========================================
// FOOTER - Dynamic Copyright Year
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Set current year automatically
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});



/* =========================
   DARK / LIGHT THEME
========================= */

const themeToggle = document.getElementById("theme-toggle");

document.addEventListener("DOMContentLoaded", () => {

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-theme");
        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        if(document.body.classList.contains("dark-theme")){
            localStorage.setItem("theme", "dark");
            themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
        }
        else{
            localStorage.setItem("theme", "light");
            themeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
        }

    });

});

