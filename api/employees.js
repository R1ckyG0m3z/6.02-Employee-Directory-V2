import express from "express";
const router = express.Router();
export default router;

// import functions from db/employees.js
import employees, {
  addEmployee,
  getEmployeeById,
  getRandomEmployee,
} from "#db/employees";

// Add middleware to parse JSON request bodies
router.get("/", (req, res) => {
  res.send(employees);
});

//add a new employee
router.post("/", (req, res) => {
  if (!req.body) return res.status(400).send("Request must have a body.");

  const { name } = req.body;
  if (!name) return res.status(400).send("Name is required.");

  const employee = addEmployee(name);
  res.status(201).send(employee);
});

// create route for /random before id: "Noted from 1st workshop"
router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

//get employee by id
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const employee = getEmployeeById(+id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
