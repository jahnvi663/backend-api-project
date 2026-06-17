const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Jahnvi" },
  { id: 2, name: "Rahul" }
];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Name is required"
    });
  }

  students.push({
    id: students.length + 1,
    name
  });

  res.status(201).json({
    message: "Student added successfully"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});