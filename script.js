var lists = { edu: [], proj: [], exp: [] };
// 1. Update basic text fields on the right
function update() {
  document.getElementById("outName").innerText = document.getElementById("name").value || "Your Name";
  document.getElementById("outRole").innerText = document.getElementById("role").value || "Your Role";
  document.getElementById("outContact").innerText =
    (document.getElementById("email").value || "Email") + " | " + (document.getElementById("phone").value || "Phone");
  document.getElementById("outSkills").innerText = document.getElementById("skills").value || "Your skills appear here";
  save();
}

// 2. Add or remove items in Education, Projects, Experience
function addItem(type) {
  lists[type].push({ title: "", detail: "" });
  drawList(type);
  save();
}

function removeItem(type, i) {
  lists[type].splice(i, 1);
  drawList(type);
  save();
}

function editItem(type, i, key, val) {
  lists[type][i][key] = val;
  drawPreview(type);
  save();
}

// 3. Draw input boxes + preview for a list
function drawList(type) {
  var box = document.getElementById(type + "Inputs");
  box.innerHTML = "";
  for (var i = 0; i < lists[type].length; i++) {
    box.innerHTML +=
      '<div class="entry">' +
      '<input placeholder="Title / Name" value="' + lists[type][i].title + '" oninput="editItem(\'' + type + '\',' + i + ',\'title\',this.value)">' +
      '<input placeholder="Details / Year" value="' + lists[type][i].detail + '" oninput="editItem(\'' + type + '\',' + i + ',\'detail\',this.value)">' +
      '<button onclick="removeItem(\'' + type + '\',' + i + ')">Remove</button></div>';
  }
  drawPreview(type);
}

function drawPreview(type) {
  var ids = { edu: "outEdu", proj: "outProj", exp: "outExp" };
  var out = document.getElementById(ids[type]);
  out.innerHTML = "";
  for (var i = 0; i < lists[type].length; i++) {
    out.innerHTML += "<p><b>" + lists[type][i].title + "</b> - " + lists[type][i].detail + "</p>";
  }
}

// 4. Layout, Color, Font
function switchTemplate() {
  var r = document.getElementById("resume");
  r.className = r.className === "resume layout1" ? "resume layout2" : "resume layout1";
}

function changeColor() {
  var c = document.getElementById("colorPicker").value;
  var headings = document.querySelectorAll("#resume h1, #resume h3");
  for (var i = 0; i < headings.length; i++) headings[i].style.color = c;
  document.querySelector(".res-header").style.borderBottomColor = c;
}

function changeFont() {
  document.getElementById("resume").style.fontFamily = document.getElementById("fontPicker").value;
}

// 5. Save, Load & Clear (localStorage)
function save() {
  localStorage.setItem("resume", JSON.stringify({
    name: document.getElementById("name").value,
    role: document.getElementById("role").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    skills: document.getElementById("skills").value,
    lists: lists
  }));
}

function load() {
  var d = JSON.parse(localStorage.getItem("resume"));
  if (!d) return;
  document.getElementById("name").value = d.name || "";
  document.getElementById("role").value = d.role || "";
  document.getElementById("email").value = d.email || "";
  document.getElementById("phone").value = d.phone || "";
  document.getElementById("skills").value = d.skills || "";
  lists = d.lists || { edu: [], proj: [], exp: [] };
  drawList("edu");
  drawList("proj");
  drawList("exp");
  update();
}

function clearAll() {
  localStorage.removeItem("resume");
  location.reload();
}

load();