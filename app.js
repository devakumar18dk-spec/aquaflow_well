// Firebase Configuration
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "REDACTED_FIREBASE_KEY",
  authDomain: "aquaflowfinder.firebaseapp.com",
  databaseURL: "https://aquaflowfinder-default-rtdb.firebaseio.com",
  projectId: "aquaflowfinder",
  storageBucket: "aquaflowfinder.firebasestorage.app",
  messagingSenderId: "815365868952",
  appId: "1:815365868952:web:1023145f5dee136fe42fed"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// DOM Elements
const waterFill = document.getElementById('waterFill');
const statusBadge = document.getElementById('statusBadge');
const waterLevel = document.getElementById('waterLevel');
const remainingWater = document.getElementById('remainingWater');
const daysRemaining = document.getElementById('daysRemaining');
const lastUpdate = document.getElementById('lastUpdate');
const sensorGrid = document.getElementById('sensorGrid');
const wellDepth = document.getElementById('wellDepth');
const wellRadius = document.getElementById('wellRadius');
const totalCapacity = document.getElementById('totalCapacity');
const alertList = document.getElementById('alertList');
const sensors = {
    sensor1: document.getElementById('sensor1'),
    sensor2: document.getElementById('sensor2'),
    sensor3: document.getElementById('sensor3'),
    sensor4: document.getElementById('sensor4'),
    sensor5: document.getElementById('sensor5')
};

// Format number with commas
function formatNumber(num) {
    return num.toLocaleString('en-IN');
}
// she is 
// Format time ago
function timeAgo(timestamp) {
    if (!timestamp) return 'Never';
    const now = Math.floor(Date.now() / 1000);
    const diff = now - timestamp;
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
}
//Aks
// Calculate total capacity
function calculateTotalCapacity(radius, depth) {
    const volume = Math.PI * radius * radius * depth * 1000;
    return Math.round(volume);
}

// Update sensor display
function updateSensors(sensorData) {
    sensorGrid.innerHTML = '';
    
    Object.entries(sensorData).forEach(([sensorName, status], index) => {
        const sensorDiv = document.createElement('div');
        sensorDiv.className = `sensor-item ${status === 0 ? 'active' : ''}`;
        
        sensorDiv.innerHTML = `
            <div class="sensor-name">Sensor ${index + 1}</div>
            <div class="sensor-status" style="background: ${status === 0 ? '#48bb78' : '#e53e3e'}; color: white;">
                ${status === 0 ? 'IN WATER' : 'DRY'}
            </div>
            <div style="margin-top: 5px; font-size: 12px; color: #666;">
                Height: ${9 - (index * 2)}m
            </div>
        `;
        //h
        sensorGrid.appendChild(sensorDiv);
        
        // Update well visualization markers
        const sensorElement = sensors[`sensor${index + 1}`];
        if (sensorElement) {
            sensorElement.className = `sensor ${status === 0 ? 'active' : ''}`;
        }
    });
}

// Generate alerts based on well status
function generateAlerts(wellData) {
    const alerts = [];
    
    if (!wellData) {
        alerts.push({
            type: 'warning',
            message: 'No data received from well sensors'
        });
        return alerts;
    }
    
    const percentage = wellData.percentage_full || 0;
    const daysRemaining = wellData.days_remaining || 0;
    //itha
    // Critical level
    if (percentage < 20) {
        alerts.push({
            type: 'danger',
            message: `🚨 CRITICAL: Only ${percentage.toFixed(0)}% water remaining!`
        });
    } 
    // Low level
    else if (percentage < 40) {
        alerts.push({
            type: 'warning',
            message: `⚠️ LOW: Water level at ${percentage.toFixed(0)}% - Consider rationing`
        });
    }
    // Good level
    else {
        alerts.push({
            type: 'success',
            message: `✅ GOOD: Water level at ${percentage.toFixed(0)}%`
        });
    }
    
    // Days remaining alerts
    if (daysRemaining < 3) {
        alerts.push({
            type: 'danger',
            message: `⏳ URGENT: Water will last only ${daysRemaining} days!`
        });
    } else if (daysRemaining < 7) {
        alerts.push({
            type: 'warning',
            message: `📅 WARNING: Water will last ${daysRemaining} days at current usage`
        });
    } else {
        alerts.push({
            type: 'info',
            message: `📊 Prediction: Water will last ${daysRemaining} days`
        });
    }
    
    // Usage suggestion
    if (percentage > 70) {
        alerts.push({
            type: 'info',
            message: '💡 Suggestion: Water level good - normal usage recommended'
        });
    } else if (percentage > 30) {
        alerts.push({
            type: 'info',
            message: '💡 Suggestion: Moderate usage - avoid wastage'
        });
    } else {
        alerts.push({
            type: 'warning',
            message: '💡 Suggestion: Strict rationing - essential use only'
        });
    }
    
    return alerts;
}

