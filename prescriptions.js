const prescriptions = [
  { icon: "💊", name: "Metformin 500mg", dose: "1 tablet · Twice daily · After food", status: "active", doctor: "Dr. Priya Sharma", refillDate: "May 10, 2026", pills: "22 left", adherence: "92%" },
  { icon: "❤️", name: "Amlodipine 5mg", dose: "1 tablet · Once daily · Morning", status: "refill", doctor: "Dr. Priya Sharma", refillDate: "Apr 22, 2026", pills: "4 left", adherence: "88%" },
  { icon: "🧡", name: "Atorvastatin 20mg", dose: "1 tablet · Once daily · Night", status: "active", doctor: "Dr. Arnav Roy", refillDate: "May 18, 2026", pills: "30 left", adherence: "96%" },
  { icon: "🌿", name: "Vitamin D3 1000IU", dose: "1 capsule · Once daily · Morning", status: "active", doctor: "Self-prescribed", refillDate: "Jun 01, 2026", pills: "45 left", adherence: "79%" },
  { icon: "🔵", name: "Pantoprazole 40mg", dose: "1 tablet · Once daily · Before food", status: "refill", doctor: "Dr. Arnav Roy", refillDate: "Apr 20, 2026", pills: "2 left", adherence: "85%" },
  { icon: "⚪", name: "Cetirizine 10mg", dose: "1 tablet · As needed", status: "expired", doctor: "Dr. Arnav Roy", refillDate: "Mar 15, 2026", pills: "Expired", adherence: "—" },
];

const statusMap = { active: ['active-rx', '● Active'], refill: ['refill-rx', '⚠ Refill Soon'], expired: ['expired-rx', '✕ Expired'] };

const grid = document.getElementById('rx-grid');
prescriptions.forEach(rx => {
  const [cls, lbl] = statusMap[rx.status];
  grid.innerHTML += `
        <div class="rx-card">
          <div class="rx-top">
            <div class="rx-icon">${rx.icon}</div>
            <span class="rx-status ${cls}">${lbl}</span>
          </div>
          <div class="rx-name">${rx.name}</div>
          <div class="rx-dose">${rx.dose}</div>
          <div class="rx-info">
            <div class="rx-row"><span class="lbl">Doctor</span><span class="val">${rx.doctor}</span></div>
            <div class="rx-row"><span class="lbl">Refill by</span><span class="val">${rx.refillDate}</span></div>
            <div class="rx-row"><span class="lbl">Pills left</span><span class="val">${rx.pills}</span></div>
            <div class="rx-row"><span class="lbl">Adherence</span><span class="val" style="color:var(--green)">${rx.adherence}</span></div>
          </div>
          <div class="rx-footer">
            <button class="btn-sm btn-outline">Edit</button>
            <button class="btn-sm btn-fill">Refill →</button>
          </div>
        </div>`;
});

const alerts = [
  { icon: "⏰", name: "Amlodipine 5mg", time: "Today 8:00 AM", cls: "ok" },
  { icon: "⚠️", name: "Pantoprazole 40mg", time: "Refill in 2 days", cls: "urgent" },
  { icon: "🔔", name: "Metformin 500mg", time: "Due at 6:00 PM", cls: "soon" },
];

const aList = document.getElementById('alerts-list');
alerts.forEach(a => {
  aList.innerHTML += `
        <div class="alert-item">
          <div class="alert-icon">${a.icon}</div>
          <div><div class="alert-name">${a.name}</div><div class="alert-time">${a.time}</div></div>
          <span class="alert-urgency ${a.cls}">${a.cls === 'urgent' ? '!' : a.cls === 'soon' ? '~' : '✓'}</span>
        </div>`;
});

document.querySelectorAll('.view-btn').forEach(b => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
  });
});