import express from "express";
const app = express();
export default app;

// change employees import to use Router
import employeesRouter from "#api/employees";

// This tells Express to parse and read JSON request bodies
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

//app.use employees Router
app.use("/employees", employeesRouter);

// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry, something went wrong :(");
});
