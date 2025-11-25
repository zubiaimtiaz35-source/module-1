// Complete HR Management Module with 10 Components

// Pakistani Employees Data
let employees = [
    {
        id: 1,
        name: "Ahmed Raza",
        email: "ahmed.raza@company.com",
        phone: "0300-1234567",
        position: "Software Engineer",
        department: "IT",
        salary: 80000,
        address: "Gulshan-e-Iqbal, Karachi",
        joinDate: "2022-03-15",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 2,
        name: "Fatima Khan",
        email: "fatima.khan@company.com",
        phone: "0300-2345678",
        position: "HR Manager",
        department: "HR",
        salary: 60000,
        address: "Defence Phase 5, Karachi",
        joinDate: "2021-08-22",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 3,
        name: "Usman Ali",
        email: "usman.ali@company.com",
        phone: "0300-3456789",
        position: "Accountant",
        department: "Finance",
        salary: 55000,
        address: "North Nazimabad, Karachi",
        joinDate: "2023-01-10",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 4,
        name: "Ayesha Siddiqui",
        email: "ayesha.siddiqui@company.com",
        phone: "0300-4567890",
        position: "Marketing Manager",
        department: "Marketing",
        salary: 65000,
        address: "Clifton, Karachi",
        joinDate: "2022-11-05",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 5,
        name: "Bilal Ahmed",
        email: "bilal.ahmed@company.com",
        phone: "0300-5678901",
        position: "Web Developer",
        department: "IT",
        salary: 70000,
        address: "Bahadurabad, Karachi",
        joinDate: "2023-02-20",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
];

let leaveRequests = [
    {
        id: 1,
        employeeId: 1,
        employeeName: "Ahmed Raza",
        type: "Sick Leave",
        fromDate: "2024-03-20",
        toDate: "2024-03-22",
        reason: "Fever and cold, doctor recommended rest",
        status: "approved",
        appliedDate: "2024-03-18"
    },
    {
        id: 2,
        employeeId: 3,
        employeeName: "Usman Ali",
        type: "Annual Leave",
        fromDate: "2024-04-01",
        toDate: "2024-04-05",
        reason: "Family vacation planned for spring break",
        status: "pending",
        appliedDate: "2024-03-15"
    },
    {
        id: 3,
        employeeId: 4,
        employeeName: "Ayesha Siddiqui",
        type: "Emergency Leave",
        fromDate: "2024-03-25",
        toDate: "2024-03-26",
        reason: "Urgent family matter needs attention",
        status: "pending",
        appliedDate: "2024-03-24"
    }
];

let departments = [
    {
        id: 1,
        name: "Information Technology",
        manager: "Ahmed Raza",
        employeeCount: 8,
        budget: 1200000,
        description: "Software development and technical infrastructure"
    },
    {
        id: 2,
        name: "Human Resources",
        manager: "Fatima Khan",
        employeeCount: 5,
        budget: 800000,
        description: "Employee management and organizational development"
    },
    {
        id: 3,
        name: "Finance",
        manager: "Usman Ali",
        employeeCount: 4,
        budget: 900000,
        description: "Financial management and accounting operations"
    },
    {
        id: 4,
        name: "Marketing",
        manager: "Ayesha Siddiqui",
        employeeCount: 6,
        budget: 750000,
        description: "Marketing strategy and brand management"
    }
];

let jobPositions = [
    {
        id: 1,
        title: "Senior Software Engineer",
        department: "IT",
        vacancies: 2,
        minSalary: 90000,
        maxSalary: 120000,
        status: "active"
    },
    {
        id: 2,
        title: "HR Specialist",
        department: "HR",
        vacancies: 1,
        minSalary: 50000,
        maxSalary: 65000,
        status: "active"
    },
    {
        id: 3,
        title: "Financial Analyst",
        department: "Finance",
        vacancies: 1,
        minSalary: 60000,
        maxSalary: 75000,
        status: "active"
    }
];

let candidates = [
    { 
        id: 1, 
        name: "Zainab Malik", 
        email: "zainab.malik@email.com",
        phone: "0300-6789012",
        position: "Software Engineer", 
        experience: "2 years",
        stage: "applied",
        appliedDate: "2024-03-18"
    },
    { 
        id: 2, 
        name: "Omar Farooq", 
        email: "omar.farooq@email.com",
        phone: "0300-7890123",
        position: "HR Specialist", 
        experience: "3 years",
        stage: "screening",
        appliedDate: "2024-03-15"
    },
    { 
        id: 3, 
        name: "Sara Javed", 
        email: "sara.javed@email.com",
        phone: "0300-8901234",
        position: "Financial Analyst", 
        experience: "4 years",
        stage: "interview",
        appliedDate: "2024-03-10"
    }
];

let attendanceData = {};
let currentEditingEmployee = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    loadDashboard();
    loadEmployeeList();
    loadAttendanceDashboard();
    loadLeaveRequests();
    loadLeaveApproval();
    loadPayrollDashboard();
    loadSalarySlips();
    loadDepartments();
    loadJobPositions();
    loadRecruitmentPipeline();
});

