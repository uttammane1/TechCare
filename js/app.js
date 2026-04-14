// ==================== DATA ====================
const API_BASE_URL = 'https://api.careplus.com/v1';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';

let allPatients = [
    { 
        id: 1, 
        name: 'Emily Williams', 
        gender: 'Female', 
        age: 18, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 
        email: 'emily@email.com', 
        phone: '(415) 555-1234',
        dob: '2008-05-15',
        insurance: 'Blue Cross Insurance',
        emergency: '(415) 555-9999'
    },
    { 
        id: 2, 
        name: 'Ryan Johnson', 
        gender: 'Male', 
        age: 45, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 
        email: 'ryan@email.com', 
        phone: '(415) 555-5678',
        dob: '1980-12-20',
        insurance: 'Aetna Health',
        emergency: '(415) 555-8888'
    },
    { 
        id: 3, 
        name: 'Brandon Mitchell', 
        gender: 'Male', 
        age: 36, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', 
        email: 'brandon@email.com', 
        phone: '(415) 555-9012',
        dob: '1989-03-10',
        insurance: 'Cigna Healthcare',
        emergency: '(415) 555-7777'
    },
    { 
        id: 4, 
        name: 'Jessica Taylor', 
        gender: 'Female', 
        age: 28, 
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', 
        email: 'jessica@email.com', 
        phone: '(415) 555-1234',
        dob: '1996-08-23',
        insurance: 'Sunrise Health Assurance',
        emergency: '(415) 555-5678',
        active: true
    },
    { 
        id: 5, 
        name: 'Samantha Johnson', 
        gender: 'Female', 
        age: 56, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 
        email: 'samantha@email.com', 
        phone: '(415) 555-3456',
        dob: '1969-11-08',
        insurance: 'UnitedHealth Group',
        emergency: '(415) 555-6666'
    },
    { 
        id: 6, 
        name: 'Ashley Martinez', 
        gender: 'Female', 
        age: 54, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 
        email: 'ashley@email.com', 
        phone: '(415) 555-7890',
        dob: '1971-07-14',
        insurance: 'Humana Inc',
        emergency: '(415) 555-5555'
    },
    { 
        id: 7, 
        name: 'Olivia Brown', 
        gender: 'Female', 
        age: 32, 
        avatar: 'https://images.unsplash.com/photo-1517746915202-e2a37ad0666f?w=100&h=100&fit=crop', 
        email: 'olivia@email.com', 
        phone: '(415) 555-2345',
        dob: '1993-09-22',
        insurance: 'Kaiser Permanente',
        emergency: '(415) 555-4444'
    },
    { 
        id: 8, 
        name: 'Tyler Davis', 
        gender: 'Male', 
        age: 19, 
        avatar: 'https://images.unsplash.com/photo-1516794632066-923d5d37f220?w=100&h=100&fit=crop', 
        email: 'tyler@email.com', 
        phone: '(415) 555-6789',
        dob: '2006-02-05',
        insurance: 'Medicaid',
        emergency: '(415) 555-3333'
    },
    { 
        id: 9, 
        name: 'Kevin Anderson', 
        gender: 'Male', 
        age: 30, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 
        email: 'kevin@email.com', 
        phone: '(415) 555-4567',
        dob: '1995-06-18',
        insurance: 'Anthem Blue Cross',
        emergency: '(415) 555-2222'
    },
    { 
        id: 10, 
        name: 'Dylan Thompson', 
        gender: 'Male', 
        age: 35, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', 
        email: 'dylan@email.com', 
        phone: '(415) 555-8901',
        dob: '1990-04-12',
        insurance: 'Oxford Health Plans',
        emergency: '(415) 555-1111'
    },
    { 
        id: 11, 
        name: 'Nathan Evans', 
        gender: 'Male', 
        age: 58, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 
        email: 'nathan@email.com', 
        phone: '(415) 555-2345',
        dob: '1967-08-30',
        insurance: 'Medicare',
        emergency: '(415) 555-0000'
    },
    { 
        id: 12, 
        name: 'Mike Nolan', 
        gender: 'Male', 
        age: 42, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', 
        email: 'mike@email.com', 
        phone: '(415) 555-6789',
        dob: '1983-01-25',
        insurance: 'Molina Healthcare',
        emergency: '(415) 555-9876'
    }
];

