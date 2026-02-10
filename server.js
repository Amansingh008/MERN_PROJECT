import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let complaints = [];
let idCounter = 1;

app.get("/complaints", (req, res) => {
  res.json(complaints);
});

app.get("/complaints/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  res.json(complaint);
});

app.post("/complaints", (req, res) => {
  const { name, email, title, description } = req.body;

  if (!name || !email || !title || !description) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newComplaint = {
    id: idCounter++,
    name,
    email,
    title,
    description,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  complaints.push(newComplaint);

  res.status(201).json(newComplaint);
});

app.put("/complaints/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  complaint.status = status;

  res.json(complaint);
});


app.delete("/complaints/:id", (req, res) => {
  const id = parseInt(req.params.id);

  complaints = complaints.filter(c => c.id !== id);

  res.json({ message: "Complaint deleted" });
});

app.get("/stats", (req, res) => {

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "pending").length;
  const resolved = complaints.filter(c => c.status === "resolved").length;
  const rejected = complaints.filter(c => c.status === "rejected").length;

  res.json({
    total,
    pending,
    resolved,
    rejected
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
