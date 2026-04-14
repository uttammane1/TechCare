// Coalition Technologies Patient Data API Configuration
const API_BASE_URL = 'https://api.careplus.com/v1';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';

// All patients data for sidebar with real photos
let allPatients = [
    { 
        id: 1, 
        name: 'Emily Williams', 
        gender: 'Female', 
        age: 18, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop' 
    },
    { 
        id: 2, 
        name: 'Ryan Johnson', 
        gender: 'Male', 
        age: 45, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop' 
    },
    { 
        id: 3, 
        name: 'Brandon Mitchell', 
        gender: 'Male', 
        age: 36, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop' 
    },
    { 
        id: 4, 
        name: 'Jessica Taylor', 
        gender: 'Female', 
        age: 28, 
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
        active: true 
    },
    { 
        id: 5, 
        name: 'Samantha Johnson', 
        gender: 'Female', 
        age: 56, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop' 
    },
    { 
        id: 6, 
        name: 'Ashley Martinez', 
        gender: 'Female', 
        age: 54, 
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop' 
    },
    { 
        id: 7, 
        name: 'Olivia Brown', 
        gender: 'Female', 
        age: 32, 
        avatar: 'https://images.unsplash.com/photo-1517746915202-e2a37ad0666f?w=50&h=50&fit=crop' 
    },
    { 
        id: 8, 
        name: 'Tyler Davis', 
        gender: 'Male', 
        age: 19, 
        avatar: 'https://images.unsplash.com/photo-1516794632066-923d5d37f220?w=50&h=50&fit=crop' 
    },
    { 
        id: 9, 
        name: 'Kevin Anderson', 
        gender: 'Male', 
        age: 30, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop' 
    },
    { 
        id: 10, 
        name: 'Dylan Thompson', 
        gender: 'Male', 
        age: 35, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop' 
    },
    { 
        id: 11, 
        name: 'Nathan Evans', 
        gender: 'Male', 
        age: 58, 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop' 
    },
    { 
        id: 12, 
        name: 'Mike Nolan', 
        gender: 'Male', 
        age: 42, 
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop' 
    }
];