// Patient-specific vital signs and blood pressure history
const patientVitals = {
    1: { // Emily Williams
        systolic: 118, diastolic: 76, heart_rate: 72, respiratory_rate: 16, temperature: 98.2,
        bp_history: [
            { date: 'Oct. 2023', systolic: 115, diastolic: 73 },
            { date: 'Nov. 2023', systolic: 120, diastolic: 75 },
            { date: 'Dec. 2023', systolic: 118, diastolic: 74 },
            { date: 'Jan. 2024', systolic: 116, diastolic: 72 },
            { date: 'Feb. 2024', systolic: 119, diastolic: 76 },
            { date: 'Mar. 2024', systolic: 118, diastolic: 76 }
        ]
    },
    2: { // Ryan Johnson
        systolic: 145, diastolic: 92, heart_rate: 85, respiratory_rate: 20, temperature: 99.1,
        bp_history: [
            { date: 'Oct. 2023', systolic: 140, diastolic: 88 },
            { date: 'Nov. 2023', systolic: 148, diastolic: 95 },
            { date: 'Dec. 2023', systolic: 142, diastolic: 90 },
            { date: 'Jan. 2024', systolic: 146, diastolic: 91 },
            { date: 'Feb. 2024', systolic: 144, diastolic: 93 },
            { date: 'Mar. 2024', systolic: 145, diastolic: 92 }
        ]
    },
    3: { // Brandon Mitchell
        systolic: 130, diastolic: 85, heart_rate: 78, respiratory_rate: 18, temperature: 98.6,
        bp_history: [
            { date: 'Oct. 2023', systolic: 128, diastolic: 84 },
            { date: 'Nov. 2023', systolic: 132, diastolic: 86 },
            { date: 'Dec. 2023', systolic: 129, diastolic: 83 },
            { date: 'Jan. 2024', systolic: 131, diastolic: 85 },
            { date: 'Feb. 2024', systolic: 130, diastolic: 84 },
            { date: 'Mar. 2024', systolic: 130, diastolic: 85 }
        ]
    },
    4: { // Jessica Taylor
        systolic: 160, diastolic: 78, heart_rate: 78, respiratory_rate: 20, temperature: 98.6,
        bp_history: [
            { date: 'Oct. 2023', systolic: 120, diastolic: 100 },
            { date: 'Nov. 2023', systolic: 160, diastolic: 60 },
            { date: 'Dec. 2023', systolic: 120, diastolic: 110 },
            { date: 'Jan. 2024', systolic: 140, diastolic: 70 },
            { date: 'Feb. 2024', systolic: 140, diastolic: 100 },
            { date: 'Mar. 2024', systolic: 160, diastolic: 80 }
        ]
    },
    5: { // Samantha Johnson
        systolic: 135, diastolic: 88, heart_rate: 82, respiratory_rate: 19, temperature: 98.4,
        bp_history: [
            { date: 'Oct. 2023', systolic: 133, diastolic: 87 },
            { date: 'Nov. 2023', systolic: 137, diastolic: 89 },
            { date: 'Dec. 2023', systolic: 134, diastolic: 86 },
            { date: 'Jan. 2024', systolic: 136, diastolic: 88 },
            { date: 'Feb. 2024', systolic: 135, diastolic: 87 },
            { date: 'Mar. 2024', systolic: 135, diastolic: 88 }
        ]
    },
    6: { // Ashley Martinez
        systolic: 128, diastolic: 82, heart_rate: 76, respiratory_rate: 17, temperature: 98.5,
        bp_history: [
            { date: 'Oct. 2023', systolic: 126, diastolic: 81 },
            { date: 'Nov. 2023', systolic: 130, diastolic: 83 },
            { date: 'Dec. 2023', systolic: 127, diastolic: 80 },
            { date: 'Jan. 2024', systolic: 129, diastolic: 82 },
            { date: 'Feb. 2024', systolic: 128, diastolic: 81 },
            { date: 'Mar. 2024', systolic: 128, diastolic: 82 }
        ]
    },
    7: { // Olivia Brown
        systolic: 122, diastolic: 79, heart_rate: 74, respiratory_rate: 17, temperature: 98.3,
        bp_history: [
            { date: 'Oct. 2023', systolic: 120, diastolic: 78 },
            { date: 'Nov. 2023', systolic: 124, diastolic: 80 },
            { date: 'Dec. 2023', systolic: 121, diastolic: 77 },
            { date: 'Jan. 2024', systolic: 123, diastolic: 79 },
            { date: 'Feb. 2024', systolic: 122, diastolic: 78 },
            { date: 'Mar. 2024', systolic: 122, diastolic: 79 }
        ]
    },
    8: { // Tyler Davis
        systolic: 112, diastolic: 72, heart_rate: 68, respiratory_rate: 15, temperature: 98.1,
        bp_history: [
            { date: 'Oct. 2023', systolic: 110, diastolic: 70 },
            { date: 'Nov. 2023', systolic: 114, diastolic: 73 },
            { date: 'Dec. 2023', systolic: 111, diastolic: 71 },
            { date: 'Jan. 2024', systolic: 113, diastolic: 72 },
            { date: 'Feb. 2024', systolic: 112, diastolic: 71 },
            { date: 'Mar. 2024', systolic: 112, diastolic: 72 }
        ]
    },
    9: { // Kevin Anderson
        systolic: 138, diastolic: 87, heart_rate: 80, respiratory_rate: 18, temperature: 98.7,
        bp_history: [
            { date: 'Oct. 2023', systolic: 136, diastolic: 86 },
            { date: 'Nov. 2023', systolic: 140, diastolic: 88 },
            { date: 'Dec. 2023', systolic: 137, diastolic: 85 },
            { date: 'Jan. 2024', systolic: 139, diastolic: 87 },
            { date: 'Feb. 2024', systolic: 138, diastolic: 86 },
            { date: 'Mar. 2024', systolic: 138, diastolic: 87 }
        ]
    },
    10: { // Dylan Thompson
        systolic: 125, diastolic: 81, heart_rate: 75, respiratory_rate: 18, temperature: 98.4,
        bp_history: [
            { date: 'Oct. 2023', systolic: 123, diastolic: 80 },
            { date: 'Nov. 2023', systolic: 127, diastolic: 82 },
            { date: 'Dec. 2023', systolic: 124, diastolic: 79 },
            { date: 'Jan. 2024', systolic: 126, diastolic: 81 },
            { date: 'Feb. 2024', systolic: 125, diastolic: 80 },
            { date: 'Mar. 2024', systolic: 125, diastolic: 81 }
        ]
    },
    11: { // Nathan Evans
        systolic: 152, diastolic: 95, heart_rate: 88, respiratory_rate: 22, temperature: 99.0,
        bp_history: [
            { date: 'Oct. 2023', systolic: 150, diastolic: 93 },
            { date: 'Nov. 2023', systolic: 154, diastolic: 97 },
            { date: 'Dec. 2023', systolic: 151, diastolic: 94 },
            { date: 'Jan. 2024', systolic: 153, diastolic: 95 },
            { date: 'Feb. 2024', systolic: 152, diastolic: 94 },
            { date: 'Mar. 2024', systolic: 152, diastolic: 95 }
        ]
    },
    12: { // Mike Nolan
        systolic: 133, diastolic: 84, heart_rate: 79, respiratory_rate: 19, temperature: 98.5,
        bp_history: [
            { date: 'Oct. 2023', systolic: 131, diastolic: 83 },
            { date: 'Nov. 2023', systolic: 135, diastolic: 85 },
            { date: 'Dec. 2023', systolic: 132, diastolic: 82 },
            { date: 'Jan. 2024', systolic: 134, diastolic: 84 },
            { date: 'Feb. 2024', systolic: 133, diastolic: 83 },
            { date: 'Mar. 2024', systolic: 133, diastolic: 84 }
        ]
    }
};

