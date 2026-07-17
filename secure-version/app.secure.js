import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET must be supplied through an environment variable");
}

app.set("view engine", "ejs");
app.set("views", path.join(projectRoot, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(projectRoot, "public")));

const users = [
  { id: 1, username: "adarsh", role: "student" },
  { id: 2, username: "trainer", role: "admin" },
  { id: 3, username: "student", role: "student" }
];

app.get("/", (req, res) => res.render("index", { title: "Secured DevSecOps Lab" }));

app.get("/users", (req, res) => {
  const username = String(req.query.username || "").trim();
  const query = "SELECT * FROM users WHERE username = ?"; // parameterized-query concept
  const results = users.filter((user) => user.username === username);
  res.render("users", { username, query, results });
});

app.post("/calculate", (req, res) => {
  const expression = String(req.body.expression || "").trim();
  const allowed = /^[0-9+\-*/().\s]+$/;
  let result = "Rejected: only arithmetic characters are allowed.";

  if (allowed.test(expression)) {
    // Classroom simplification: do not use eval. Parse two-number operations only.
    const match = expression.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (match) {
      const left = Number(match[1]);
      const right = Number(match[3]);
      const op = match[2];
      if (op === "+") result = left + right;
      if (op === "-") result = left - right;
      if (op === "*") result = left * right;
      if (op === "/") result = right === 0 ? "Cannot divide by zero" : left / right;
    } else {
      result = "Enter a simple expression such as 10 + 20.";
    }
  }
  res.render("result", { heading: "Calculator Result", input: expression, result });
});

app.post("/lookup", (req, res) => {
  const host = String(req.body.host || "").trim();
  const safeHost = /^[a-zA-Z0-9.-]+$/;
  const result = safeHost.test(host)
    ? `Validated host: ${host}. Command execution is disabled in the secure version.`
    : "Rejected invalid hostname.";
  res.render("result", { heading: "Safe Network Lookup", input: host, result });
});

function requireAdmin(req, res, next) {
  // Demo-only authentication: use header x-demo-role: admin.
  if (req.get("x-demo-role") !== "admin") return res.status(403).send("Forbidden");
  next();
}

app.get("/admin", requireAdmin, (req, res) => {
  res.render("admin", { users, jwtPreview: "Loaded securely from environment" });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Secure lab running at http://localhost:3000");
});
