const hospitals = [
    { name: "AMRI Hospitals", type: "Multi-Specialty Private", icon: "🏥", status: "open", dist: "1.2 km", time: "8 min", rating: 4.7, reviews: 1240, specs: ["Cardiology", "Neurology", "Oncology"] },
    { name: "SSKM Hospital", type: "Government Teaching Hospital", icon: "🏛️", status: "emergency", dist: "2.8 km", time: "12 min", rating: 4.3, reviews: 3800, specs: ["Emergency", "Surgery", "Pediatrics"] },
    { name: "Apollo Gleneagles", type: "Super-Specialty Private", icon: "⚕️", status: "open", dist: "4.1 km", time: "18 min", rating: 4.8, reviews: 2950, specs: ["Oncology", "Transplant", "Cardiology"] },
    { name: "Calcutta Medical College", type: "Government Medical College", icon: "🎓", status: "open", dist: "3.5 km", time: "15 min", rating: 4.2, reviews: 5100, specs: ["Surgery", "OB/GYN", "Psychiatry"] },
    { name: "Fortis Hospital Kolkata", type: "Corporate Multi-Specialty", icon: "🔬", status: "open", dist: "6.0 km", time: "22 min", rating: 4.6, reviews: 1780, specs: ["Orthopedics", "Urology", "Dermatology"] },
    { name: "RN Tagore Hospital", type: "Cardiac & Vascular Center", icon: "❤️", status: "emergency", dist: "7.3 km", time: "28 min", rating: 4.9, reviews: 990, specs: ["Cardiac", "Vascular", "Critical Care"] },
];

const grid = document.getElementById('hospital-grid');
hospitals.forEach((h, i) => {
    const stars = '★'.repeat(Math.floor(h.rating)) + (h.rating % 1 >= 0.5 ? '½' : '');
    grid.innerHTML += `
        <div class="hospital-card">
          <div class="card-top">
            <div class="hospital-icon">${h.icon}</div>
            <span class="badge ${h.status}">${h.status === 'open' ? '● Open Now' : '🚨 Emergency'}</span>
          </div>
          <div class="hospital-name">${h.name}</div>
          <div class="hospital-type">${h.type}</div>
          <div class="meta-row">
            <span class="meta-item"><span class="meta-icon">📍</span>${h.dist} away</span>
            <span class="meta-item"><span class="meta-icon">🚗</span>${h.time} drive</span>
          </div>
          <div class="specialties">${h.specs.map(s => `<span class="spec-tag">${s}</span>`).join('')}</div>
          <div class="rating-row">
            <div><span class="stars">${'★'.repeat(Math.floor(h.rating))}</span><span class="rating-num">${h.rating} (${h.reviews.toLocaleString()} reviews)</span></div>
            <button class="directions-btn">Directions →</button>
          </div>
        </div>
      `;
});