function initializeApp() {
    // Set current date
    const now = new Date();
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Set today's date as default for attendance
    document.getElementById('attendanceDate').value = now.toISOString().split('T')[0];
    
    // Set current month as default for salary slips
    document.getElementById('slipMonth').value = now.toISOString().substring(0, 7);
    
    // Initialize attendance data
    initializeAttendanceData();
}

function initializeAttendanceData() {
    const today = new Date().toISOString().split('T')[0];
    if (!attendanceData[today]) {
        attendanceData[today] = {};
        employees.forEach(emp => {
            // Set default status as 'present'
            attendanceData[today][emp.id] = {
                status: 'present',
                time: '09:00 AM'
            };
        });
    }
}

// Navigation
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
}

function switchSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked nav item
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// 1. Dashboard
function loadDashboard() {
    document.getElementById('totalEmployees').textContent = employees.length;
    document.getElementById('presentToday').textContent = calculatePresentToday();
    document.getElementById('pendingLeave').textContent = leaveRequests.filter(req => req.status === 'pending').length;
    document.getElementById('payrollDue').textContent = '₹' + calculateTotalPayroll().toLocaleString();

    loadRecentEmployees();
    loadPendingApprovals();
}

function calculatePresentToday() {
    const today = new Date().toISOString().split('T')[0];
    if (attendanceData[today]) {
        return Object.values(attendanceData[today]).filter(record => 
            record.status === 'present' || record.status === 'late'
        ).length;
    }
    return employees.length;
}

function calculateTotalPayroll() {
    return employees.reduce((total, emp) => total + emp.salary, 0);
}

function loadRecentEmployees() {
    const container = document.getElementById('recentEmployees');
    const recentEmployees = [...employees]
        .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
        .slice(0, 5);
    
    container.innerHTML = recentEmployees.map(emp => `
        <div class="recent-item" onclick="viewEmployeeProfile(${emp.id})">
            <img src="${emp.avatar}" alt="${emp.name}">
            <div class="item-info">
                <h5>${emp.name}</h5>
                <p>${emp.position} • ${emp.department}</p>
            </div>
        </div>
    `).join('');
}

function loadPendingApprovals() {
    const container = document.getElementById('pendingApprovals');
    const pendingLeaves = leaveRequests.filter(leave => leave.status === 'pending').slice(0, 5);
    
    container.innerHTML = pendingLeaves.map(leave => `
        <div class="approval-item" onclick="switchSection('leave-approval')">
            <img src="${getEmployeeAvatar(leave.employeeId)}" alt="${leave.employeeName}">
            <div class="item-info">
                <h5>${leave.employeeName}</h5>
                <p>${leave.type} • ${formatDate(leave.fromDate)}</p>
            </div>
        </div>
    `).join('');
}

