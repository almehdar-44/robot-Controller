const slidersDiv = document.getElementById("sliders");
let sliders = [];

for (let i = 1; i <= 6; i++) {
  let label = document.createElement("label");
  label.textContent = `Motor ${i}: `;
  let slider = document.createElement("input");
  slider.type = "range";
  slider.min = 0;
  slider.max = 180;
  slider.value = 90;
  slider.id = `motor${i}`;
  let valueDisplay = document.createElement("span");
  valueDisplay.textContent = slider.value;

  slider.oninput = () => valueDisplay.textContent = slider.value;

  label.appendChild(slider);
  label.appendChild(valueDisplay);
  slidersDiv.appendChild(label);
  slidersDiv.appendChild(document.createElement("br"));

  sliders.push(slider);
}

function resetSliders() {
  sliders.forEach(s => {
    s.value = 90;
    s.nextSibling.textContent = "90"; // تحديث الرقم بجانب الشريط
  });
}

function savePose() {
  const data = sliders.map(s => parseInt(s.value));
  fetch("save_pose.php", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ motors: data })
  })
  .then(res => res.text())
  .then(data => {
    console.log(data);  // اختياري
    loadTable();
  });
}

function runPose() {
  fetch("get_run_pose.php")
    .then(res => res.json())
    .then(data => {
      if (data.length === 6) {
        sliders.forEach((s, i) => {
          s.value = data[i];
          s.nextSibling.textContent = data[i];
        });
      }
    });
}

function load(index) {
  fetch("get_run_pose.php?all=1")
    .then(res => res.json())
    .then(data => {
      if (data[index]) {
        sliders.forEach((s, i) => {
          s.value = data[index][i];
          s.nextSibling.textContent = data[index][i];
        });
      }
    });
}

function remove(index) {
  fetch("delete_pose.php", {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ index: index })
  })
  .then(() => loadTable());
}

function loadTable() {
  fetch("get_run_pose.php?all=1")
    .then(res => res.json())
    .then(rows => {
      let tbody = document.querySelector("#poseTable tbody");
      tbody.innerHTML = "";
      rows.forEach((row, i) => {
        let tr = document.createElement("tr");
        tr.innerHTML = `<td>${i + 1}</td>` +
          row.map(val => `<td>${val}</td>`).join("") +
          `<td><button onclick="load(${i})">Load</button>
               <button onclick="remove(${i})">Remove</button></td>`;
        tbody.appendChild(tr);
      });
    });
}

window.onload = loadTable;
