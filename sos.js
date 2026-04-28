// Configuration
    const API_BASE = 'http://localhost:5000/api';
    const urlParams = new URLSearchParams(window.location.search);
    const sosEventId = urlParams.get('id');
    
    let socket = null;
    let startTime = Date.now();
    let timerInterval = null;
    
navigator.geolocation.getCurrentPosition((position) => {
  const lat = position.coords.latitude;
  const lng = position.coords.longitude;
  console.log(`Location: ${lat}, ${lng}`);
}, (error) => {
  console.error("Error obtaining location", error);
});

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
      if (!sosEventId) {
        alert('Invalid emergency session');
        window.location.href = 'index.html';
        return;
      }

      initSocket();
      loadSOSStatus();
      startTimer();
      playAlertSound();
    });

    // Socket Connection
    function initSocket() {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = 'index.html';
        return;
      }

      socket = io(API_BASE.replace('/api', ''), {
        auth: { token }
      });

      socket.on('connect', () => {
        console.log('✓ Connected to emergency network');
      });

      socket.on('sos:hospital_responding', (data) => {
        console.log('Hospital responding:', data);
        updateHospitalStatus(data.hospitalId, 'accepted');
        showNotification(`🏥 ${data.hospital.name} is sending help!`);
        document.getElementById('status-message').innerHTML = 
          `<strong style="color: var(--green);">✓ ${data.hospital.name} is responding!</strong><br>Help is on the way.`;
      });

      socket.on('sos:eta_update', (data) => {
        showNotification(`⏱️ Estimated arrival: ${data.etaMinutes} minutes`);
      });

      socket.on('sos:cancelled', () => {
        window.location.href = 'index.html';
      });
    }

    // Load SOS Status
    async function loadSOSStatus() {
      try {
        const response = await fetch(`${API_BASE}/sos/${sosEventId}/status`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const data = await response.json();
        
        if (data.success) {
          displayHospitals(data.hospitals);
          displayMedicalInfo(data.medicalSnapshot);
          
          if (data.status === 'resolved' || data.status === 'cancelled') {
            window.location.href = 'index.html';
          }
        }
      } catch (error) {
        console.error('Status load error:', error);
      }
    }

    // Display Hospitals
    function displayHospitals(hospitals) {
      const list = document.getElementById('hospital-list');
      document.getElementById('hospital-count').textContent = hospitals.length;

      if (hospitals.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--muted); padding: 40px;">No hospitals found nearby. Calling 112...</p>';
        setTimeout(() => {
          if (confirm('No registered hospitals nearby.\n\nWould you like to call emergency services (112)?')) {
            window.location.href = 'tel:112';
          }
        }, 3000);
        return;
      }

      hospitals.forEach(hospital => {
        const card = document.createElement('div');
        card.className = 'hospital-card';
        card.id = `hospital-${hospital._id || hospital.placeId}`;
        
        let status = 'alerted';
        let statusText = 'Alerted';
        
        if (hospital.acknowledged) {
          status = 'acknowledged';
          statusText = 'Acknowledged';
          card.classList.add('acknowledged');
        }
        
        if (hospital.accepted) {
          status = 'responding';
          statusText = '🚑 Responding';
          card.classList.add('accepted');
        }

        card.innerHTML = `
          <div class="hospital-icon">🏥</div>
          <div class="hospital-info">
            <div class="hospital-name">${hospital.name}</div>
            <div class="hospital-meta">
              <span>📍 ${(hospital.distanceMeters / 1000).toFixed(1)} km away</span>
              <span>📞 ${hospital.phone || 'N/A'}</span>
            </div>
          </div>
          <div class="hospital-status status-${status}">${statusText}</div>
        `;
        
        list.appendChild(card);
      });
    }

    // Display Medical Info
    function displayMedicalInfo(medical) {
      const container = document.getElementById('medical-info');
      
      const info = [
        { label: 'Blood Group', value: medical.bloodGroup || 'Unknown', icon: '🩸' },
        { label: 'Allergies', value: medical.allergies?.join(', ') || 'None listed', icon: '⚠️' },
        { label: 'Medical Conditions', value: medical.medicalConditions?.join(', ') || 'None listed', icon: '📋' },
        { label: 'Current Medications', value: medical.currentMedications?.join(', ') || 'None listed', icon: '💊' }
      ];

      info.forEach(item => {
        container.innerHTML += `
          <div class="info-item">
            <div class="info-label">${item.icon} ${item.label}</div>
            <div class="info-value">${item.value}</div>
          </div>
        `;
      });
    }

    // Update Hospital Status
    function updateHospitalStatus(hospitalId, status) {
      const card = document.getElementById(`hospital-${hospitalId}`);
      if (!card) return;

      card.classList.remove('acknowledged', 'accepted');
      
      const statusBadge = card.querySelector('.hospital-status');
      
      if (status === 'acknowledged') {
        card.classList.add('acknowledged');
        statusBadge.className = 'hospital-status status-acknowledged';
        statusBadge.textContent = 'Acknowledged';
      } else if (status === 'accepted') {
        card.classList.add('accepted');
        statusBadge.className = 'hospital-status status-responding';
        statusBadge.textContent = '🚑 Responding';
      }
    }

    // Timer
    function startTimer() {
      timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('timer').textContent = 
          `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      }, 1000);
    }

    // Cancel SOS
    async function cancelSOS() {
      if (!confirm('Cancel emergency alert?\n\nThis will stop all hospital notifications.')) {
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/sos/${sosEventId}/cancel`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const data = await response.json();
        
        if (data.success) {
          clearInterval(timerInterval);
          alert('✓ Emergency alert cancelled');
          window.location.href = 'index.html';
        }
      } catch (error) {
        console.error('Cancel error:', error);
        alert('⚠️ Failed to cancel alert');
      }
    }

    // Mark Safe
    async function markSafe() {
      if (!confirm('Confirm you are safe?\n\nThis will close the emergency alert.')) {
        return;
      }

      try {
        const response = await fetch(`${API_BASE}/sos/${sosEventId}/resolve`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const data = await response.json();
        
        if (data.success) {
          clearInterval(timerInterval);
          alert('✓ Marked as safe. Stay well!');
          window.location.href = 'index.html';
        }
      } catch (error) {
        console.error('Resolve error:', error);
        alert('⚠️ Failed to update status');
      }
    }

    // Alert Sound
    function playAlertSound() {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Emergency alert active. Help is on the way.');
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
      }
    }

    // Notification
    function showNotification(message) {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Black Gold Health', { 
          body: message,
          icon: '/favicon.ico',
          requireInteraction: true
        });
      }
    }

    // Prevent accidental navigation
    window.addEventListener('beforeunload', (e) => {
      e.preventDefault();
      e.returnValue = '';
    });

    // Poll status every 5 seconds
    setInterval(loadSOSStatus, 5000);