// 2. Employee List
function loadEmployeeList() {
    const tbody = document.getElementById('employeesTable');
    tbody.innerHTML = employees.map(emp => `
        <tr>
            <td>EMP-${emp.id.toString().padStart(3, '0')}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${emp.avatar}" alt="${emp.name}" class="employee-avatar">
                    <div>
                        <div style="font-weight: 600;">${emp.name}</div>
                        <div style="font-size: 0.8rem; color: #666;">${emp.email}</div>
                    </div>
                </div>
            </td>
            <td>${emp.position}</td>
            <td>${emp.department}</td>
            <td>${emp.phone}</td>
            <td><span class="status-badge status-active">Active</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-primary" onclick="viewEmployeeProfile(${emp.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editEmployee(${emp.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// 3. Employee Profile
function viewEmployeeProfile(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee) {
        const container = document.getElementById('employeeProfileContainer');
        container.innerHTML = `
            <div class="profile-header">
                <img src="${employee.avatar}" alt="${employee.name}" class="profile-avatar">
                <div class="profile-info">
                    <h4>${employee.name}</h4>
                    <p>${employee.position} • ${employee.department}</p>
                    <p>Employee ID: EMP-${employee.id.toString().padStart(3, '0')}</p>
                </div>
            </div>
            <div class="profile-details">
                <div class="detail-section">
                    <h5>Personal Information</h5>
                    <div class="detail-row">
                        <span class="detail-label">Email</span>
                        <span class="detail-value">${employee.email}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Phone</span>
                        <span class="detail-value">${employee.phone}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Address</span>
                        <span class="detail-value">${employee.address}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Join Date</span>
                        <span class="detail-value">${formatDate(employee.joinDate)}</span>
                    </div>
                </div>
                <div class="detail-section">
                    <h5>Employment Details</h5>
                    <div class="detail-row">
                        <span class="detail-label">Department</span>
                        <span class="detail-value">${employee.department}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Position</span>
                        <span class="detail-value">${employee.position}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Salary</span>
                        <span class="detail-value">₹${employee.salary.toLocaleString()}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Status</span>
                        <span class="detail-value"><span class="status-badge status-active">Active</span></span>
                    </div>
                </div>
            </div>
        `;
        switchSection('employee-profile');
    }
}

// 4. Attendance Dashboard
function loadAttendanceDashboard() {
    const date = document.getElementById('attendanceDate').value;
    if (!date) return;

    initializeAttendanceDataForDate(date);
    
    const tbody = document.getElementById('attendanceTable');
    tbody.innerHTML = employees.map(emp => {
        const record = attendanceData[date][emp.id];
        
        return `
            <tr>
                <td>EMP-${emp.id.toString().padStart(3, '0')}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <img src="${emp.avatar}" alt="${emp.name}" class="employee-avatar">
                        ${emp.name}
                    </div>
                </td>
                <td>${emp.department}</td>
                <td>
                    <span class="status-badge status-${record.status}">
                        ${record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                </td>
                <td>
                    <select class="mark-dropdown" onchange="updateAttendance(${emp.id}, this.value, '${date}')">
                        <option value="present" ${record.status === 'present' ? 'selected' : ''}>Present</option>
                        <option value="late" ${record.status === 'late' ? 'selected' : ''}>Late</option>
                        <option value="absent" ${record.status === 'absent' ? 'selected' : ''}>Absent</option>
                        <option value="leave" ${record.status === 'leave' ? 'selected' : ''}>On Leave</option>
                    </select>
                </td>
                <td>${record.time}</td>
            </tr>
        `;
    }).join('');

    updateAttendanceSummary();
}

function initializeAttendanceDataForDate(date) {
    if (!attendanceData[date]) {
        attendanceData[date] = {};
        employees.forEach(emp => {
            // Copy from previous day or set default
            const prevDate = getPreviousDate(date);
            if (attendanceData[prevDate] && attendanceData[prevDate][emp.id]) {
                attendanceData[date][emp.id] = attendanceData[prevDate][emp.id];
            } else {
                attendanceData[date][emp.id] = {
                    status: 'present',
                    time: '09:00 AM'
                };
            }
        });
    }
}

function updateAttendance(employeeId, status, date) {
    if (!attendanceData[date]) {
        attendanceData[date] = {};
    }
    
    // Set time based on status
    let time = '--';
    if (status === 'present') {
        time = '09:00 AM';
    } else if (status === 'late') {
        time = '10:30 AM';
    } else if (status === 'leave') {
        time = 'Full Day';
    }
    
    attendanceData[date][employeeId] = {
        status: status,
        time: time
    };
    
    // Update the status display immediately
    const row = document.querySelector(`[onchange="updateAttendance(${employeeId}, this.value, '${date}')"]`).closest('tr');
    const statusCell = row.querySelector('.status-badge');
    const timeCell = row.querySelector('td:nth-child(6)');
    
    statusCell.className = `status-badge status-${status}`;
    statusCell.textContent = status.charAt(0).toUpperCase() + status.slice(1);
    timeCell.textContent = time;
    
    // Update summary
    updateAttendanceSummary();
}

function updateAttendanceSummary() {
    const date = document.getElementById('attendanceDate').value;
    const statusCounts = {
        present: 0,
        late: 0,
        absent: 0,
        leave: 0
    };

    if (attendanceData[date]) {
        Object.values(attendanceData[date]).forEach(record => {
            if (statusCounts.hasOwnProperty(record.status)) {
                statusCounts[record.status]++;
            }
        });
    }

    document.getElementById('presentCount').textContent = statusCounts.present;
    document.getElementById('absentCount').textContent = statusCounts.absent;
    document.getElementById('lateCount').textContent = statusCounts.late;
    document.getElementById('leaveCount').textContent = statusCounts.leave;
}

function saveAttendance() {
    const date = document.getElementById('attendanceDate').value;
    alert(`Attendance for ${formatDate(date)} saved successfully!`);
}

// 5. Leave Requests
function loadLeaveRequests() {
    const tbody = document.getElementById('leaveRequestsTable');
    tbody.innerHTML = leaveRequests.map(leave => {
        const duration = calculateLeaveDuration(leave.fromDate, leave.toDate);
        return `
            <tr>
                <td>${leave.employeeName}</td>
                <td>${leave.type}</td>
                <td>${formatDate(leave.fromDate)}</td>
                <td>${formatDate(leave.toDate)}</td>
                <td>${leave.reason}</td>
                <td>
                    <span class="status-badge status-${leave.status}">
                        ${leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-primary" onclick="viewLeaveDetails(${leave.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="editLeave(${leave.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// 6. Leave Approval
function loadLeaveApproval() {
    const tbody = document.getElementById('leaveApprovalTable');
    tbody.innerHTML = leaveRequests.map(leave => {
        const duration = calculateLeaveDuration(leave.fromDate, leave.toDate);
        return `
            <tr>
                <td>${leave.employeeName}</td>
                <td>${leave.type}</td>
                <td>${formatDate(leave.fromDate)} to ${formatDate(leave.toDate)}</td>
                <td>${duration} days</td>
                <td>${leave.reason}</td>
                <td>
                    <span class="status-badge status-${leave.status}">
                        ${leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        ${leave.status === 'pending' ? `
                            <button class="btn btn-sm btn-success" onclick="approveLeave(${leave.id})">
                                <i class="fas fa-check"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="rejectLeave(${leave.id})">
                                <i class="fas fa-times"></i>
                            </button>
                        ` : ''}
                        <button class="btn btn-sm btn-primary" onclick="viewLeaveDetails(${leave.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function filterLeaves() {
    const filter = document.getElementById('leaveFilter').value;
    const rows = document.querySelectorAll('#leaveApprovalTable tr');
    
    rows.forEach(row => {
        const status = row.querySelector('.status-badge').textContent.toLowerCase();
        if (filter === 'all' || status === filter) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function approveLeave(leaveId) {
    const leave = leaveRequests.find(req => req.id === leaveId);
    if (leave) {
        leave.status = 'approved';
        loadLeaveApproval();
        loadDashboard();
        alert('Leave approved successfully!');
    }
}

function rejectLeave(leaveId) {
    const leave = leaveRequests.find(req => req.id === leaveId);
    if (leave) {
        leave.status = 'rejected';
        loadLeaveApproval();
        alert('Leave rejected!');
    }
}

// 7. Payroll Dashboard
function loadPayrollDashboard() {
    const tbody = document.getElementById('payrollTable');
    const totalPayroll = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const averageSalary = totalPayroll / employees.length;
    
    document.getElementById('totalPayroll').textContent = '₹' + totalPayroll.toLocaleString();
    document.getElementById('payrollEmployees').textContent = employees.length;
    document.getElementById('averageSalary').textContent = '₹' + Math.round(averageSalary).toLocaleString();
    
    tbody.innerHTML = employees.map(emp => {
        const allowances = emp.salary * 0.2;
        const deductions = emp.salary * 0.1;
        const netSalary = emp.salary + allowances - deductions;
        
        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <img src="${emp.avatar}" alt="${emp.name}" class="employee-avatar">
                        <div>
                            <div style="font-weight: 600;">${emp.name}</div>
                            <div style="font-size: 0.8rem; color: #666;">${emp.position}</div>
                        </div>
                    </div>
                </td>
                <td>₹${emp.salary.toLocaleString()}</td>
                <td>₹${allowances.toLocaleString()}</td>
                <td>₹${deductions.toLocaleString()}</td>
                <td><strong>₹${netSalary.toLocaleString()}</strong></td>
                <td><span class="status-badge status-pending">Pending</span></td>
            </tr>
        `;
    }).join('');
}

function calculatePayroll() {
    alert('Payroll calculation completed successfully!');
}

// 8. Salary Slips Generator
function loadSalarySlips() {
    const container = document.getElementById('slipsList');
    container.innerHTML = employees.map(emp => `
        <div class="slip-item">
            <div class="slip-info">
                <h5>${emp.name}</h5>
                <p>${emp.position} • ${emp.department}</p>
                <p>Salary: ₹${emp.salary.toLocaleString()}</p>
            </div>
            <button class="btn btn-sm btn-primary" onclick="generateSlip(${emp.id})">
                <i class="fas fa-download"></i> Download
            </button>
        </div>
    `).join('');
}

function generateSlips() {
    alert('Salary slips generated successfully!');
}

function generateAllSlips() {
    alert('All salary slips downloaded as ZIP file!');
}

function generateSlip(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee) {
        alert(`Salary slip for ${employee.name} downloaded successfully!`);
    }
}

// 9. Department Dashboard
function loadDepartments() {
    const container = document.getElementById('departmentsGrid');
    container.innerHTML = departments.map(dept => `
        <div class="department-card">
            <div class="department-header">
                <div class="department-name">${dept.name}</div>
                <span class="status-badge status-active">Active</span>
            </div>
            <div style="margin-bottom: 15px; color: #666; font-size: 0.9rem;">
                ${dept.description}
            </div>
            <div style="margin-bottom: 15px;">
                <strong>Manager:</strong> ${dept.manager}
            </div>
            <div class="department-stats">
                <div class="department-stat">
                    <span class="stat-value">${dept.employeeCount}</span>
                    <span class="stat-label">Employees</span>
                </div>
                <div class="department-stat">
                    <span class="stat-value">₹${(dept.budget / 1000).toFixed(0)}K</span>
                    <span class="stat-label">Budget</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 10. Job Positions
function loadJobPositions() {
    const tbody = document.getElementById('positionsTable');
    tbody.innerHTML = jobPositions.map(position => `
        <tr>
            <td>POS-${position.id.toString().padStart(3, '0')}</td>
            <td>${position.title}</td>
            <td>${position.department}</td>
            <td>${position.vacancies}</td>
            <td>₹${position.minSalary.toLocaleString()} - ₹${position.maxSalary.toLocaleString()}</td>
            <td><span class="status-badge status-${position.status}">${position.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-primary" onclick="viewPosition(${position.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="editPosition(${position.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// 11. Recruitment Pipeline
function loadRecruitmentPipeline() {
    candidates.forEach(candidate => {
        const stageContainer = document.getElementById(`stage-${candidate.stage}`);
        if (stageContainer) {
            const card = document.createElement('div');
            card.className = 'candidate-card';
            card.draggable = true;
            card.setAttribute('data-candidate-id', candidate.id);
            card.innerHTML = `
                <div class="candidate-name">${candidate.name}</div>
                <div class="candidate-position">${candidate.position}</div>
                <div style="font-size: 0.8rem; color: #666; margin-top: 5px;">
                    ${candidate.experience} • ${candidate.email}
                </div>
            `;
            
            card.addEventListener('dragstart', handleDragStart);
            stageContainer.appendChild(card);
        }
    });

    // Make stages droppable
    document.querySelectorAll('.pipeline-stage').forEach(stage => {
        stage.addEventListener('dragover', handleDragOver);
        stage.addEventListener('drop', handleDrop);
    });

    updateStageCounts();
}

function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.getAttribute('data-candidate-id'));
    e.target.style.opacity = '0.4';
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.style.background = '#f8f9fa';
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.style.background = '';
    
    const candidateId = e.dataTransfer.getData('text/plain');
    const candidateCard = document.querySelector(`[data-candidate-id="${candidateId}"]`);
    const newStage = e.currentTarget.getAttribute('data-stage');
    
    if (candidateCard) {
        e.currentTarget.querySelector('.candidate-list').appendChild(candidateCard);
        candidateCard.style.opacity = '1';
        
        // Update candidate stage in data
        const candidate = candidates.find(c => c.id == candidateId);
        if (candidate) {
            candidate.stage = newStage;
        }
        
        updateStageCounts();
        alert(`Candidate moved to ${newStage} stage`);
    }
}

function updateStageCounts() {
    document.querySelectorAll('.pipeline-stage').forEach(stage => {
        const stageName = stage.getAttribute('data-stage');
        const count = stage.querySelector('.candidate-list').children.length;
        stage.querySelector('.stage-count').textContent = count;
    });
}

// Modal Functions
function openEmployeeModal(employee = null) {
    currentEditingEmployee = employee;
    const modal = document.getElementById('employeeModal');
    const title = document.getElementById('employeeModalTitle');
    
    if (employee) {
        title.textContent = 'Edit Employee';
        document.getElementById('empName').value = employee.name;
        document.getElementById('empEmail').value = employee.email;
        document.getElementById('empPhone').value = employee.phone;
        document.getElementById('empPosition').value = employee.position;
        document.getElementById('empDepartment').value = employee.department;
        document.getElementById('empSalary').value = employee.salary;
        document.getElementById('empAddress').value = employee.address;
    } else {
        title.textContent = 'Add Employee';
        document.getElementById('employeeForm').reset();
    }
    
    modal.classList.add('show');
}

function openLeaveModal() {
    const employeeSelect = document.getElementById('leaveEmployee');
    employeeSelect.innerHTML = '<option value="">Select Employee</option>' +
        employees.map(emp => `<option value="${emp.id}">${emp.name}</option>`).join('');
    
    document.getElementById('leaveModal').class.add('show');
}

function openDepartmentModal() {
    const managerSelect = document.getElementById('deptManager');
    managerSelect.innerHTML = '<option value="">Select Manager</option>' +
        employees.map(emp => `<option value="${emp.id}">${emp.name}</option>`).join('');
    
    document.getElementById('departmentModal').classList.add('show');
}

function openPositionModal() {
    document.getElementById('positionModal').classList.add('show');
}

function openCandidateModal() {
    document.getElementById('candidateModal').classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
    currentEditingEmployee = null;
}

// Save Functions
function saveEmployee() {
    const name = document.getElementById('empName').value.trim();
    const email = document.getElementById('empEmail').value.trim();
    const phone = document.getElementById('empPhone').value.trim();
    const position = document.getElementById('empPosition').value;
    const department = document.getElementById('empDepartment').value;
    const salary = parseFloat(document.getElementById('empSalary').value);
    const address = document.getElementById('empAddress').value.trim();

    if (!name || !email || !phone || !position || !department || !salary) {
        alert('Please fill all required fields!');
        return;
    }

    if (currentEditingEmployee) {
        // Update existing employee
        const index = employees.findIndex(emp => emp.id === currentEditingEmployee.id);
        if (index !== -1) {
            employees[index] = {
                ...employees[index],
                name,
                email,
                phone,
                position,
                department,
                salary,
                address
            };
            alert('Employee updated successfully!');
        }
    } else {
        // Add new employee
        const newEmployee = {
            id: employees.length + 1,
            name,
            email,
            phone,
            position,
            department,
            salary,
            address,
            joinDate: new Date().toISOString().split('T')[0],
            avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name) + '&background=3498db&color=fff&size=150'
        };
        employees.push(newEmployee);
        alert('Employee added successfully!');
    }

    loadEmployeeList();
    loadDashboard();
    closeModal('employeeModal');
}

function saveLeave() {
    const employeeId = document.getElementById('leaveEmployee').value;
    const type = document.getElementById('leaveType').value;
    const fromDate = document.getElementById('leaveFrom').value;
    const toDate = document.getElementById('leaveTo').value;
    const reason = document.getElementById('leaveReason').value.trim();

    if (!employeeId || !type || !fromDate || !toDate || !reason) {
        alert('Please fill all fields!');
        return;
    }

    const employee = employees.find(emp => emp.id == employeeId);
    const newLeave = {
        id: leaveRequests.length + 1,
        employeeId: employeeId,
        employeeName: employee.name,
        type: type,
        fromDate: fromDate,
        toDate: toDate,
        reason: reason,
        status: 'pending',
        appliedDate: new Date().toISOString().split('T')[0]
    };

    leaveRequests.push(newLeave);
    loadLeaveRequests();
    loadLeaveApproval();
    loadDashboard();
    closeModal('leaveModal');
    
    alert('Leave application submitted successfully!');
}

function saveDepartment() {
    const name = document.getElementById('deptName').value.trim();
    const managerId = document.getElementById('deptManager').value;
    const description = document.getElementById('deptDescription').value.trim();

    if (!name || !managerId) {
        alert('Please fill all required fields!');
        return;
    }

    const manager = employees.find(emp => emp.id == managerId);
    const newDepartment = {
        id: departments.length + 1,
        name: name,
        manager: manager.name,
        employeeCount: 0,
        budget: 500000,
        description: description
    };

    departments.push(newDepartment);
    loadDepartments();
    closeModal('departmentModal');
    
    alert('Department added successfully!');
}

function savePosition() {
    const title = document.getElementById('positionTitle').value.trim();
    const department = document.getElementById('positionDepartment').value;
    const minSalary = parseFloat(document.getElementById('positionMinSalary').value);
    const maxSalary = parseFloat(document.getElementById('positionMaxSalary').value);
    const vacancies = parseInt(document.getElementById('positionVacancies').value);

    if (!title || !department || !minSalary || !maxSalary || !vacancies) {
        alert('Please fill all fields!');
        return;
    }

    const newPosition = {
        id: jobPositions.length + 1,
        title: title,
        department: department,
        vacancies: vacancies,
        minSalary: minSalary,
        maxSalary: maxSalary,
        status: 'active'
    };

    jobPositions.push(newPosition);
    loadJobPositions();
    closeModal('positionModal');
    
    alert('Job position added successfully!');
}

function saveCandidate() {
    const name = document.getElementById('candidateName').value.trim();
    const email = document.getElementById('candidateEmail').value.trim();
    const phone = document.getElementById('candidatePhone').value.trim();
    const position = document.getElementById('candidatePosition').value;
    const experience = document.getElementById('candidateExperience').value.trim();

    if (!name || !email || !phone || !position) {
        alert('Please fill all required fields!');
        return;
    }

    const newCandidate = {
        id: candidates.length + 1,
        name: name,
        email: email,
        phone: phone,
        position: position,
        experience: experience,
        stage: 'applied',
        appliedDate: new Date().toISOString().split('T')[0]
    };

    candidates.push(newCandidate);
    loadRecruitmentPipeline();
    closeModal('candidateModal');
    
    alert('Candidate added successfully!');
}

// Utility Functions
function getEmployeeAvatar(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    return employee ? employee.avatar : 'https://ui-avatars.com/api/?name=Unknown&background=3498db&color=fff';
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function calculateLeaveDuration(fromDate, toDate) {
    const start = new Date(fromDate);
    const end = new Date(toDate);
    const timeDiff = end.getTime() - start.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
}

function getPreviousDate(date) {
    const d = new Date(date);
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
}

function deleteEmployee(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee && confirm(`Are you sure you want to delete ${employee.name}?`)) {
        employees = employees.filter(emp => emp.id !== employeeId);
        loadEmployeeList();
        loadDashboard();
        alert('Employee deleted successfully!');
    }
}

function editEmployee(employeeId) {
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee) {
        openEmployeeModal(employee);
    }
}

function viewLeaveDetails(leaveId) {
    const leave = leaveRequests.find(req => req.id === leaveId);
    if (leave) {
        alert(`Leave Details:\n\nEmployee: ${leave.employeeName}\nType: ${leave.type}\nFrom: ${formatDate(leave.fromDate)}\nTo: ${formatDate(leave.toDate)}\nReason: ${leave.reason}\nStatus: ${leave.status}`);
    }
}

function editLeave(leaveId) {
    const leave = leaveRequests.find(req => req.id === leaveId);
    if (leave) {
        alert('Edit leave functionality would open here');
    }
}

function viewPosition(positionId) {
    const position = jobPositions.find(pos => pos.id === positionId);
    if (position) {
        alert(`Position Details:\n\nTitle: ${position.title}\nDepartment: ${position.department}\nVacancies: ${position.vacancies}\nSalary Range: ₹${position.minSalary.toLocaleString()} - ₹${position.maxSalary.toLocaleString()}`);
    }
}

function editPosition(positionId) {
    const position = jobPositions.find(pos => pos.id === positionId);
    if (position) {
        alert('Edit position functionality would open here');
    }
}

// Search functionality for employees
document.getElementById('employeeSearch').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#employeesTable tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});