// Update alert display
function updateAlerts(alerts) {
    alertList.innerHTML = '';
    
    alerts.forEach(alert => {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert ${alert.type}`;
        alertDiv.textContent = alert.message;
        alertList.appendChild(alertDiv);
    });
}

// Update status badge color
function updateStatusBadge(percentage) {
    let status = 'LOADING...';
    let color = '#718096';
    
    if (percentage >= 60) {
        status = 'GOOD ✅';
        color = '#48bb78';
    } else if (percentage >= 30) {
        status = 'MODERATE 🔶';
        color = '#ed8936';
    } else if (percentage > 0) {
        status = 'LOW ⚠️';
        color = '#e53e3e';
    } else {
        status = 'EMPTY ❌';
        color = '#a0aec0';
    }
    
    statusBadge.textContent = status;
    statusBadge.style.background = color;
    statusBadge.style.color = 'white';
}

// Main update function
function updateDashboard(wellData) {
    if (!wellData) return;
    
    // Update basic metrics
    const waterLevelValue = wellData.water_level || 0;
    const wellDepthValue = wellData.well_depth || 10;
    const percentage = (waterLevelValue / wellDepthValue) * 100;
    
    // Update water fill visualization
    waterFill.style.height = `${percentage}%`;
    
    // Update numeric displays
    waterLevel.textContent = `${waterLevelValue.toFixed(2)} / ${wellDepthValue.toFixed(1)} meters`;
    remainingWater.textContent = `${formatNumber(Math.round(wellData.volume_liters || 0))} liters`;
    daysRemaining.textContent = `${wellData.days_remaining || 0} days`;
    lastUpdate.textContent = timeAgo(wellData.last_update);
    
    // Update well info
    const radius = wellData.well_radius || 1.5;
    const depth = wellData.well_depth || 10;
    wellDepth.textContent = `${depth.toFixed(1)} meters`;
    wellRadius.textContent = `${radius.toFixed(1)} meters`;
    totalCapacity.textContent = `${formatNumber(calculateTotalCapacity(radius, depth))} liters`;
    
    // Update sensors
    if (wellData.sensors) {
        updateSensors(wellData.sensors);
    }
    
    // Update status badge
    updateStatusBadge(percentage);
    
    // Generate and update alerts
    const alerts = generateAlerts(wellData);
    updateAlerts(alerts);
}

// Listen for Firebase updates
function startListening() {
    database.ref('smart_well/village_well').on('value', (snapshot) => {
        const wellData = snapshot.val();
        console.log('Well data received:', wellData);
        updateDashboard(wellData);
    }, (error) => {
        console.error('Firebase error:', error);
        alertList.innerHTML = `
            <div class="alert danger">
                ❌ Connection Error: Cannot connect to Firebase
            </div>
        `;
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Smart Well Dashboard starting...');
    startListening();
    
    // Auto-refresh every 30 seconds
    setInterval(() => {
        console.log('Auto-refreshing...');
    }, 30000);
});