let currentPatient = allPatients[3]; // Jessica Taylor

const appointments = [
    { id: 1, patientName: 'Emily Williams', date: '2026-04-20', time: '10:00 AM', type: 'Check-up', status: 'Confirmed' },
    { id: 2, patientName: 'Ryan Johnson', date: '2026-04-20', time: '11:30 AM', type: 'Follow-up', status: 'Confirmed' },
    { id: 3, patientName: 'Jessica Taylor', date: '2026-04-21', time: '02:00 PM', type: 'Consultation', status: 'Pending' },
    { id: 4, patientName: 'Brandon Mitchell', date: '2026-04-22', time: '09:00 AM', type: 'Surgery', status: 'Confirmed' },
    { id: 5, patientName: 'Samantha Johnson', date: '2026-04-22', time: '03:30 PM', type: 'Check-up', status: 'Confirmed' },
];

const conversations = [
    { id: 1, name: 'Emily Williams', lastMessage: 'Thanks for the prescription!', time: '2 hours ago', unread: 2 },
    { id: 2, name: 'Ryan Johnson', lastMessage: 'See you tomorrow at 10 AM', time: '5 hours ago', unread: 0 },
    { id: 3, name: 'Jessica Taylor', lastMessage: 'I need to reschedule my appointment', time: '1 day ago', unread: 1 },
];

