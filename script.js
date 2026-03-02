let cur = 0;

/* ═══════════════════════════════════════
   STATE
═══════════════════════════════════════ */
const state = {
  assignments: 3,
  attendance: "92%",
  gpa: 8.7,

  courses: [
    { name: "Mathematics",      teacher: "Mr. Rahman",  days: "Mon, Wed, Fri", icon: "➕", color: "blue",   progress: 88 },
    { name: "Science",          teacher: "Ms. Patel",   days: "Tue, Thu",      icon: "🔬", color: "green",  progress: 75 },
    { name: "English",          teacher: "Mrs. Singh",  days: "Mon, Thu",      icon: "📖", color: "orange", progress: 60 },
    { name: "Social Studies",   teacher: "Mr. Kumar",   days: "Tue, Fri",      icon: "🌍", color: "purple", progress: 70 },
    { name: "Computer Science", teacher: "Ms. Verma",   days: "Mon, Wed",      icon: "💻", color: "red",    progress: 95 },
    { name: "Arts & Crafts",    teacher: "Mr. Sharma",  days: "Wed, Fri",      icon: "🎨", color: "teal",   progress: 50 },
  ],

  grades: [
    { subject: "Mathematics",      teacher: "Mr. Rahman",  marks: 92, total: 100 },
    { subject: "Science",          teacher: "Ms. Patel",   marks: 85, total: 100 },
    { subject: "English",          teacher: "Mrs. Singh",  marks: 76, total: 100 },
    { subject: "Social Studies",   teacher: "Mr. Kumar",   marks: 80, total: 100 },
    { subject: "Computer Science", teacher: "Ms. Verma",   marks: 98, total: 100 },
    { subject: "Arts & Crafts",    teacher: "Mr. Sharma",  marks: 65, total: 100 },
  ],

  notices: [
    { icon: "📣", color: "red",    date: "March 1, 2026 · URGENT",  title: "Final Exam Schedule",  body: "Final exams start from March 15th to March 25th. Collect your hall ticket from the admin office." },
    { icon: "🏆", color: "green",  date: "February 28, 2026",        title: "Annual Sports Day",    body: "Sports Day will be held on March 10th. All students must participate in at least one event." },
    { icon: "📚", color: "orange", date: "February 25, 2026",        title: "Library New Arrivals", body: "Over 150 new books added to the library. Students can borrow up to 3 books at a time." },
    { icon: "💉", color: "blue",   date: "February 20, 2026",        title: "Health Checkup Camp",  body: "Free health checkup for all students on March 8th in the school clinic. Attendance mandatory." },
  ],

  profile: [
    { label: "Full Name",      value: "Anamika",             key: "fullname" },
    { label: "Date of Birth",  value: "February 11, 2005",   key: "dob"      },
    { label: "Email",          value: "anamika@school.edu",  key: "email"    },
    { label: "Phone",          value: "+91 98765 43210",      key: "phone"    },
    { label: "Class",          value: "Grade 1 — Section A", key: "class"    },
    { label: "Roll Number",    value: "6",                   key: "roll"     },
    { label: "Admission Year", value: "2020",                key: "year"     },
    { label: "Class Teacher",  value: "Mrs. Singh",          key: "teacher"  },
  ],
};

/* ═══════════════════════════════════════
   HELPERS
═══════════════════════════════════════ */
function getGrade(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  return "F";
}

function getStatus(pct) {
  if (pct >= 85) return { label: "Excellent",  cls: "badge-green"  };
  if (pct >= 70) return { label: "Good",       cls: "badge-green"  };
  if (pct >= 55) return { label: "Average",    cls: "badge-yellow" };
  return               { label: "Needs Work", cls: "badge-red"    };
}

function colorFill(color) {
  const map = {
    blue:   "#4361ee",
    green:  "#4caf50",
    orange: "#ff9800",
    purple: "#9c27b0",
    red:    "#e94560",
    teal:   "#00bcd4",
  };
  return map[color] || "#4361ee";
}