// Fetch patient data from API
async function fetchPatientData() {
    try {
        console.log('Fetching patient data from API...');
        
        const response = await fetch(`${API_BASE_URL}/patients`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            console.log('API Response:', data);
            
            const jessicaData = data.patients.find(patient => 
                patient.first_name.toLowerCase() === 'jessica' && 
                patient.last_name.toLowerCase() === 'taylor'
            );

            if (jessicaData) {
                populatePatientData(jessicaData);
            } else {
                console.warn('Jessica Taylor not found, using mock data');
                populatePatientDataMock();
            }
        } else {
            throw new Error(`API Error: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching patient data:', error);
        populatePatientDataMock();
    }
}

// Mock data for Jessica Taylor
function populatePatientDataMock() {
    const mockData = {
        patient_id: 'P123456',
        first_name: 'Jessica',
        last_name: 'Taylor',
        date_of_birth: '1996-08-23',
        gender: 'Female',
        contact_info: '(415) 555-1234',
        emergency_contact: '(415) 555-5678',
        insurance_provider: 'Sunrise Health Assurance',
        vital_signs: {
            systolic_blood_pressure: 160,
            diastolic_blood_pressure: 78,
            heart_rate: 78,
            respiratory_rate: 20,
            body_temperature: 98.6,
            body_temperature_unit: 'F'
        },
        blood_pressure_history: [
            { date: 'Oct. 2023', systolic: 120, diastolic: 100 },
            { date: 'Nov. 2023', systolic: 160, diastolic: 60 },
            { date: 'Dec. 2023', systolic: 120, diastolic: 110 },
            { date: 'Jan. 2024', systolic: 140, diastolic: 70 },
            { date: 'Feb. 2024', systolic: 140, diastolic: 100 },
            { date: 'Mar. 2024', systolic: 160, diastolic: 80 }
        ]
    };

    populatePatientData(mockData);
}

// Populate UI with patient data
function populatePatientData(patientData) {
    try {
        // Profile Information
        const fullName = `${patientData.first_name} ${patientData.last_name}`;
        document.getElementById('patientName').textContent = fullName;

        // Format date of birth
        let dob = patientData.date_of_birth;
        if (dob) {
            const dateObj = new Date(dob);
            dob = dateObj.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }
        document.getElementById('dateOfBirth').textContent = dob || 'N/A';
        document.getElementById('gender').textContent = patientData.gender || 'N/A';
        document.getElementById('contactInfo').textContent = patientData.contact_info || 'N/A';
        document.getElementById('emergencyContact').textContent = patientData.emergency_contact || 'N/A';
        document.getElementById('insuranceProvider').textContent = patientData.insurance_provider || 'N/A';

        // Vitals
        if (patientData.vital_signs) {
            const vitals = patientData.vital_signs;
            document.getElementById('systolicValue').textContent = vitals.systolic_blood_pressure || '160';
            document.getElementById('diastolicValue').textContent = vitals.diastolic_blood_pressure || '78';
            
            const tempValue = vitals.body_temperature || 98.6;
            const tempUnit = vitals.body_temperature_unit || 'F';
            document.getElementById('temperature').textContent = `${tempValue}°${tempUnit}`;
            
            document.getElementById('respiratoryRate').textContent = vitals.respiratory_rate ? `${vitals.respiratory_rate} bpm` : '20 bpm';
            document.getElementById('heartRate').textContent = vitals.heart_rate ? `${vitals.heart_rate} bpm` : '78 bpm';
        }

        // Initialize chart with a small delay to ensure DOM is ready
        if (patientData.blood_pressure_history && patientData.blood_pressure_history.length > 0) {
            setTimeout(() => {
                initBloodPressureChart(patientData.blood_pressure_history);
            }, 100);
        }

        console.log('Patient data populated successfully');
    } catch (error) {
        console.error('Error populating patient data:', error);
    }
}

// Initialize Blood Pressure Chart
function initBloodPressureChart(data) {
    const canvasElement = document.getElementById('bloodPressureChart');
    
    if (!canvasElement) {
        console.error('Canvas element not found');
        return;
    }

    console.log('Initializing chart with data:', data);

    // Destroy existing chart if it exists
    if (window.bloodPressureChart && typeof window.bloodPressureChart.destroy === 'function') {
        window.bloodPressureChart.destroy();
    }

    const ctx = canvasElement.getContext('2d');
    
    if (!ctx) {
        console.error('2D context not available');
        return;
    }

    const labels = data.map(item => item.date || item.month);
    const systolicData = data.map(item => item.systolic);
    const diastolicData = data.map(item => item.diastolic);

    console.log('Chart labels:', labels);
    console.log('Systolic data:', systolicData);
    console.log('Diastolic data:', diastolicData);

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
                        fill: true,
                        segment: {
                            borderDash: undefined
                        }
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
                        fill: true,
                        segment: {
                            borderDash: undefined
                        }
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        align: 'end',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            padding: 15,
                            font: {
                                size: 12,
                                weight: '500'
                            },
                            color: '#1a1a1a'
                        }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        titleFont: {
                            size: 12
                        },
                        bodyFont: {
                            size: 11
                        },
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        position: 'left',
                        min: 60,
                        max: 180,
                        ticks: {
                            stepSize: 20,
                            color: '#6b7280',
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false,
                            drawTicks: true
                        }
                    },
                    x: {
                        ticks: {
                            color: '#6b7280',
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            display: false,
                            drawBorder: false
                        }
                    }
                }
            }
        });

        console.log('Chart initialized successfully');
    } catch (error) {
        console.error('Error initializing chart:', error);
    }
}

// Populate patients list
function populatePatientsList() {
    const patientsList = document.getElementById('patientsList');
    
    if (!patientsList) {
        console.error('Patients list container not found');
        return;
    }

    patientsList.innerHTML = '';

    allPatients.forEach(patient => {
        const li = document.createElement('li');
        li.className = `patient-item${patient.active ? ' active' : ''}`;
        
        const fallbackAvatar = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='45' height='45'%3E%3Ccircle cx='22.5' cy='22.5' r='22.5' fill='%2300d4aa'/%3E%3Ctext x='22.5' y='30' font-size='18' font-weight='bold' text-anchor='middle' fill='white'%3E${patient.name.split(' ').map(n => n[0]).join('')}%3C/text%3E%3C/svg%3E`;
        
        li.innerHTML = `
            <img 
                src="${patient.avatar}" 
                alt="${patient.name}" 
                class="patient-avatar" 
                onerror="this.src='${fallbackAvatar}'"
            >
            <div class="patient-info">
                <p class="patient-name">${patient.name}</p>
                <p class="patient-meta">${patient.gender}, ${patient.age}</p>
            </div>
            <button class="patient-menu">...</button>
        `;

        patientsList.appendChild(li);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('===== Page Loaded, Initializing Dashboard =====');
    populatePatientsList();
    
    // Fetch data after a small delay to ensure DOM is fully ready
    setTimeout(() => {
        fetchPatientData();
    }, 200);
});

// Log for debugging
window.addEventListener('load', function() {
    console.log('===== Window Fully Loaded =====');
    console.log('Canvas element:', document.getElementById('bloodPressureChart'));
    console.log('Chart.js version:', Chart.version);
});