let invigilators = [];
let sessions = [];
let allocations = [];
let incidents = [];

// NAVIGATION
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

// ADD INVIGILATOR
function addInvigilator() {
  let name = document.getElementById("invName").value;

  invigilators.push({
    id: Date.now(),
    name: name,
    available: true
  });
}

// ADD SESSION
function addSession() {
  let course = document.getElementById("course").value;
  let date = document.getElementById("date").value;

  sessions.push({
    id: Date.now(),
    course: course,
    date: date,
    invigilatorId: null
  });

  document.getElementById("totalSessions").innerText = sessions.length;
}

// GENERATE ALLOCATION
function generateAllocation() {
  allocations = [];

  sessions.forEach(session => {
    let inv = invigilators.find(i => i.available);

    if (inv) {
      session.invigilatorId = inv.id;
      inv.available = false;

      allocations.push({ sessionId: session.id, invigilatorId: inv.id });
    }
  });

  displayAllocations();
}

// DISPLAY
function displayAllocations() {
  let div = document.getElementById("allocationList");
  div.innerHTML = "";

  allocations.forEach(a => {
    let inv = invigilators.find(i => i.id === a.invigilatorId);
    let ses = sessions.find(s => s.id === a.sessionId);

    div.innerHTML += `<p>${inv.name} → ${ses.course}</p>`;
  });
}

// ATTENDANCE
function recordAttendance() {
  let sessionId = Number(document.getElementById("sessionId").value);
  let status = Number(document.getElementById("attendanceStatus").value);

  if (status === 0) {
    emergencyReplace(sessionId);
  }
}

// EMERGENCY REPLACEMENT
function emergencyReplace(sessionId) {
  let inv = invigilators.find(i => i.available);

  if (inv) {
    let session = sessions.find(s => s.id === sessionId);
    session.invigilatorId = inv.id;
    inv.available = false;

    alert("Replacement assigned!");
  } else {
    alert("No invigilator available!");
  }
}

// INCIDENT
function reportIncident() {
  let sessionId = Number(document.getElementById("incidentSession").value);
  let desc = document.getElementById("incidentDesc").value;

  incidents.push({
    id: Date.now(),
    sessionId,
    desc
  });

  document.getElementById("totalIncidents").innerText = incidents.length;
}
