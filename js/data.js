/* Single storage layer. Replace the body of each function with an API call later. */
(function () {
  const KEY = "cloudschool_db_v1";
  const now = () => new Date().toISOString().slice(0, 16).replace("T", " ");

  function readAll() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; }
    catch (e) { console.error("Bad stored data", e); return null; }
  }
  function writeAll(db) { localStorage.setItem(KEY, JSON.stringify(db)); }

  function audit(action, module, id, detail) {
    const db = readAll();
    db.auditlog.push({
      id: nextId(db, "auditlog"), action, module, recordId: id,
      detail: detail || "", at: now(), by: (window.sessionStorage.getItem("role") || "admin")
    });
    writeAll(db);
  }
  function nextId(db, mod) {
    const rows = db[mod] || [];
    return rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1;
  }

  const DB = {
    list(mod) { const db = readAll(); return db && db[mod] ? db[mod].slice() : []; },
    get(mod, id) { return DB.list(mod).find(r => String(r.id) === String(id)) || null; },

    create(mod, obj) {
      const db = readAll();
      const row = Object.assign({ id: nextId(db, mod), createdAt: now() }, obj);
      db[mod].push(row);
      writeAll(db);
      if (mod !== "auditlog") audit("create", mod, row.id, row.name || row.title || row.student || "");
      return row;
    },
    update(mod, id, patch) {
      const db = readAll();
      const i = db[mod].findIndex(r => String(r.id) === String(id));
      if (i === -1) return null;
      db[mod][i] = Object.assign({}, db[mod][i], patch, { id: db[mod][i].id });
      writeAll(db);
      if (mod !== "auditlog") audit("update", mod, id, patch.name || patch.title || "");
      return db[mod][i];
    },
    remove(mod, id) {
      const db = readAll();
      db[mod] = db[mod].filter(r => String(r.id) !== String(id));
      writeAll(db);
      audit("delete", mod, id, "");
    },
    /* Cancel/Reverse: never erases; keeps the record with a status + reason. */
    cancel(mod, id, reason, label) {
      return DB.update(mod, id, { status: "cancelled", cancelReason: reason, cancelledAt: now(), cancelLabel: label || "cancelled" });
    },
    exportJSON() { return JSON.stringify(readAll(), null, 2); },
    importJSON(text) {
      const db = JSON.parse(text);
      if (!db || typeof db !== "object" || !Array.isArray(db.students)) throw new Error("Not a valid CloudSchool backup file.");
      writeAll(db);
    },
    reset() { localStorage.removeItem(KEY); seed(); },
    stats() {
      const L = DB.list;
      const payments = L("feepayments").filter(p => p.status !== "cancelled");
      const collected = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
      const challans = L("feechallans");
      const unpaid = challans.filter(c => c.status !== "paid" && c.status !== "cancelled").length;
      const att = L("studentattendance");
      const present = att.filter(a => a.status === "present").length;
      const attPct = att.length ? Math.round((present / att.length) * 100) : 0;
      const marks = L("marks");
      const avgMarks = marks.length ? Math.round(marks.reduce((s, m) => s + Number(m.marks || 0), 0) / marks.length) : 0;
      return {
        students: L("students").length, teachers: L("teachers").length,
        classes: L("classes").length, collected, unpaid, attPct, avgMarks,
        openTickets: L("contactmessages").filter(m => m.status !== "closed").length
      };
    }
  };
  window.DB = DB;

  /* ---------- Seed data (demo only) ---------- */
  function seed() {
    const db = {
      students: [
        { id: 1, name: "Ayesha Khan", roll: "S-101", classSection: "6-A", guardian: "Imran Khan", phone: "0300-1112233", status: "active", createdAt: "2026-01-10" },
        { id: 2, name: "Bilal Ahmed", roll: "S-102", classSection: "7-B", guardian: "Sara Ahmed", phone: "0301-2223344", status: "active", createdAt: "2026-01-11" },
        { id: 3, name: "Fatima Noor", roll: "S-103", classSection: "8-A", guardian: "Ali Noor", phone: "0302-3334455", status: "active", createdAt: "2026-01-12" }
      ],
      parents: [
        { id: 1, name: "Imran Khan", student: "Ayesha Khan", phone: "0300-1112233", email: "imran@example.com", relation: "father", createdAt: "2026-01-10" },
        { id: 2, name: "Sara Ahmed", student: "Bilal Ahmed", phone: "0301-2223344", email: "sara@example.com", relation: "mother", createdAt: "2026-01-11" }
      ],
      admissions: [
        { id: 1, applicant: "Hina Raza", classApplied: "5-A", date: "2026-02-01", status: "pending", notes: "Transfer from another school", createdAt: "2026-02-01" }
      ],
      classes: [
        { id: 1, name: "6-A", teacher: "Nadia Iqbal", room: "12", students: 28, createdAt: "2026-01-05" },
        { id: 2, name: "7-B", teacher: "Owais Malik", room: "14", students: 26, createdAt: "2026-01-05" },
        { id: 3, name: "8-A", teacher: "Nadia Iqbal", room: "9", students: 30, createdAt: "2026-01-05" }
      ],
      subjects: [
        { id: 1, name: "Mathematics", code: "MATH", classSection: "6-A", createdAt: "2026-01-05" },
        { id: 2, name: "English", code: "ENG", classSection: "6-A", createdAt: "2026-01-05" },
        { id: 3, name: "Science", code: "SCI", classSection: "7-B", createdAt: "2026-01-05" }
      ],
      teachers: [
        { id: 1, name: "Nadia Iqbal", subject: "Mathematics", phone: "0333-1234567", email: "nadia@example.com", status: "active", createdAt: "2026-01-05" },
        { id: 2, name: "Owais Malik", subject: "Science", phone: "0334-7654321", email: "owais@example.com", status: "active", createdAt: "2026-01-05" }
      ],
      timetable: [
        { id: 1, classSection: "6-A", day: "Monday", period: "1", subject: "Mathematics", teacher: "Nadia Iqbal", createdAt: "2026-01-06" }
      ],
      studentattendance: [
        { id: 1, student: "Ayesha Khan", classSection: "6-A", date: "2026-02-10", status: "present", createdAt: "2026-02-10" },
        { id: 2, student: "Bilal Ahmed", classSection: "7-B", date: "2026-02-10", status: "absent", createdAt: "2026-02-10" },
        { id: 3, student: "Fatima Noor", classSection: "8-A", date: "2026-02-10", status: "present", createdAt: "2026-02-10" }
      ],
      staffattendance: [
        { id: 1, staff: "Nadia Iqbal", date: "2026-02-10", status: "present", createdAt: "2026-02-10" }
      ],
      homework: [
        { id: 1, classSection: "6-A", subject: "Mathematics", title: "Chapter 4 exercises", due: "2026-02-15", details: "Solve exercises 4.1 to 4.5", createdAt: "2026-02-10" }
      ],
      exams: [
        { id: 1, name: "Mid-Term 2026", classSection: "6-A", startDate: "2026-03-02", endDate: "2026-03-09", status: "scheduled", createdAt: "2026-02-01" }
      ],
      marks: [
        { id: 1, exam: "Mid-Term 2026", student: "Ayesha Khan", subject: "Mathematics", marks: 88, total: 100, grade: "A", createdAt: "2026-03-10" },
        { id: 2, exam: "Mid-Term 2026", student: "Bilal Ahmed", subject: "Science", marks: 72, total: 100, grade: "B", createdAt: "2026-03-10" }
      ],
      feestructures: [
        { id: 1, classSection: "6-A", title: "Monthly fee", amount: 4500, frequency: "monthly", createdAt: "2026-01-05" },
        { id: 2, classSection: "7-B", title: "Monthly fee", amount: 4800, frequency: "monthly", createdAt: "2026-01-05" }
      ],
      feechallans: [
        { id: 1, student: "Ayesha Khan", month: "2026-02", amount: 4500, status: "paid", due: "2026-02-10", createdAt: "2026-02-01" },
        { id: 2, student: "Bilal Ahmed", month: "2026-02", amount: 4800, status: "unpaid", due: "2026-02-10", createdAt: "2026-02-01" }
      ],
      feepayments: [
        { id: 1, challan: "1", student: "Ayesha Khan", amount: 4500, method: "cash", date: "2026-02-08", status: "completed", createdAt: "2026-02-08" }
      ],
      scholarships: [
        { id: 1, student: "Fatima Noor", type: "merit", percent: 25, reason: "Top position in class", createdAt: "2026-01-20" }
      ],
      librarybooks: [
        { id: 1, title: "Matilda", author: "Roald Dahl", isbn: "978-0142410370", copies: 3, available: 3, createdAt: "2026-01-15" }
      ],
      transportroutes: [
        { id: 1, route: "R-1 North", driver: "Rashid", vehicle: "LEA-4521", stops: "Main Blvd, Model Town", fare: 2500, createdAt: "2026-01-15" }
      ],
      hostel: [
        { id: 1, room: "H-101", capacity: 4, occupied: 3, warden: "Kamran", createdAt: "2026-01-15" }
      ],
      certificates: [
        { id: 1, student: "Ayesha Khan", type: "character", issueDate: "2026-03-15", status: "issued", createdAt: "2026-03-15" }
      ],
      events: [
        { id: 1, title: "Annual Sports Day", date: "2026-04-10", audience: "all", details: "Inter-house athletics", createdAt: "2026-03-01" }
      ],
      expenses: [
        { id: 1, title: "Electricity bill", category: "utilities", amount: 38000, date: "2026-02-05", status: "recorded", createdAt: "2026-02-05" }
      ],
      payroll: [
        { id: 1, staff: "Nadia Iqbal", month: "2026-02", gross: 65000, deductions: 3000, net: 62000, status: "paid", createdAt: "2026-02-28" }
      ],
      users: [
        { id: 1, name: "Admin User", email: "admin@example.com", role: "admin", status: "active", createdAt: "2026-01-01" },
        { id: 2, name: "Nadia Iqbal", email: "nadia@example.com", role: "teacher", status: "active", createdAt: "2026-01-05" }
      ],
      branches: [
        { id: 1, name: "Main Campus", city: "Lahore", phone: "042-111222333", createdAt: "2026-01-01" }
      ],
      settings: [
        { id: 1, key: "school_name", value: "CloudSchool Demo", createdAt: "2026-01-01" }
      ],
      notifications: [
        { id: 1, title: "Fee reminder", body: "February challans are due on the 10th.", audience: "parents", createdAt: "2026-02-01" }
      ],
      auditlog: [],
      contactmessages: [
        { id: 1, name: "Parent Visitor", email: "parent@example.com", subject: "Admission query", message: "Is registration open for grade 3?", status: "open", createdAt: "2026-02-12" }
      ],
      tenants: [
        { id: 1, name: "Demo School", domain: "demo.cloudschool.app", status: "active", createdAt: "2026-01-01" }
      ],
      plans: [
        { id: 1, name: "Standard", price: 6000, period: "month", features: "All modules, 1 branch, email support", createdAt: "2026-01-01" }
      ],
      subscriptions: [
        { id: 1, tenant: "Demo School", plan: "Standard", start: "2026-01-01", status: "active", createdAt: "2026-01-01" }
      ],
      subscriptionpayments: [
        { id: 1, subscription: "1", tenant: "Demo School", amount: 6000, method: "bank", date: "2026-02-01", status: "completed", createdAt: "2026-02-01" }
      ]
    };
    writeAll(db);
    db.auditlog.push({ id: 1, action: "seed", module: "all", recordId: "", detail: "Sample data loaded", at: now(), by: "system" });
    writeAll(db);
  }
  if (!readAll()) seed();
})();