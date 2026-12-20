// ===== DATA LOAD =====
var assignments = JSON.parse(localStorage.getItem('pucitAssignments')) || [];
var marks = JSON.parse(localStorage.getItem('pucitMarks')) || [];
var profile = JSON.parse(localStorage.getItem('pucitProfile')) || {
  name: 'Student',
  roll: 'BSCS-F26-001',
  program: 'BS Data Science',
  semester: 'Fall 2026'
};


// ===== FUNCTION 1: addItem(type) — Profile, Assignment, Mark =====
function addItem(type) {

  // ----- PROFILE -----
  if (type === 'profile') {
    var name = document.getElementById('pName').value.trim();
    var roll = document.getElementById('pRoll').value.trim();
    var program = document.getElementById('pProgram').value.trim();
    var semester = document.getElementById('pSemester').value.trim();

    if (name === '' || roll === '') {
      alert('Please enter name and roll number');
      return;
    }

    profile = { name: name, roll: roll, program: program, semester: semester };
    localStorage.setItem('pucitProfile', JSON.stringify(profile));
    showData();
    alert('Profile saved! ✅');
    return;
  }

  // ----- ASSIGNMENT -----
  if (type === 'assignment') {
    var title = document.getElementById('aTitle').value;
    var subject = document.getElementById('aSub').value;
    var date = document.getElementById('aDate').value;
    var desc = document.getElementById('aDesc').value;

    if (title === '' || subject === '' || date === '') {
      alert('Please fill all fields');
      return;
    }

    assignments.push({ id: Date.now(), title: title, subject: subject, date: date, desc: desc, done: false });
    localStorage.setItem('pucitAssignments', JSON.stringify(assignments));

    document.getElementById('aTitle').value = '';
    document.getElementById('aSub').value = '';
    document.getElementById('aDate').value = '';
    document.getElementById('aDesc').value = '';

    showData();
    return;
  }

  // ----- MARK -----
  if (type === 'mark') {
    var subject = document.getElementById('mSub').value;
    var obtained = parseFloat(document.getElementById('mObt').value);
    var total = parseFloat(document.getElementById('mTot').value);
    var credits = parseFloat(document.getElementById('mCr').value);

    if (subject === '' || isNaN(obtained) || isNaN(total)) {
      alert('Please fill correctly');
      return;
    }

    marks.push({ id: Date.now(), subject: subject, obtained: obtained, total: total, credits: credits });
    localStorage.setItem('pucitMarks', JSON.stringify(marks));

    document.getElementById('mSub').value = '';
    document.getElementById('mObt').value = '';

    showData();
    return;
  }
}


// ===== FUNCTION 2: showData() — Sab Kuch Dikhao =====
function showData() {

  // ----- PROFILE DISPLAY -----
  document.getElementById('dispName').textContent = profile.name;
  document.getElementById('dispRoll').textContent = profile.roll;
  document.getElementById('dispProgram').textContent = profile.program;
  document.getElementById('dispSemester').textContent = profile.semester;
  document.getElementById('dispBadge1').textContent = '📅 ' + profile.semester;

  // Navbar
  document.getElementById('navName').textContent = profile.name;
  document.getElementById('navRoll').textContent = profile.roll;
  document.getElementById('navAv').textContent = profile.name.charAt(0).toUpperCase();

  // Footer
  document.getElementById('footerText').textContent =
    '🎓 ' + profile.name + ' · ' + profile.roll + ' · ' + profile.program + ' · ' + profile.semester;

  // Profile inputs
  document.getElementById('pName').value = profile.name;
  document.getElementById('pRoll').value = profile.roll;
  document.getElementById('pProgram').value = profile.program;
  document.getElementById('pSemester').value = profile.semester;

  // ----- ASSIGNMENTS -----
  var aHtml = '';
  if (assignments.length === 0) {
    aHtml = '<div class="box" style="text-align:center;color:#8888aa">No assignments yet</div>';
  } else {
    for (var i = 0; i < assignments.length; i++) {
      var a = assignments[i];
      aHtml += '<div class="item"><div><h4>' + a.title + '</h4><small>' + a.subject + ' - ' + a.date + '</small></div>';
      aHtml += '<button class="btn btn-d" onclick="deleteItem(\'assignment\',' + a.id + ')">Delete</button></div>';
    }
  }
  document.getElementById('aList').innerHTML = aHtml;

  // ----- MARKS + CGPA -----
  var mHtml = '';
  var totalObtained = 0, totalMarks = 0, totalCP = 0, totalCr = 0;
  for (var i = 0; i < marks.length; i++) {
    var m = marks[i];
    var pct = (m.obtained / m.total) * 100;
    var gpa = pct >= 85 ? 4.00 : pct >= 80 ? 3.70 : pct >= 75 ? 3.30 : pct >= 70 ? 3.00 : pct >= 65 ? 2.70 : pct >= 60 ? 2.30 : pct >= 55 ? 2.00 : pct >= 50 ? 1.70 : 0.00;
    totalObtained += m.obtained;
    totalMarks += m.total;
    totalCP += gpa * m.credits;
    totalCr += m.credits;
    mHtml += '<div class="item"><div><h4>' + m.subject + '</h4><small>' + m.obtained + '/' + m.total + ' (' + pct.toFixed(1) + '%) - GPA ' + gpa.toFixed(2) + '</small></div>';
    mHtml += '<button class="btn btn-d" onclick="deleteItem(\'mark\',' + m.id + ')">Delete</button></div>';
  }
  document.getElementById('mList').innerHTML = mHtml || '<div style="text-align:center;color:#8888aa">No marks added</div>';

  var finalPct = totalMarks > 0 ? (totalObtained / totalMarks) * 100 : 0;
  var cgpa = totalCr > 0 ? totalCP / totalCr : 0;
  document.getElementById('rPct').textContent = finalPct.toFixed(2) + '%';
  document.getElementById('rCgpa').textContent = cgpa.toFixed(2);
  document.getElementById('rFill').style.width = finalPct + '%';

  // ----- STATS -----
  var pending = 0;
  for (var i = 0; i < assignments.length; i++) {
    if (!assignments[i].done) pending++;
  }
  document.getElementById('statA').textContent = pending;
}


// ===== FUNCTION 3: deleteItem(type, id) =====
function deleteItem(type, id) {
  if (type === 'assignment') {
    assignments = assignments.filter(function(x) { return x.id !== id; });
    localStorage.setItem('pucitAssignments', JSON.stringify(assignments));
  }
  if (type === 'mark') {
    marks = marks.filter(function(x) { return x.id !== id; });
    localStorage.setItem('pucitMarks', JSON.stringify(marks));
  }
  showData();
}


// ===== START =====
showData();