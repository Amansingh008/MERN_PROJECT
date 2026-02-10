async function submitComplaint() {

  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;
  const title = document.getElementById("title")?.value;
  const description = document.getElementById("description")?.value;

  if (!name || !email || !title || !description) {
    alert("All fields are required!");
    return;
  }

  try {
    const response = await fetch("/complaints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, title, description })
    });

    const data = await response.json();

    document.getElementById("message").innerText =
      "Complaint submitted successfully! ID: " + data.id;

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

  } catch (error) {
    console.error(error);
  }
}

async function loadComplaints() {

  const list = document.getElementById("complaintsList");
  if (!list) return;

  try {
    const response = await fetch("/complaints");
    const complaints = await response.json();

    list.innerHTML = "";

    if (complaints.length === 0) {
      list.innerHTML = "<p style='color:white;'>No complaints yet.</p>";
      return;
    }

    complaints.forEach(c => {

      list.innerHTML += `
        <div class="complaint-card">
          <h4>ID: ${c.id} - ${c.title}</h4>
          <p><strong>Name:</strong> ${c.name}</p>
          <p><strong>Email:</strong> ${c.email}</p>
          <p>${c.description}</p>
          <p>
            Status:
            <span class="status-badge ${c.status}">
              ${c.status}
            </span>
          </p>

          <select onchange="updateStatus(${c.id}, this.value)">
            <option value="pending" ${c.status === "pending" ? "selected" : ""}>Pending</option>
            <option value="resolved" ${c.status === "resolved" ? "selected" : ""}>Resolved</option>
            <option value="rejected" ${c.status === "rejected" ? "selected" : ""}>Rejected</option>
          </select>

          <button onclick="deleteComplaint(${c.id})">Delete</button>
        </div>
      `;
    });

  } catch (error) {
    console.error(error);
  }
}

async function updateStatus(id, status) {

  try {
    await fetch(`/complaints/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });

    loadComplaints();
    loadStats();

  } catch (error) {
    console.error(error);
  }
}

async function deleteComplaint(id) {

  try {
    await fetch(`/complaints/${id}`, {
      method: "DELETE"
    });

    loadComplaints();
    loadStats();

  } catch (error) {
    console.error(error);
  }
}

async function loadStats() {

  const statsDiv = document.getElementById("stats");
  if (!statsDiv) return;

  try {
    const response = await fetch("/stats");
    const stats = await response.json();

    statsDiv.innerHTML = `
      <div class="stat-box">
        <h3>Total</h3>
        <p>${stats.total}</p>
      </div>

      <div class="stat-box">
        <h3>Pending</h3>
        <p>${stats.pending}</p>
      </div>

      <div class="stat-box">
        <h3>Resolved</h3>
        <p>${stats.resolved}</p>
      </div>

      <div class="stat-box">
        <h3>Rejected</h3>
        <p>${stats.rejected}</p>
      </div>
    `;

  } catch (error) {
    console.error(error);
  }
}

if (document.getElementById("complaintsList")) {
  loadComplaints();
  loadStats();
}
