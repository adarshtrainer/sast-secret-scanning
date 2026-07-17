# 45–60 Minute Trainer Flow

1. Show the UI and explain that SAST reads code without running it.
2. Demonstrate `/users?username=adarsh`.
3. Enter `' OR '1'='1` and show all simulated records.
4. Open `/admin` and show missing authorization.
5. Run Semgrep with `semgrep.yml`.
6. Map every finding to file, line, severity, risk, and fix.
7. Initialize Git and commit the fake `.env`.
8. Run Gitleaks and TruffleHog.
9. Copy `.gitignore.fixed` to `.gitignore`, remove `.env` from the Git index, and commit.
10. Explain that `.gitignore` prevents future commits but does not erase Git history.
11. Stop the vulnerable app and run the secure version.
12. Re-run Semgrep against `secure-version/` and compare results.
