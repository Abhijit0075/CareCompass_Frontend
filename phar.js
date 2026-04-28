const pharmacies = [
  { name: "Apollo Pharmacy", chain: "Apollo Health & Lifestyle", icon: "⚕️", open: true, hours: "Open 24 hrs", dist: "0.4 km", rating: 4.7, delivery: true },
  { name: "MedPlus", chain: "MedPlus Health Services", icon: "💊", open: true, hours: "Open until 10 PM", dist: "0.9 km", rating: 4.5, delivery: true },
  { name: "Guardian Pharmacy", chain: "Guardian Lifecare", icon: "🛡️", open: false, hours: "Opens at 8 AM", dist: "1.3 km", rating: 4.3, delivery: false },
  { name: "Netmeds Pharmacy", chain: "Netmeds.com Partner Store", icon: "🟢", open: true, hours: "Open 24 hrs", dist: "1.7 km", rating: 4.6, delivery: true },
  { name: "1mg Store", chain: "Tata 1mg Partner Outlet", icon: "🔵", open: true, hours: "Open until 9 PM", dist: "2.2 km", rating: 4.4, delivery: true },
  { name: "Hahnemann Pharmacy", chain: "Homeopathy Specialist", icon: "🌿", open: true, hours: "Open until 8 PM", dist: "3.0 km", rating: 4.8, delivery: false },
];

const list = document.getElementById('pharma-list');
pharmacies.forEach(p => {
  list.innerHTML += `
        <div class="pharmacy-card">
          <div class="ph-icon">${p.icon}</div>
          <div class="ph-info">
            <div class="ph-name">${p.name}</div>
            <div class="ph-chain">${p.chain}</div>
            <div class="ph-meta">
              <span>⏰ ${p.hours}</span>
              <span>⭐ ${p.rating}</span>
              ${p.delivery ? '<span>🚚 Delivers</span>' : '<span>🏪 In-store only</span>'}
            </div>
          </div>
          <div class="ph-right">
            <span class="open-badge ${p.open ? 'open' : 'closed'}">${p.open ? '● Open' : '○ Closed'}</span>
            <div class="ph-dist">${p.dist}</div>
            <button class="order-btn">${p.delivery ? 'Order Online' : 'Get Directions'}</button>
          </div>
        </div>
      `;
});

document.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
  });
});