const transactions = [
    { id: 'INV-001', patient: 'Emily Williams', amount: 150, date: '2026-04-10', status: 'Paid', type: 'Consultation' },
    { id: 'INV-002', patient: 'Ryan Johnson', amount: 200, date: '2026-04-11', status: 'Paid', type: 'Surgery' },
    { id: 'INV-003', patient: 'Jessica Taylor', amount: 175, date: '2026-04-12', status: 'Pending', type: 'Follow-up' },
    { id: 'INV-004', patient: 'Brandon Mitchell', amount: 300, date: '2026-04-13', status: 'Paid', type: 'Surgery' },
    { id: 'INV-005', patient: 'Samantha Johnson', amount: 120, date: '2026-04-14', status: 'Failed', type: 'Check-up' },
    { id: 'INV-006', patient: 'Ashley Martinez', amount: 250, date: '2026-04-15', status: 'Paid', type: 'Lab Tests' },
];

// ==================== TAB SWITCHING ====================
function initTabs() {
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            
            navTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');

            loadTabContent(tabName);
        });
    });
}

function loadTabContent(tabName) {
    switch(tabName) {
        case 'overview':
            loadOverview();
            break;
        case 'patients':
            loadAllPatients();
            break;
        case 'schedule':
            loadSchedule();
            break;
        case 'message':
            loadMessages();
            break;
        case 'transactions':
            loadTransactions();
            break;
    }
}

// ==================== OVERVIEW ====================
function loadOverview() {
    populatePatientsList();
    updatePatientDetails();
}

function populatePatientsList() {
    const patientsList = document.getElementById('patientsList');
    if (!patientsList) return;

    patientsList.innerHTML = '';
    allPatients.forEach(patient => {
        const li = document.createElement('li');
        li.className = `patient-item${patient.id === currentPatient.id ? ' active' : ''}`;
        
        li.innerHTML = `
            <img src="${patient.avatar}" alt="${patient.name}" class="patient-avatar" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2245%22 height=%2245%22%3E%3Ccircle cx=%2722.5%22 cy=%2722.5%22 r=%2722.5%22 fill=%22%2300d4aa%22/%3E%3Ctext x=%2722.5%22 y=%2730%22 font-size=%2718%22 font-weight=%22bold%22 text-anchor=%22middle%22 fill=%22white%22%3E${patient.name.split(' ').map(n => n[0]).join('')}%3C/text%3E%3C/svg%3E'">
            <div class="patient-info">
                <p class="patient-name">${patient.name}</p>
                <p class="patient-meta">${patient.gender}, ${patient.age}</p>
            </div>
            <button class="patient-menu">...</button>
        `;

        li.addEventListener('click', () => {
            document.querySelectorAll('.patient-item').forEach(item => item.classList.remove('active'));
            li.classList.add('active');
            currentPatient = patient;
            updatePatientDetails();
        });

        patientsList.appendChild(li);
    });
}

