let invigilators = [];
let sessions = [];
let allocations = [];
let incidents = [];
let attendanceRecords = [];

// NAVIGATION
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

/* =========================
   INVIGILATOR MANAGEMENT
========================= */

function addInvigilator() {
  let name = document.getElementById("invName").value;

  if (!name) {
    alert("Enter invigilator name");
    return;
  }

  invigilators.push({
    id: Date.now(),
    name: name,
    available: true
  });

  document.getElementById("invName").value = "";
}

/* =========================
        SESSION SETUP
========================= */

function addSession() {
  let course = document.getElementById("course").value;
  let date = document.getElementById("date").value;

  if (!course || !date) {
    alert("Enter course and date");
    return;
  }

  sessions.push({
    id: Date.now(),
    course: course,
    date: date,
    invigilatorId: null
  });

  document.getElementById("totalSessions").innerText = sessions.length;
}

/* =========================
     ALLOCATION SYSTEM
========================= */

function generateAllocation() {
  allocations = [];

  sessions.forEach(session => {
    let inv = invigilators.find(i => i.available);

    if (inv) {
      session.invigilatorId = inv.id;
      inv.available = false;

      allocations.push({
        sessionId: session.id,
        invigilatorId: inv.id
      });
    }
  });

  displayAllocations();
}

function displayAllocations() {
  let div = document.getElementById("allocationList");
  if (!div) return;

  div.innerHTML = "";

  allocations.forEach(a => {
    let inv = invigilators.find(i => i.id === a.invigilatorId);
    let ses = sessions.find(s => s.id === a.sessionId);

    div.innerHTML += `<p>${inv?.name || "Unknown"} → ${ses?.course || "Unknown"}</p>`;
  });
}

/* =========================
     ATTENDANCE SYSTEM
========================= */

function recordAttendance() {
  let sessionId = Number(document.getElementById("sessionId").value);
  let status = document.getElementById("attendanceStatus").value;

  let session = sessions.find(s => s.id === sessionId);

  if (!session) {
    alert("Session not found!");
    return;
  }

  let inv = invigilators.find(i => i.id === session.invigilatorId);

  attendanceRecords.push({
    sessionId: sessionId,
    invigilatorId: session.invigilatorId,
    invigilatorName: inv ? inv.name : "Unassigned",
    course: session.course,
    status: status,
    time: new Date().toLocaleString()
  });

  displayAttendance();

  alert("Attendance recorded successfully!");
}

function displayAttendance() {
  let tbody = document.getElementById("attendanceTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (attendanceRecords.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; color:gray;">
          No attendance records yet
        </td>
      </tr>
    `;
    return;
  }

  attendanceRecords.forEach(a => {
    tbody.innerHTML += `
      <tr>
        <td>${a.invigilatorName}</td>
        <td>${a.course}</td>
        <td>${a.status}</td>
        <td>${a.time}</td>
      </tr>
    `;
  });
}

/* =========================
   INCIDENTS
========================= */

function displayIncidents() {
  let tbody = document.getElementById("incidentTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  // SHOW MESSAGE IF NO INCIDENTS
  if (incidents.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; color:gray;">
          No incidents reported yet
        </td>
      </tr>
    `;
    return;
  }

  incidents.forEach(i => {
    let session = sessions.find(s => s.id === i.sessionId);
    let inv = invigilators.find(v => v.id === session?.invigilatorId);

    tbody.innerHTML += `
      <tr>
        <td>${session?.course || "Unknown"}</td>
        <td>${inv?.name || "Unassigned"}</td>
        <td>${i.desc}</td>
        <td>${i.time}</td>
      </tr>
    `;
  });
}

/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", function () {
  displayAttendance();
  displayIncidents();
});