/* ═══════════════════════════════════════
   RENDER: COURSES
═══════════════════════════════════════ */
function renderCourses() {
  const container = document.getElementById("courses-container");
  container.innerHTML = "";

  state.courses.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div style="font-size:28px;margin-bottom:10px">${c.icon}</div>
      <input class="course-name-input"
        value="${c.name}"
        oninput="state.courses[${i}].name=this.value; syncCourseCount()"
        title="Click to edit name">
      <input class="course-teacher-input"
        value="${c.teacher} · ${c.days}"
        oninput="state.courses[${i}].teacher=this.value"
        title="Click to edit teacher/days">
      <input type="range" min="0" max="100" value="${c.progress}"
        oninput="
          state.courses[${i}].progress=+this.value;
          this.nextElementSibling.querySelector('.progress-fill').style.width=this.value+'%';
          this.nextElementSibling.nextElementSibling.textContent=this.value+'% complete';
        ">
      <div class="progress-bar">
        <div class="progress-fill"
          style="width:${c.progress}%;background:${colorFill(c.color)}">
        </div>
      </div>
      <p class="pct" style="color:${colorFill(c.color)}">${c.progress}% complete</p>
      <button class="del-btn" onclick="deleteCourse(${i})">🗑 Remove</button>
    `;
    container.appendChild(card);
  });

  const addBtn = document.createElement("div");
  addBtn.className = "add-course-btn";
  addBtn.innerHTML = `
    <div style="text-align:center">
      <div style="font-size:36px">➕</div>
      <div style="font-size:14px;margin-top:6px">Add Course</div>
    </div>`;
  addBtn.onclick = addCourse;
  container.appendChild(addBtn);

  syncCourseCount();
}

function syncCourseCount() {
  document.getElementById("home-courses").textContent = state.courses.length;
  document.getElementById("courses-sub").textContent =
    `Spring Semester 2026 — ${state.courses.length} subjects enrolled`;
}

function addCourse() {
  const colors = ["blue", "green", "orange", "purple", "red", "teal"];
  const icons  = ["📘", "🔭", "✍️", "🗺️", "🖥️", "🖌️"];
  const i = state.courses.length % colors.length;
  state.courses.push({
    name: "New Subject", teacher: "Teacher",
    days: "Days", icon: icons[i], color: colors[i], progress: 0,
  });
  renderCourses();
}

function deleteCourse(i) {
  if (confirm(`Remove "${state.courses[i].name}"?`)) {
    state.courses.splice(i, 1);
    renderCourses();
  }
}

/* ═══════════════════════════════════════
   RENDER: GRADES
═══════════════════════════════════════ */
function renderGrades() {
  const tbody = document.getElementById("grades-body");
  tbody.innerHTML = "";

  state.grades.forEach((g, i) => {
    const pct = Math.round((g.marks / g.total) * 100);
    const gr  = getGrade(pct);
    const st  = getStatus(pct);
    const tr  = document.createElement("tr");
    tr.innerHTML = `
      <td><input class="editable-td" value="${g.subject}"
        oninput="state.grades[${i}].subject=this.value"></td>
      <td><input class="editable-td" value="${g.teacher}"
        oninput="state.grades[${i}].teacher=this.value"></td>
      <td>
        <input class="editable-td marks-input" type="number"
          min="0" max="${g.total}" value="${g.marks}"
          oninput="state.grades[${i}].marks=+this.value; renderGrades()">
        <span style="color:#666">/${g.total}</span>
      </td>
      <td><strong>${gr}</strong></td>
      <td><span class="badge ${st.cls}">${st.label}</span></td>
      <td><button class="del-btn" onclick="deleteGrade(${i})">🗑</button></td>
    `;
    tbody.appendChild(tr);
  });

  // Totals
  const totalMarks = state.grades.reduce((s, g) => s + g.marks, 0);
  const totalMax   = state.grades.reduce((s, g) => s + g.total,  0);
  const pct        = totalMax > 0 ? ((totalMarks / totalMax) * 100).toFixed(1) : "0.0";

  document.getElementById("total-marks").textContent   = `${totalMarks}/${totalMax}`;
  document.getElementById("total-pct").textContent     = `${pct}%`;
  document.getElementById("overall-grade").textContent = getGrade(parseFloat(pct));

  // ✅ GPA — use .value because it's now an <input>
  const gpa = totalMax > 0 ? ((totalMarks / totalMax) * 10).toFixed(1) : "0.0";
  const gpaEl = document.getElementById("home-gpa");
  if (gpaEl) gpaEl.value = gpa;
  state.gpa = parseFloat(gpa);
}

function addGrade() {
  state.grades.push({ subject: "New Subject", teacher: "Teacher", marks: 0, total: 100 });
  renderGrades();
}

function deleteGrade(i) {
  if (confirm(`Remove "${state.grades[i].subject}"?`)) {
    state.grades.splice(i, 1);
    renderGrades();
  }
}

/* ═══════════════════════════════════════
   RENDER: NOTICES
═══════════════════════════════════════ */
function renderNotices() {
  const container = document.getElementById("notice-container");
  container.innerHTML = "";

  state.notices.forEach((n, i) => {
    const div = document.createElement("div");
    div.className = `notice-card ${n.color}-border`;
    div.innerHTML = `
      <div class="notice-icon" title="Click to change icon"
        onclick="cycleNoticeIcon(${i}, this)"
        style="cursor:pointer">${n.icon}</div>
      <div style="flex:1">
        <input class="editable-td notice-date-input" value="${n.date}"
          oninput="state.notices[${i}].date=this.value">
        <input class="editable-td notice-title-input" value="${n.title}"
          oninput="state.notices[${i}].title=this.value">
        <textarea class="editable-td notice-body-input" rows="2"
          oninput="state.notices[${i}].body=this.value">${n.body}</textarea>
      </div>
      <button class="del-btn" style="align-self:flex-start"
        onclick="deleteNotice(${i})">🗑</button>
    `;
    container.appendChild(div);
  });
}

function addNotice() {
  const icons  = ["📣","🏆","📚","💉","⚠️","🎉","📋","🔔","🚨","📌"];
  const colors = ["red", "green", "orange", "blue"];
  state.notices.unshift({
    icon:  icons[Math.floor(Math.random() * icons.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    date:  new Date().toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric" }),
    title: "New Notice",
    body:  "Enter notice details here...",
  });
  renderNotices();
}

function deleteNotice(i) {
  if (confirm("Delete this notice?")) {
    state.notices.splice(i, 1);
    renderNotices();
  }
}

function cycleNoticeIcon(i, el) {
  const icons = ["📣","🏆","📚","💉","⚠️","🎉","📋","🔔","🚨","📌","🗓️","💡"];
  const idx   = icons.indexOf(state.notices[i].icon);
  const next  = icons[(idx + 1) % icons.length];
  state.notices[i].icon = next;
  el.textContent = next;
}

/* ═══════════════════════════════════════
   RENDER: PROFILE
═══════════════════════════════════════ */
function renderProfile() {
  const grid = document.getElementById("info-grid");
  grid.innerHTML = "";

  state.profile.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "info-item";
    div.innerHTML = `
      <label>${item.label}</label>
      <input class="editable-td profile-val-input"
        value="${item.value}"
        oninput="state.profile[${i}].value=this.value; syncProfileName()">
    `;
    grid.appendChild(div);
  });
}

function syncProfileName() {
  const fullName = state.profile.find(p => p.key === "fullname");
  if (!fullName) return;
  const name  = fullName.value;
  const first = name.split(" ")[0];
  document.getElementById("wname").textContent  = first;
  document.getElementById("uname").textContent  = first;
  document.getElementById("pname").textContent  = name;
  document.getElementById("av").textContent     = first[0]?.toUpperCase() || "A";
  document.getElementById("big-av").textContent = first[0]?.toUpperCase() || "A";
}

/* ═══════════════════════════════════════
   LOGIN
═══════════════════════════════════════ */
function login() {
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");

  const valid =
    (username === "admin"   && password === "1234")  ||
    (username === "anamika" && password === "12345");

  if (valid) {
    errorMsg.style.display = "none";
    document.getElementById("login-page").style.display = "none";
    document.getElementById("app").style.display        = "flex";
    renderCourses();
    renderGrades();
    renderNotices();
    renderProfile();
    go(0);
  } else {
    errorMsg.style.display = "block";
    document.getElementById("password").value = "";
  }
}

/* ═══════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════ */
function go(idx) {
  if (idx < 0 || idx > 4) return;
  document.querySelectorAll(".slide").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-links button").forEach((b, i) =>
    b.classList.toggle("active", i === idx)
  );
  cur = idx;
  document.getElementById("s" + cur).classList.add("active");
  document.getElementById("slide-count").textContent = `Slide ${cur + 1} of 5`;
  document.getElementById("prev").disabled = cur === 0;
  document.getElementById("next").disabled = cur === 4;
}

/* ═══════════════════════════════════════
   LOGOUT
═══════════════════════════════════════ */
function logout() {
  document.getElementById("login-page").style.display = "flex";
  document.getElementById("app").style.display        = "none";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

/* ═══════════════════════════════════════
   KEYBOARD
═══════════════════════════════════════ */
document.addEventListener("keydown", e => {
  const onLogin = document.getElementById("login-page").style.display !== "none";
  if (e.key === "Enter" && onLogin) login();
  if (!onLogin) {
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft")  go(cur - 1);
  }
});