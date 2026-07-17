import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { exec } from "child_process";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// INTENTIONALLY VULNERABLE: hardcoded secret for SAST demonstration.
const JWT_SECRET = "training-only-hardcoded-jwt-secret-12345";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const users = [
  { id: 1, username: "adarsh", role: "student" },
  { id: 2, username: "trainer", role: "admin" },
  { id: 3, username: "student", role: "student" }
];

app.get("/", (req, res) => {
  res.render("index", { title: "Vulnerable DevSecOps Lab" });
});

// Simulated SQL injection so students can see the effect without a database.
app.get("/users", (req, res) => {
  const username = req.query.username || "";
  const query = "SELECT * FROM users WHERE username='" + username + "'"; // vulnerable concatenation

  let results = users.filter((user) => user.username === username);
  if (username.toLowerCase().includes("' or '1'='1")) {
    results = users; // demonstrates what an injection could expose
  }

  res.render("users", { username, query, results });
});

// INTENTIONALLY VULNERABLE: eval with user-controlled input.
app.post("/calculate", (req, res) => {
  const expression = req.body.expression || "0";
  let result;
  try {
    result = eval(expression);
  } catch (error) {
    result = error.message;
  }
  res.render("result", { heading: "Calculator Result", input: expression, result });
});

// INTENTIONALLY VULNERABLE: command injection.
app.post("/lookup", (req, res) => {
  const host = req.body.host || "localhost";
  exec("ping -c 1 " + host, (error, stdout, stderr) => {
    res.render("result", {
      heading: "Network Lookup",
      input: host,
      result: stdout || stderr || error?.message || "No output"
    });
  });
});

// INTENTIONALLY VULNERABLE: no authentication/authorization.
app.get("/admin", (req, res) => {
  res.render("admin", { users, jwtPreview: JWT_SECRET });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Vulnerable lab running at http://localhost:3000");
});
