/* Generic module screen: list, search, filter, sort, pagination, detail, create, update, delete/cancel. */
(function () {
  const PER_PAGE = 6;
  const state = {}; // per-module view state

  function st(mod) {
    if (!state[mod]) state[mod] = { q: "", filter: "", sort: null, dir: 1, page: 1 };
    return state[mod];
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function rows(mod) {
    const m = moduleBy(mod), s = st(mod);
    let r = DB.list(mod);
    if (m.search && s.q) {
      const q = s.q.toLowerCase();
      r = r.filter(row => m.search.some(f => String(row[f] || "").toLowerCase().includes(q)));
    }
    if (m.filter && s.filter) r = r.filter(row => String(row[m.filter.f]) === s.filter);
    if (s.sort) r = r.slice().sort((a, b) => {
      const x = a[s.sort], y = b[s.sort];
      return (x == null ? "" : String(x)).localeCompare(y == null ? "" : String(y), undefined, { numeric: true }) * s.dir;
    });
    return r;
  }

  window.renderModule = function (mod, main) {
    const m = moduleBy(mod);
    if (!m) { main.innerHTML = '<p class="msg err">Unknown module.</p>'; return; }
    const s = st(mod), all = rows(mod);
    const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
    if (s.page > pages) s.page = pages;
    const pageRows = all.slice((s.page - 1) * PER_PAGE, s.page * PER_PAGE);

    const cols = m.fields.slice(0, 4);
    let html = `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
        <h2 style="margin:0">${esc(m.label)}</h2>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="window.print()">Print report</button>
          ${m.readonly ? "" : `<button class="btn btn-primary btn-sm" data-add="${mod}">Add new</button>`}
        </div>
      </div>
      <div id="msgSlot"></div>
      <div class="toolbar">
        ${m.search ? `<div class="grow"><label for="q">Search</label>
          <input id="q" type="search" value="${esc(s.q)}" placeholder="Search ${esc(m.label.toLowerCase())}"></div>` : ""}
        ${m.filter ? `<div><label for="flt">${esc(m.filter.f)}</label>
          <select id="flt"><option value="">All</option>
          ${m.filter.o.map(o => `<option ${s.filter === o ? "selected" : ""}>${esc(o)}</option>`).join("")}
          </select></div>` : ""}
        <div><label for="srt">Sort by</label>
          <select id="srt"><option value="">Newest first</option>
          ${m.fields.map(f => `<option value="${f.n}" ${s.sort === f.n ? "selected" : ""}>${esc(f.l)}</option>`).join("")}
          </select></div>
      </div>`;

    if (!all.length) {
      html += `<div class="empty"><p><strong>No records yet.</strong></p>
        <p>${m.readonly ? "Actions in other modules will appear here automatically." : "Use “Add new” to create the first record."}</p></div></div>`;
      main.innerHTML = html; wire(mod); return;
    }

    html += `<div class="table-wrap"><table>
      <thead><tr>
        ${cols.map(f => `<th><button data-sort="${f.n}" aria-label="Sort by ${esc(f.l)}">${esc(f.l)}${s.sort === f.n ? (s.dir === 1 ? " ▲" : " ▼") : ""}</button></th>`).join("")}
        <th>Actions</th></tr></thead>
      <tbody>${pageRows.map(row => `<tr>
        ${cols.map(f => `<td>${esc(row[f.n])}</td>`).join("")}
        <td><a class="btn btn-sm" href="#module/${mod}/${row.id}">View</a>
          ${m.readonly ? "" : `<button class="btn btn-sm" data-edit="${row.id}">Edit</button>
          ${m.noDelete
            ? `<button class="btn btn-sm btn-danger" data-cancel="${row.id}">Cancel</button>`
            : `<button class="btn btn-sm btn-danger" data-del="${row.id}">Delete</button>`}`}
        </td></tr>`).join("")}</tbody></table></div>
      <div class="pager"><span>${all.length} record${all.length === 1 ? "" : "s"}</span>
        <button class="btn btn-sm" data-page="${s.page - 1}" ${s.page <= 1 ? "disabled" : ""}>Previous</button>
        <span>Page ${s.page} of ${pages}</span>
        <button class="btn btn-sm" data-page="${s.page + 1}" ${s.page >= pages ? "disabled" : ""}>Next</button>
      </div></div>`;
    main.innerHTML = html;
    wire(mod);
  };

  window.renderDetail = function (mod, id, main) {
    const m = moduleBy(mod), row = DB.get(mod, id);
    if (!row) { main.innerHTML = '<p class="msg err">Record not found.</p>'; return; }
    main.innerHTML = `<div class="card">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem">
        <h2 style="margin:0">${esc(m.label)} — record #${esc(row.id)}</h2>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="window.print()">Print</button>
          <a class="btn btn-sm" href="#module/${mod}">Back to list</a>
          ${m.readonly ? "" : `<button class="btn btn-primary btn-sm" data-edit="${row.id}">Edit</button>`}
        </div></div>
      <dl class="detail-list" style="margin-top:1rem">
        ${m.fields.map(f => `<div><dt>${esc(f.l)}</dt><dd>${esc(row[f.n])}</dd></div>`).join("")}
        <div><dt>Created</dt><dd>${esc(row.createdAt)}</dd></div>
        ${row.cancelReason ? `<div><dt>Cancel reason</dt><dd>${esc(row.cancelReason)}</dd></div>` : ""}
      </dl></div>`;
    main.querySelector("[data-edit]")?.addEventListener("click", () => openForm(mod, row.id));
  };

  /* ---------- Form dialog (create / edit) ---------- */
  function openForm(mod, id) {
    const m = moduleBy(mod), row = id ? DB.get(mod, id) : null;
    const dlg = document.createElement("dialog");
    dlg.innerHTML = `<form method="dialog" novalidate>
      <h3>${row ? "Edit" : "New"} ${esc(m.label.toLowerCase())} record</h3>
      <div id="formMsg"></div>
      <div class="form-row">${m.fields.map(f => {
        const v = row ? (row[f.n] == null ? "" : row[f.n]) : "";
        let input;
        if (f.t === "select") input = `<select name="${f.n}"><option value="">Choose…</option>
          ${f.o.map(o => `<option ${String(v) === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
        else if (f.t === "textarea") input = `<textarea name="${f.n}">${esc(v)}</textarea>`;
        else input = `<input name="${f.n}" type="${f.t === "number" ? "number" : f.t === "date" ? "date" : "text"}" value="${esc(v)}">`;
        return `<div><label for="f-${f.n}">${esc(f.l)}${f.req ? " *" : ""}</label>
          ${input}<p class="field-error" data-err="${f.n}"></p></div>`;
      }).join("")}</div>
      <div class="dialog-actions">
        <button type="button" class="btn" data-close>Cancel</button>
        <button type="submit" class="btn btn-primary">${row ? "Save changes" : "Create"}</button>
      </div></form>`;
    document.body.appendChild(dlg);
    const form = dlg.querySelector("form");
    dlg.showModal();

    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = {};
      let ok = true;
      m.fields.forEach(f => {
        const el = form.elements[f.n], err = form.querySelector(`[data-err="${f.n}"]`);
        let v = el.value.trim();
        if (f.req && !v) { err.textContent = "This field is required."; ok = false; }
        else if (f.t === "number" && v && (isNaN(+v) || +v < 0)) { err.textContent = "Enter a valid number."; ok = false; }
        else err.textContent = "";
        data[f.n] = f.t === "number" ? (v === "" ? null : Number(v)) : v;
      });
      if (!ok) return;
      try {
        if (row) { DB.update(mod, id, data); showMsg(mod, "Record updated.", "ok"); }
        else { DB.create(mod, data); showMsg(mod, "Record created.", "ok"); }
        dlg.close(); dlg.remove();
        location.hash = row ? `#module/${mod}/${id}` : "#module/" + mod;
      } catch (err) {
        form.querySelector("#formMsg").innerHTML = `<p class="msg err">Could not save: ${esc(err.message)}</p>`;
      }
    });
    dlg.addEventListener("close", () => dlg.remove());
  }

  /* ---------- Delete / cancel dialogs ---------- */
  function openDelete(mod, id) {
    const m = moduleBy(mod), row = DB.get(mod, id);
    const dlg = document.createElement("dialog");
    dlg.innerHTML = `<form method="dialog">
      <h3>Delete this record?</h3>
      <p>This will permanently remove record #${esc(id)} from ${esc(m.label.toLowerCase())}. This cannot be undone.</p>
      <div class="dialog-actions">
        <button type="button" class="btn" data-close>Keep it</button>
        <button type="submit" class="btn btn-danger">Yes, delete</button>
      </div></form>`;
    document.body.appendChild(dlg); dlg.showModal();
    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("submit", () => { DB.remove(mod, id); dlg.remove(); showMsg(mod, "Record deleted.", "ok"); location.hash = "#module/" + mod; });
    dlg.addEventListener("close", () => dlg.remove());
  }

  function openCancel(mod, id) {
    const m = moduleBy(mod), row = DB.get(mod, id);
    const dlg = document.createElement("dialog");
    dlg.innerHTML = `<form method="dialog" novalidate>
      <h3>${esc(m.cancelLabel || "Cancel")}?</h3>
      <p>Financial and audit records are never erased. The record stays with status “cancelled” and your reason.</p>
      <label for="reason">Reason *</label>
      <textarea id="reason" required></textarea>
      <p class="field-error" id="reasonErr"></p>
      <div class="dialog-actions">
        <button type="button" class="btn" data-close>Keep it</button>
        <button type="submit" class="btn btn-danger">Confirm</button>
      </div></form>`;
    document.body.appendChild(dlg); dlg.showModal();
    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    dlg.addEventListener("submit", e => {
      e.preventDefault();
      const reason = dlg.querySelector("#reason").value.trim();
      if (!reason) { dlg.querySelector("#reasonErr").textContent = "A reason is required."; return; }
      DB.cancel(mod, id, reason, m.cancelLabel);
      dlg.remove(); showMsg(mod, "Record cancelled. It is kept for audit.", "ok");
      location.hash = "#module/" + mod;
    });
    dlg.addEventListener("close", () => dlg.remove());
  }

  function showMsg(mod, text, kind) {
    const slot = document.getElementById("msgSlot");
    if (slot) { slot.innerHTML = `<p class="msg ${kind}">${esc(text)}</p>`; }
  }

  /* ---------- Event wiring ---------- */
  function wire(mod) {
    const m = moduleBy(mod), s = st(mod), root = document.getElementById("main");
    const q = root.querySelector("#q"), flt = root.querySelector("#flt"), srt = root.querySelector("#srt");
    if (q) q.addEventListener("input", () => { s.q = q.value; s.page = 1; renderModule(mod, root); root.querySelector("#q").focus(); });
    if (flt) flt.addEventListener("change", () => { s.filter = flt.value; s.page = 1; renderModule(mod, root); });
    if (srt) srt.addEventListener("change", () => { s.sort = srt.value || null; s.dir = 1; renderModule(mod, root); });
    root.querySelectorAll("[data-sort]").forEach(b =>
      b.addEventListener("click", () => {
        if (s.sort === b.dataset.sort) s.dir = -s.dir; else { s.sort = b.dataset.sort; s.dir = 1; }
        renderModule(mod, root);
      }));
    root.querySelectorAll("[data-page]").forEach(b =>
      b.addEventListener("click", () => { s.page = Number(b.dataset.page); renderModule(mod, root); }));
    root.querySelector("[data-add]")?.addEventListener("click", () => openForm(mod, null));
    root.querySelectorAll("[data-edit]").forEach(b =>
      b.addEventListener("click", () => openForm(mod, b.dataset.edit)));
    root.querySelectorAll("[data-del]").forEach(b =>
      b.addEventListener("click", () => openDelete(mod, b.dataset.del)));
    root.querySelectorAll("[data-cancel]").forEach(b =>
      b.addEventListener("click", () => openCancel(mod, b.dataset.cancel)));
  }
})();