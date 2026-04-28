const API_BASE = 'http://localhost:5000/api';
let currentUser = null;
let socket = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  initGeolocation();
});

// Auth Check
function checkAuth() {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  if (token && user) {
    currentUser = JSON.parse(user);
    document.getElementById('user-name').textContent = currentUser.name;
    connectSocket(token);
  } else {
    document.getElementById('user-name').textContent = 'Guest';
    setTimeout(() => openModal('loginModal'), 1000);
  }
}

// Socket Connection
function connectSocket(token) {
  socket = io(API_BASE.replace('/api', ''), {
    auth: { token }
  });

  socket.on('connect', () => {
    console.log('✓ Connected to emergency network');
  });

  socket.on('sos:hospital_responding', (data) => {
    console.log('Hospital responding:', data);
    showNotification(`🏥 ${data.hospital.name} is sending help!`);
  });

  socket.on('sos:eta_update', (data) => {
    showNotification(`⏱️ Estimated arrival: ${data.etaMinutes} minutes`);
  });
}

// Geolocation
function initGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => console.log('Location enabled'),
      (err) => console.warn('Location access denied')
    );
  }
}

// SOS Trigger
async function triggerSOS() {
  if (!currentUser) {
    openModal('loginModal');
    return;
  }

  const confirmed = confirm('🚨 EMERGENCY ALERT\n\nThis will notify nearby hospitals immediately.\n\nProceed?');
  if (!confirmed) return;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const response = await fetch(`${API_BASE}/sos/trigger`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        });

        const data = await response.json();

        if (data.success) {
          window.location.href = `sos-active.html?id=${data.sosEventId}`;
        } else {
          alert('⚠️ ' + data.message);
        }
      } catch (error) {
        console.error('SOS error:', error);
        alert('⚠️ Failed to send alert. Please call 112 directly.');
      }
    },
    (error) => {
      alert('⚠️ Location access required for SOS.\n\nPlease enable location and try again.');
    }
  );
}

// Login
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const response = await fetch(`${API_BASE}/auth/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      currentUser = data.user;
      closeModal('loginModal');
      checkAuth();
      showNotification('✓ Welcome back!');
    } else {
      alert('⚠️ ' + data.message);
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('⚠️ Login failed. Please try again.');
  }
}

// Register
async function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const phone = document.getElementById('reg-phone').value;
  const password = document.getElementById('reg-password').value;

  try {
    const response = await fetch(`${API_BASE}/auth/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });

    const data = await response.json();

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      currentUser = data.user;
      closeModal('registerModal');
      checkAuth();
      showNotification('✓ Account created! Please complete your medical profile.');
      setTimeout(() => openProfileModal(), 1000);
    } else {
      alert('⚠️ ' + data.message);
    }
  } catch (error) {
    console.error('Register error:', error);
    alert('⚠️ Registration failed. Please try again.');
  }
}

// Profile Update
async function handleProfileUpdate(e) {
  e.preventDefault();

  const profileData = {
    bloodGroup: document.getElementById('blood-group').value,
    allergies: document.getElementById('allergies').value.split(',').map(s => s.trim()).filter(Boolean),
    medicalConditions: document.getElementById('conditions').value.split(',').map(s => s.trim()).filter(Boolean),
    currentMedications: document.getElementById('medications').value.split(',').map(s => s.trim()).filter(Boolean),
    emergencyContacts: []
  };

  const ecName = document.getElementById('ec-name').value;
  const ecPhone = document.getElementById('ec-phone').value;

  if (ecName && ecPhone) {
    profileData.emergencyContacts.push({ name: ecName, phone: ecPhone });
  }

  try {
    const response = await fetch(`${API_BASE}/auth/user/profile`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(profileData)
    });

    const data = await response.json();

    if (data.success) {
      closeModal('profileModal');
      showNotification('✓ Medical profile updated');
    } else {
      alert('⚠️ ' + data.message);
    }
  } catch (error) {
    console.error('Profile update error:', error);
    alert('⚠️ Failed to update profile.');
  }
}

// Modal Controls
function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

function openProfileModal() {
  if (!currentUser) {
    openModal('loginModal');
    return;
  }
  openModal('profileModal');
}

function toggleUserMenu() {
  if (!currentUser) {
    openModal('loginModal');
  } else {
    const menu = confirm('User Menu:\n\n1. Edit Profile\n2. Logout\n\nChoose an action:');
    if (menu) {
      openProfileModal();
    } else {
      logout();
    }
  }
}

function logout() {
  if (confirm('Logout from CareCompass')) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    if (socket) socket.disconnect();
    location.reload();
  }
}

// Notification
function showNotification(message) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Black Gold Health', { body: message });
  }
  alert(message);
}

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission()
}
let modebtn = document.querySelector("#mode");
let currMode = "dark"
modebtn.addEventListener("onclick", () => {
  if (currMode === "light") {
    document.querySelector("body").style.backgroundColor = "white";
  }
  else {
    currMode = "dark";
    document.querySelector("body").style.backgroundColor = "black";
  }
})