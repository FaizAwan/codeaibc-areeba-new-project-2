/* Router + public pages + dashboard + SaaS screens. */
(function () {
  const main = document.getElementById("main");

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pkr = n => "PKR " + Number(n || 0).toLocaleString();

  function shell(title, activeKey, inner) {
    const groups = {};
    MODULES.forEach(m => (groups[m.group] = groups[m.group] || []).push(m));
    const nav = Object.entries(groups).map(([g, mods]) =>
      `<h3>${esc(g)}</h3>` + mods.map(m =>
        `<a href="#module/${m.key}" class="${m.key === activeKey ? "active" : ""}">${esc(m.label)}</a>`).join("")).join("");
    return `<div class="app-layout">
      <aside class="sidebar" aria-label="Modules">
        <a href="#dashboard">Dashboard</a>
        <a href="#admin">Super admin panel</a>
        ${nav}
      </aside>
      <div><h1>${esc(title)}</h1>${inner}</div></div>`;
  }

  /* ---------- public pages ---------- */
  const pages = {
    home: () => `<section class="hero wrap">
      <h1>Run your whole school from one calm dashboard</h1>
      <p>Students, classes, attendance, fees, exams and results — one demo app, no server needed.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#login">Open the demo</a>
        <a class="btn" href="#pricing">See pricing</a>
      </div></section>
      <section class="section alt"><div class="wrap"><h2>Built for the whole team</h2>
      <div class="feature-list">
        <div class="card"><h3>Admin</h3><p>Admissions, fee challans, expenses and payroll in one place.</p></div>
        <div class="card"><h3>Teacher</h3><p>Attendance, homework, marks and result cards, quickly.</p></div>
        <div class="card"><h3>Student and parent</h3><p>Clear fee status, results and school notices.</p></div>
      </div></div></section>`,

    about: () => `<section class="wrap section">
      <h1>About CloudSchool</h1>
      <p>CloudSchool is a demo school management front end. It shows how a real product would look and behave: 33 modules, full CRUD, dashboards and printable reports.</p>
      <p>This version stores everything in your browser only. No accounts, no passwords, no card details — it is a safe sandbox for learning.</p></section>`,

    features: () => `<section class="wrap section"><h1>Features</h1>
      <div class="feature-list">
        <div class="card"><h3>33 modules</h3><p>From admissions to payroll, every part of school operations.</p></div>
        <div class="card"><h3>Correct numbers</h3><p>Fee totals, attendance percentage and exam averages are computed from the data.</p></div>
        <div class="card"><h3>Audit trail</h3><p>Every change is logged automatically; financial records are cancelled, never erased.</p></div>
        <div class="card"><h3>Reports</h3><p>Print any list, or export and import all data as JSON.</p></div>
      </div></section>`,

    services: () => `<section class="wrap section"><h1>Services</h1>
      <div class="feature-list">
        <div class="card"><h3>Admissions</h3><p>Track applicants from enquiry to enrolment.</p></div>
        <div class="card"><h3>Fees</h3><p>Structures, challans, payments, scholarships.</p></div>
        <div class="card"><h3>Exams</h3><p>Schedule exams, record marks, produce result cards.</p></div>
        <div class="card"><h3>Operations</h3><p>Library, transport, hostel, events and certificates.</p></div>
      </div></section>`,

    contact: () => `<section class="wrap section"><h1>Contact us</h1>
      <div class="card" style="max-width:560px">
      <p>This demo does not send real messages. Submissions are saved to the Contact messages module in this browser.</p>
      <form id="contactForm" novalidate>
        <div><label for="cName">Name *</label><input id="cName" required><p class="field-error" id="cNameErr"></p></div>
        <div><label for="cEmail">Email *</label><input id="cEmail" type="email" required><p class="field-error" id="cEmailErr"></p></div>
        <div><label for="cSubject">Subject *</label><input id="cSubject" required><p class="field-error" id="cSubjectErr"></p></div>
        <div><label for="cMsg">Message *</label><textarea id="cMsg" required></textarea><p class="field-error" id="cMsgErr"></p></div>
        <button class="btn btn-primary" type="submit">Send message</button>
        <p id="cDone" class="msg ok" hidden>Message saved to Contact messages.</p>
      </form></div></section>`,

    pricing: () => `<section class="wrap section"><h1>Pricing</h1>
      <div class="card price-card">
        <h2>Standard plan</h2>
        <p class="amount">${pkr(6000)} <span style="font-size:1rem;color:var(--muted)">per month</span></p>
        <p>All 33 modules, one branch, email support, printable reports and JSON backup.</p>
        <a class="btn btn-primary" href="#signup">Start free demo</a>
      </div></section>`,

    login: () => `<section class="wrap section"><h1>Log in</h1>
      <div class="card" style="max-width:480px">
      <p>Demo only — pick a role, no password is collected.</p>
      <form id="loginForm">
        <div><label for="roleSel">Role</label>
        <select id="roleSel"><option value="admin">Admin</option><option value="teacher">Teacher</option>
        <option value="student">Student</option><option value="parent">Parent</option></select></div>
        <button class="btn btn-primary" type="submit">Log in</button>
      </form></div></section>`,

    signup: () => `<section class="wrap section"><h1>Sign up</h1>
      <div class="card" style="max-width:480px">
      <p>Demo only — nothing is sent anywhere and no password is stored.</p>
      <form id="signupForm" novalidate>
        <div><label for="suSchool">School name *</label><input id="suSchool" required><p class="field-error" id="suSchoolErr"></p></div>
        <div><label for="suEmail">Email *</label><input id="suEmail" type="email" required><p class="field-error" id="suEmailErr"></p></div>
        <button class="btn btn-primary" type="submit">Create demo tenant</button>
      </form></div></section>`,

    dynamic: () => `<section class="wrap section"><h1>Do you want to make this DYNAMIC?</h1>
      <div class="banner"><p><strong>Right now, all data lives only in this browser.</strong> Clearing site data or using another computer means starting fresh.</p></div>
      <div class="card" style="max-width:720px">
        <h2>The next step: Python and PostgreSQL</h2>
        <p>With a real backend you get actual logins for many users, shared data across devices, and a live server.</p>
        <ol class="steps">
          <li>Design the PostgreSQL schema: one table per module, foreign keys and indexes.</li>
          <li>Build a Flask (or Django) app with routes that mirror the data.js functions: list, get, create, update, remove.</li>
          <li>Add real authentication: hashed passwords, sessions, and roles (admin, teacher, student, parent).</li>
          <li>Replace the body of each function in data.js with fetch() calls to the API — the screens stay unchanged.</li>
          <li>Keep the audit log on the server so every change is recorded even from other browsers.</li>
          <li>Deploy to a live server with a PostgreSQL database and daily backups.</li>
        </ol>
      </div></section>`
  };

  /* ---------- dashboard ---------- */
  function dashboard() {
    const s = DB.stats();
    const recent = DB.list("auditlog").slice(-6).reverse();
    return shell("Dashboard", null, `
      <div class="banner">
        <h2>Do you want to make this DYNAMIC?</h2>
        <p>This demo stores data only in this browser. See the next step: a Python + PostgreSQL backend with real logins and a live server.</p>
        <a class="btn btn-primary" href="#dynamic">Read the upgrade steps</a>
      </div>
      <div class="grid">
        <div class="card stat"><h3>Students</h3><p>${s.students}</p></div>
        <div class="card stat"><h3>Teachers</h3><p>${s.teachers}</p></div>
        <div class="card stat"><h3>Classes</h3><p>${s.classes}</p></div>
        <div class="card stat"><h3>Fee collected</h3><p>${pkr(s.collected)}</p></div>
        <div class="card stat"><h3>Unpaid challans</h3><p>${s.unpaid}</p></div>
        <div class="card stat"><h3>Attendance</h3><p>${s.attPct}%</p></div>
        <div class="card stat"><h3>Average marks</h3><p>${s.avgMarks}</p></div>
        <div class="card stat"><h3>Open messages</h3><p>${s.openTickets}</p></div>
      </div>
      <div class="card" style="margin-top:1rem">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem">
          <h2 style="margin:0">Recent activity</h2>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap">
            <button class="btn btn-sm" id="exportBtn">Export JSON</button>
            <input type="file" id="importFile" accept=".json" class="visually-hidden" hidden>
            <label for="importFile" class="btn btn-sm">Import JSON</label>
            <button class="btn btn-sm" id="resetBtn">Reset demo data</button>
            <button class="btn btn-sm" onclick="window.print()">Print</button>
          </div>
        </div>
        <div id="dashMsg" style="margin-top:.6rem"></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Action</th><th>Module</th><th>Detail</th><th>By</th><th>Time</th></tr></thead>
          <tbody>${recent.length ? recent.map(a => `<tr><td>${esc(a.action)}</td><td>${esc(a.module)}</td>
            <td>${esc(a.detail)}</td><td>${esc(a.by)}</td><td>${esc(a.at)}</td></tr>`).join("")
            : `<tr><td colspan="5" class="empty">No activity yet.</td></tr>`}</tbody></table></div>
      </div>`);
  }

  function superAdmin() {
    const tenants = DB.list("tenants"), plans = DB.list("plans"), subs = DB.list("subscriptions");
    const pay = DB.list("subscriptionpayments").filter(p => p.status !== "cancelled");
    const mrr = pay.reduce((t, p) => t + Number(p.amount || 0), 0);
    return shell("Super admin panel", null, `
      <div class="grid">
        <div class="card stat"><h3>Tenants</h3><p>${tenants.length}</p></div>
        <div class="card stat"><h3>Plans</h3><p>${plans.length}</p></div>
        <div class="card stat"><h3>Active subscriptions</h3><p>${subs.filter(x => x.status === "active").length}</p></div>
        <div class="card stat"><h3>Subscription revenue</h3><p>${pkr(mrr)}</p></div>
      </div>
      <p style="margin-top:1rem">Manage tenants, plans, subscriptions and their payments from the SaaS group in the sidebar.</p>`);
  }

  /* ---------- router ---------- */
  function route() {
    const hash = location.hash.replace(/^#/, "") || "home";
    const [a, b, c] = hash.split("/");
    document.querySelectorAll(".topnav a").forEach(l =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + a));
    window.scrollTo(0, 0);

    if (pages[a]) { main.innerHTML = `<div class="wrap">${pages[a]()}</div>`; afterPublic(a); return; }
    if (a === "dashboard") { main.innerHTML = dashboard(); afterDashboard(); return; }
    if (a === "admin") { main.innerHTML = superAdmin(); return; }
    if (a === "module" && b && c) { renderDetail(b, c, main); return; }
    if (a === "module" && b) { renderModule(b, main); return; }
    main.innerHTML = '<div class="wrap"><p class="msg err">Page not found. <a href="#home">Go home</a>.</p></div>';
  }

  function afterPublic(a) {
    if (a === "contact") {
      const f = document.getElementById("contactForm");
      f.addEventListener("submit", e => {
        e.preventDefault();
        let ok = true;
        [["cName", v => !!v, "Please enter your name."],
         ["cEmail", v => /.+@.+\..+/.test(v), "Please enter a valid email."],
         ["cSubject", v => !!v, "Please enter a subject."],
         ["cMsg", v => !!v, "Please enter a message."]].forEach(([id, test, msg]) => {
          const el = document.getElementById(id), err = document.getElementById(id + "Err");
          if (!test(el.value.trim())) { err.textContent = msg; ok = false; } else err.textContent = "";
        });
        if (!ok) return;
        DB.create("contactmessages", {
          name: cName.value.trim(), email: cEmail.value.trim(),
          subject: cSubject.value.trim(), message: cMsg.value.trim(), status: "open"
        });
        document.getElementById("cDone").hidden = false; f.reset();
      });
    }
    if (a === "login") {
      document.getElementById("loginForm").addEventListener("submit", e => {
        e.preventDefault();
        const role = document.getElementById("roleSel").value;
        sessionStorage.setItem("role", role);
        updateRoleChip();
        location.hash = "#dashboard";
      });
    }
    if (a === "signup") {
      document.getElementById("signupForm").addEventListener("submit", e => {
        e.preventDefault();
        const school = suSchool.value.trim(), email = suEmail.value.trim();
        let ok = true;
        if (!school) { suSchoolErr.textContent = "School name is required."; ok = false; } else suSchoolErr.textContent = "";
        if (!/.+@.+\..+/.test(email)) { suEmailErr.textContent = "Enter a valid email."; ok = false; } else suEmailErr.textContent = "";
        if (!ok) return;
        DB.create("tenants", { name: school, domain: "", status: "active" });
        sessionStorage.setItem("role", "admin"); updateRoleChip();
        location.hash = "#dashboard";
      });
    }
  }

  function afterDashboard() {
    const msg = document.getElementById("dashMsg");
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([DB.exportJSON()], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "cloudschool-backup.json";
      link.click(); URL.revokeObjectURL(link.href);
      msg.innerHTML = '<p class="msg ok">Backup file downloaded.</p>';
    });
    document.getElementById("importFile").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try { DB.importJSON(reader.result); msg.innerHTML = '<p class="msg ok">Data imported.</p>'; route(); }
        catch (err) { msg.innerHTML = `<p class="msg err">Import failed: ${esc(err.message)}</p>`; }
      };
      reader.readAsText(file);
    });
    document.getElementById("resetBtn").addEventListener("click", () => {
      if (confirm("Reset all demo data to the original sample data?")) { DB.reset(); route(); }
    });
  }

  function updateRoleChip() {
    const role = sessionStorage.getItem("role");
    const chip = document.getElementById("roleChip");
    if (role) { chip.hidden = false; chip.textContent = "Role: " + role; }
    document.getElementById("loginLink").textContent = role ? "Switch role" : "Login";
  }

  /* mobile menu + start */
  const menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("topnav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });
  window.addEventListener("hashchange", route);
  updateRoleChip();
  route();
})();