/* Schema for all 33 modules. The generic screen in crud.js reads this. */
window.MODULES = [
  { key: "students", label: "Students", group: "People", fields: [
    { n: "name", l: "Full name", t: "text", req: 1 }, { n: "roll", l: "Roll number", t: "text", req: 1 },
    { n: "classSection", l: "Class / section", t: "text", req: 1 }, { n: "guardian", l: "Guardian", t: "text" },
    { n: "phone", l: "Phone", t: "text" }, { n: "status", l: "Status", t: "select", o: ["active", "inactive"] }],
    search: ["name", "roll"], filter: { f: "status", o: ["active", "inactive"] } },

  { key: "parents", label: "Parents", group: "People", fields: [
    { n: "name", l: "Name", t: "text", req: 1 }, { n: "student", l: "Student", t: "text", req: 1 },
    { n: "relation", l: "Relation", t: "select", o: ["father", "mother", "guardian"] },
    { n: "phone", l: "Phone", t: "text" }, { n: "email", l: "Email", t: "text" }],
    search: ["name", "student"] },

  { key: "teachers", label: "Teachers", group: "People", fields: [
    { n: "name", l: "Name", t: "text", req: 1 }, { n: "subject", l: "Subject", t: "text", req: 1 },
    { n: "phone", l: "Phone", t: "text" }, { n: "email", l: "Email", t: "text" },
    { n: "status", l: "Status", t: "select", o: ["active", "inactive"] }],
    search: ["name", "subject"], filter: { f: "status", o: ["active", "inactive"] } },

  { key: "admissions", label: "Admissions", group: "People", fields: [
    { n: "applicant", l: "Applicant name", t: "text", req: 1 }, { n: "classApplied", l: "Class applied", t: "text", req: 1 },
    { n: "date", l: "Application date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["pending", "approved", "rejected"] },
    { n: "notes", l: "Notes", t: "textarea" }],
    search: ["applicant"], filter: { f: "status", o: ["pending", "approved", "rejected"] } },

  { key: "classes", label: "Classes and sections", group: "Academics", fields: [
    { n: "name", l: "Class name", t: "text", req: 1 }, { n: "teacher", l: "Class teacher", t: "text" },
    { n: "room", l: "Room", t: "text" }, { n: "students", l: "Student count", t: "number" }],
    search: ["name", "teacher"] },

  { key: "subjects", label: "Subjects", group: "Academics", fields: [
    { n: "name", l: "Subject", t: "text", req: 1 }, { n: "code", l: "Code", t: "text", req: 1 },
    { n: "classSection", l: "Class / section", t: "text" }],
    search: ["name", "code"] },

  { key: "timetable", label: "Timetable", group: "Academics", fields: [
    { n: "classSection", l: "Class / section", t: "text", req: 1 },
    { n: "day", l: "Day", t: "select", o: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], req: 1 },
    { n: "period", l: "Period", t: "number", req: 1 }, { n: "subject", l: "Subject", t: "text", req: 1 },
    { n: "teacher", l: "Teacher", t: "text" }],
    search: ["classSection", "subject"], filter: { f: "day", o: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] } },

  { key: "studentattendance", label: "Student attendance", group: "Academics", fields: [
    { n: "student", l: "Student", t: "text", req: 1 }, { n: "classSection", l: "Class", t: "text", req: 1 },
    { n: "date", l: "Date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["present", "absent", "late"], req: 1 }],
    search: ["student"], filter: { f: "status", o: ["present", "absent", "late"] } },

  { key: "staffattendance", label: "Staff attendance", group: "Academics", fields: [
    { n: "staff", l: "Staff member", t: "text", req: 1 }, { n: "date", l: "Date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["present", "absent", "leave"], req: 1 }],
    search: ["staff"], filter: { f: "status", o: ["present", "absent", "leave"] } },

  { key: "homework", label: "Homework", group: "Academics", fields: [
    { n: "classSection", l: "Class", t: "text", req: 1 }, { n: "subject", l: "Subject", t: "text", req: 1 },
    { n: "title", l: "Title", t: "text", req: 1 }, { n: "due", l: "Due date", t: "date", req: 1 },
    { n: "details", l: "Details", t: "textarea" }],
    search: ["title", "classSection"] },

  { key: "exams", label: "Exams", group: "Academics", fields: [
    { n: "name", l: "Exam name", t: "text", req: 1 }, { n: "classSection", l: "Class", t: "text", req: 1 },
    { n: "startDate", l: "Start date", t: "date", req: 1 }, { n: "endDate", l: "End date", t: "date" },
    { n: "status", l: "Status", t: "select", o: ["scheduled", "ongoing", "finished"] }],
    search: ["name"], filter: { f: "status", o: ["scheduled", "ongoing", "finished"] } },

  { key: "marks", label: "Marks and result cards", group: "Academics", fields: [
    { n: "exam", l: "Exam", t: "text", req: 1 }, { n: "student", l: "Student", t: "text", req: 1 },
    { n: "subject", l: "Subject", t: "text", req: 1 },
    { n: "marks", l: "Marks obtained", t: "number", req: 1 }, { n: "total", l: "Total marks", t: "number", req: 1 },
    { n: "grade", l: "Grade", t: "text" }],
    search: ["student", "exam"] },

  { key: "feestructures", label: "Fee structures", group: "Fees", fields: [
    { n: "classSection", l: "Class", t: "text", req: 1 }, { n: "title", l: "Fee title", t: "text", req: 1 },
    { n: "amount", l: "Amount (PKR)", t: "number", req: 1 },
    { n: "frequency", l: "Frequency", t: "select", o: ["monthly", "quarterly", "annual"] }],
    search: ["title", "classSection"] },

  { key: "feechallans", label: "Fee challans", group: "Fees", noDelete: true, cancelLabel: "Cancel challan", fields: [
    { n: "student", l: "Student", t: "text", req: 1 }, { n: "month", l: "Month", t: "text", req: 1 },
    { n: "amount", l: "Amount (PKR)", t: "number", req: 1 }, { n: "due", l: "Due date", t: "date" },
    { n: "status", l: "Status", t: "select", o: ["unpaid", "paid", "cancelled"] }],
    search: ["student"], filter: { f: "status", o: ["unpaid", "paid", "cancelled"] } },

  { key: "feepayments", label: "Fee payments", group: "Fees", noDelete: true, cancelLabel: "Reverse payment", fields: [
    { n: "student", l: "Student", t: "text", req: 1 }, { n: "challan", l: "Challan id", t: "text" },
    { n: "amount", l: "Amount (PKR)", t: "number", req: 1 },
    { n: "method", l: "Method", t: "select", o: ["cash", "bank", "card"], req: 1 },
    { n: "date", l: "Date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["completed", "cancelled"] }],
    search: ["student"], filter: { f: "status", o: ["completed", "cancelled"] } },

  { key: "scholarships", label: "Scholarships and discounts", group: "Fees", fields: [
    { n: "student", l: "Student", t: "text", req: 1 },
    { n: "type", l: "Type", t: "select", o: ["merit", "need", "sibling"], req: 1 },
    { n: "percent", l: "Discount %", t: "number", req: 1 }, { n: "reason", l: "Reason", t: "text" }],
    search: ["student"], filter: { f: "type", o: ["merit", "need", "sibling"] } },

  { key: "librarybooks", label: "Library books", group: "Operations", fields: [
    { n: "title", l: "Title", t: "text", req: 1 }, { n: "author", l: "Author", t: "text", req: 1 },
    { n: "isbn", l: "ISBN", t: "text" }, { n: "copies", l: "Copies", t: "number", req: 1 },
    { n: "available", l: "Available", t: "number" }],
    search: ["title", "author"] },

  { key: "transportroutes", label: "Transport routes", group: "Operations", fields: [
    { n: "route", l: "Route", t: "text", req: 1 }, { n: "driver", l: "Driver", t: "text" },
    { n: "vehicle", l: "Vehicle number", t: "text" }, { n: "stops", l: "Stops", t: "text" },
    { n: "fare", l: "Monthly fare (PKR)", t: "number" }],
    search: ["route", "driver"] },

  { key: "hostel", label: "Hostel", group: "Operations", fields: [
    { n: "room", l: "Room", t: "text", req: 1 }, { n: "capacity", l: "Capacity", t: "number", req: 1 },
    { n: "occupied", l: "Occupied", t: "number" }, { n: "warden", l: "Warden", t: "text" }],
    search: ["room", "warden"] },

  { key: "certificates", label: "Certificates", group: "Operations", fields: [
    { n: "student", l: "Student", t: "text", req: 1 },
    { n: "type", l: "Type", t: "select", o: ["character", "leaving", "bonafide"], req: 1 },
    { n: "issueDate", l: "Issue date", t: "date" },
    { n: "status", l: "Status", t: "select", o: ["requested", "issued"] }],
    search: ["student"], filter: { f: "status", o: ["requested", "issued"] } },

  { key: "events", label: "Events and notices", group: "Operations", fields: [
    { n: "title", l: "Title", t: "text", req: 1 }, { n: "date", l: "Date", t: "date", req: 1 },
    { n: "audience", l: "Audience", t: "select", o: ["all", "students", "parents", "staff"] },
    { n: "details", l: "Details", t: "textarea" }],
    search: ["title"] },

  { key: "expenses", label: "Expenses", group: "Finance", noDelete: true, cancelLabel: "Cancel expense", fields: [
    { n: "title", l: "Title", t: "text", req: 1 },
    { n: "category", l: "Category", t: "select", o: ["utilities", "salaries", "maintenance", "other"], req: 1 },
    { n: "amount", l: "Amount (PKR)", t: "number", req: 1 }, { n: "date", l: "Date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["recorded", "cancelled"] }],
    search: ["title"], filter: { f: "category", o: ["utilities", "salaries", "maintenance", "other"] } },

  { key: "payroll", label: "Payroll", group: "Finance", noDelete: true, cancelLabel: "Reverse payroll entry", fields: [
    { n: "staff", l: "Staff member", t: "text", req: 1 }, { n: "month", l: "Month", t: "text", req: 1 },
    { n: "gross", l: "Gross (PKR)", t: "number", req: 1 }, { n: "deductions", l: "Deductions (PKR)", t: "number" },
    { n: "net", l: "Net (PKR)", t: "number" },
    { n: "status", l: "Status", t: "select", o: ["paid", "pending", "cancelled"] }],
    search: ["staff", "month"], filter: { f: "status", o: ["paid", "pending", "cancelled"] } },

  { key: "users", label: "Users and roles", group: "Admin", fields: [
    { n: "name", l: "Name", t: "text", req: 1 }, { n: "email", l: "Email", t: "text", req: 1 },
    { n: "role", l: "Role", t: "select", o: ["admin", "teacher", "student", "parent"], req: 1 },
    { n: "status", l: "Status", t: "select", o: ["active", "inactive"] }],
    search: ["name", "email"], filter: { f: "role", o: ["admin", "teacher", "student", "parent"] } },

  { key: "branches", label: "Branches", group: "Admin", fields: [
    { n: "name", l: "Branch name", t: "text", req: 1 }, { n: "city", l: "City", t: "text" },
    { n: "phone", l: "Phone", t: "text" }],
    search: ["name", "city"] },

  { key: "settings", label: "Settings", group: "Admin", fields: [
    { n: "key", l: "Setting key", t: "text", req: 1 }, { n: "value", l: "Value", t: "text", req: 1 }],
    search: ["key"] },

  { key: "notifications", label: "Notifications", group: "Admin", fields: [
    { n: "title", l: "Title", t: "text", req: 1 }, { n: "body", l: "Message", t: "textarea", req: 1 },
    { n: "audience", l: "Audience", t: "select", o: ["all", "students", "parents", "staff"] }],
    search: ["title"] },

  { key: "auditlog", label: "Audit log", group: "Admin", readonly: true, fields: [
    { n: "action", l: "Action", t: "text" }, { n: "module", l: "Module", t: "text" },
    { n: "recordId", l: "Record", t: "text" }, { n: "detail", l: "Detail", t: "text" },
    { n: "by", l: "By", t: "text" }, { n: "at", l: "Time", t: "text" }],
    search: ["module", "action"], filter: { f: "action", o: ["create", "update", "delete", "cancel", "seed"] } },

  { key: "contactmessages", label: "Contact messages", group: "Admin", fields: [
    { n: "name", l: "Name", t: "text", req: 1 }, { n: "email", l: "Email", t: "text", req: 1 },
    { n: "subject", l: "Subject", t: "text", req: 1 }, { n: "message", l: "Message", t: "textarea", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["open", "closed"] }],
    search: ["name", "subject"], filter: { f: "status", o: ["open", "closed"] } },

  { key: "tenants", label: "Tenants", group: "SaaS", fields: [
    { n: "name", l: "Tenant name", t: "text", req: 1 }, { n: "domain", l: "Domain", t: "text" },
    { n: "status", l: "Status", t: "select", o: ["active", "suspended"] }],
    search: ["name"], filter: { f: "status", o: ["active", "suspended"] } },

  { key: "plans", label: "Plans", group: "SaaS", fields: [
    { n: "name", l: "Plan name", t: "text", req: 1 }, { n: "price", l: "Price (PKR)", t: "number", req: 1 },
    { n: "period", l: "Period", t: "select", o: ["month", "year"] },
    { n: "features", l: "Features", t: "textarea" }],
    search: ["name"] },

  { key: "subscriptions", label: "Subscriptions", group: "SaaS", noDelete: true, cancelLabel: "Cancel subscription", fields: [
    { n: "tenant", l: "Tenant", t: "text", req: 1 }, { n: "plan", l: "Plan", t: "text", req: 1 },
    { n: "start", l: "Start date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["active", "expired", "cancelled"] }],
    search: ["tenant"], filter: { f: "status", o: ["active", "expired", "cancelled"] } },

  { key: "subscriptionpayments", label: "Subscription payments", group: "SaaS", noDelete: true, cancelLabel: "Reverse payment", fields: [
    { n: "tenant", l: "Tenant", t: "text", req: 1 }, { n: "subscription", l: "Subscription id", t: "text" },
    { n: "amount", l: "Amount (PKR)", t: "number", req: 1 },
    { n: "method", l: "Method", t: "select", o: ["bank", "card", "cash"], req: 1 },
    { n: "date", l: "Date", t: "date", req: 1 },
    { n: "status", l: "Status", t: "select", o: ["completed", "cancelled"] }],
    search: ["tenant"], filter: { f: "status", o: ["completed", "cancelled"] } }
];
window.moduleBy = k => MODULES.find(m => m.key === k);