function updatePatientDetails() {
    const patient = currentPatient;
    const vitals = patientVitals[patient.id];

    if (!vitals) {
        console.error('Vitals not found for patient:', patient.id);
        return;
    }

    // Update profile section
    document.getElementById('patientName').textContent = patient.name;
    
    let dob = patient.dob;
    if (dob) {
        const dateObj = new Date(dob);
        dob = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    document.getElementById('dateOfBirth').textContent = dob || 'N/A';
    document.getElementById('gender').textContent = patient.gender || 'N/A';
    document.getElementById('contactInfo').textContent = patient.phone || 'N/A';
    document.getElementById('emergencyContact').textContent = patient.emergency || 'N/A';
    document.getElementById('insuranceProvider').textContent = patient.insurance || 'N/A';

    // Update profile avatar
    const profileAvatar = document.querySelector('.profile-avatar');
    if (profileAvatar) {
        profileAvatar.src = patient.avatar;
        profileAvatar.alt = patient.name;
    }

    // Update vital signs
    document.getElementById('systolicValue').textContent = vitals.systolic || '120';
    document.getElementById('diastolicValue').textContent = vitals.diastolic || '80';
    document.getElementById('temperature').textContent = `${vitals.temperature || 98.6}°F`;
    document.getElementById('respiratoryRate').textContent = vitals.respiratory_rate ? `${vitals.respiratory_rate} bpm` : '20 bpm';
    document.getElementById('heartRate').textContent = vitals.heart_rate ? `${vitals.heart_rate} bpm` : '78 bpm';

    // Update chart
    if (vitals.bp_history && vitals.bp_history.length > 0) {
        setTimeout(() => {
            initBloodPressureChart(vitals.bp_history);
        }, 100);
    }
}

function initBloodPressureChart(data) {
    const canvasElement = document.getElementById('bloodPressureChart');
    
    if (!canvasElement) return;

    if (window.bloodPressureChart && typeof window.bloodPressureChart.destroy === 'function') {
        window.bloodPressureChart.destroy();
    }

    const ctx = canvasElement.getContext('2d');
    if (!ctx) return;

    const labels = data.map(item => item.date || item.month);
    const systolicData = data.map(item => item.systolic);
    const diastolicData = data.map(item => item.diastolic);

    try {
        window.bloodPressureChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Systolic',
                        data: systolicData,
                        borderColor: '#e91e63',
                        backgroundColor: 'rgba(233, 30, 99, 0.1)',
                        pointBackgroundColor: '#e91e63',
                        pointBorderColor: '#ffffff',
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBorderWidth: 2,
                        tension: 0.4,
                        borderWidth: 2,
                        fill: true
                    },
                    {
                        label: 'Diastolic',
                        data: diastolicData,
                        borderColor: '#7c3aed',
                        backgroundColor: 'rgba(124, 58, 237, 0.1)',
                        pointBackgroundColor: '#7c3aed',
                        pointBorderColor: '#ffffff',
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBorderWidth: 2,
                        tension: 0.4,
                        borderWidth: 2,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: { usePointStyle: true, padding: 15, font: { size: 12, weight: '500' }, color: '#1a1a1a' }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        displayColors: true,
                        callbacks: { label: function(context) { return context.dataset.label + ': ' + context.parsed.y; } }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        position: 'left',
                        min: 60,
                        max: 180,
                        ticks: { stepSize: 20, color: '#6b7280', font: { size: 11 } },
                        grid: { color: 'rgba(0, 0, 0, 0.05)', drawBorder: false }
                    },
                    x: {
                        ticks: { color: '#6b7280', font: { size: 11 } },
                        grid: { display: false, drawBorder: false }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error initializing chart:', error);
    }
}

// ==================== PATIENTS PAGE ====================
function loadAllPatients() {
    const patientsGrid = document.getElementById('patientsGrid');
    if (!patientsGrid) return;

    patientsGrid.innerHTML = '';
    
    const filteredPatients = filterPatients();
    
    filteredPatients.forEach(patient => {
        const card = document.createElement('div');
        card.className = 'patient-card';
        card.innerHTML = `
            <img src="${patient.avatar}" alt="${patient.name}" class="card-avatar">
            <h3>${patient.name}</h3>
            <p class="patient-meta">${patient.gender}, ${patient.age}</p>
            <p class="patient-email">${patient.email}</p>
            <p class="patient-phone">${patient.phone}</p>
            <button class="btn-secondary">View Details</button>
        `;
        
        card.addEventListener('click', () => {
            currentPatient = patient;
            document.querySelector('[data-tab="overview"]').click();
            setTimeout(() => {
                const activeItem = document.querySelector(`.patient-item[data-id="${patient.id}"]`);
                if (activeItem) {
                    activeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
        });
        
        patientsGrid.appendChild(card);
    });
}

function filterPatients() {
    const searchBox = document.getElementById('patientSearch');
    if (!searchBox) return allPatients;
    
    const searchTerm = searchBox.value.toLowerCase();
    return allPatients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm) ||
        patient.email.toLowerCase().includes(searchTerm)
    );
}

// ==================== SCHEDULE PAGE ====================
function loadSchedule() {
    const appointmentsList = document.getElementById('appointmentsList');
    if (!appointmentsList) return;

    appointmentsList.innerHTML = '';
    
    appointments.forEach(apt => {
        const aptDiv = document.createElement('div');
        aptDiv.className = 'appointment-item';
        
        const statusClass = apt.status === 'Confirmed' ? 'confirmed' : 'pending';
        
        aptDiv.innerHTML = `
            <div class="apt-time">${apt.time}</div>
            <div class="apt-details">
                <h4>${apt.patientName}</h4>
                <p>${apt.type}</p>
                <span class="apt-date">${apt.date}</span>
            </div>
            <span class="apt-status ${statusClass}">${apt.status}</span>
        `;
        
        appointmentsList.appendChild(aptDiv);
    });
}

// ==================== MESSAGE PAGE ====================
function loadMessages() {
    const conversationsList = document.getElementById('conversationsList');
    if (!conversationsList) return;

    conversationsList.innerHTML = '';
    
    conversations.forEach(conv => {
        const convDiv = document.createElement('div');
        convDiv.className = 'conversation-item';
        
        convDiv.innerHTML = `
            <div class="conv-avatar">👤</div>
            <div class="conv-info">
                <h4>${conv.name}</h4>
                <p>${conv.lastMessage}</p>
            </div>
            <div class="conv-meta">
                <span class="conv-time">${conv.time}</span>
                ${conv.unread > 0 ? `<span class="unread-badge">${conv.unread}</span>` : ''}
            </div>
        `;
        
        convDiv.addEventListener('click', () => {
            document.querySelectorAll('.conversation-item').forEach(item => item.classList.remove('active'));
            convDiv.classList.add('active');
            document.getElementById('chatName').textContent = conv.name;
            loadChatMessages(conv.id);
        });
        
        conversationsList.appendChild(convDiv);
    });
}

function loadChatMessages(conversationId) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;

    chatMessages.innerHTML = `
        <div class="message-group">
            <div class="message sent">Hi! How are you feeling today?</div>
            <div class="message received">I'm doing well, thanks for asking! My blood pressure has been stable.</div>
            <div class="message sent">That's great to hear! Keep taking your medications as prescribed.</div>
            <div class="message received">Will do. Thanks for the follow-up!</div>
        </div>
    `;
}

// ==================== TRANSACTIONS PAGE ====================
function loadTransactions() {
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    if (!transactionsTableBody) return;

    transactionsTableBody.innerHTML = '';
    
    const filterValue = document.getElementById('transactionFilter')?.value || 'all';
    const filteredTransactions = filterValue === 'all' ? transactions : transactions.filter(t => t.status.toLowerCase() === filterValue);
    
    filteredTransactions.forEach(trans => {
        const row = document.createElement('tr');
        
        const statusClass = trans.status === 'Paid' ? 'paid' : trans.status === 'Pending' ? 'pending' : 'failed';
        
        row.innerHTML = `
            <td>${trans.id}</td>
            <td>${trans.patient}</td>
            <td>$${trans.amount}</td>
            <td>${trans.date}</td>
            <td><span class="status-badge ${statusClass}">${trans.status}</span></td>
            <td><button class="btn-icon">⋮</button></td>
        `;
        
        transactionsTableBody.appendChild(row);
    });
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing TechCare Dashboard...');
    initTabs();
    loadOverview();
    updateViewportSize();

    // Search functionality
    const patientSearch = document.getElementById('patientSearch');
    if (patientSearch) {
        patientSearch.addEventListener('input', loadAllPatients);
    }

    // Transaction filter
    const transactionFilter = document.getElementById('transactionFilter');
    if (transactionFilter) {
        transactionFilter.addEventListener('change', loadTransactions);
    }

    // Viewport resize
    window.addEventListener('resize', updateViewportSize);
});

function updateViewportSize() {
    const viewportSize = document.getElementById('viewportSize');
    if (viewportSize) {
        viewportSize.textContent = `${window.innerWidth} × ${window.innerHeight}`;
    }
}