# SAST and Secret-Scanning Node.js + EJS Lab

This project is intentionally vulnerable and must be used only in a local classroom lab.

## Start vulnerable UI

```bash
npm install
npm start
```

Open `http://SERVER-IP:3000` after allowing TCP 3000 only from your own IP.

## Semgrep

```bash
semgrep scan --config=semgrep.yml .
semgrep scan --config=p/javascript .
```

## Create Git history for Gitleaks/TruffleHog

```bash
git init
git config user.name "DevSecOps Trainer"
git config user.email "trainer@example.com"
git add .
git commit -m "Add intentionally vulnerable lab"
```

## Fix secrets

```bash
cp .gitignore.fixed .gitignore
git rm --cached .env
git add .gitignore
git commit -m "Remove secrets from current source"
```

Important: the secret remains in old Git history, which is why history scanners still report it. In a real incident, revoke/rotate the secret first, then clean history with an approved tool and force-push only after coordinating with the team.

## Run secure application

```bash
JWT_SECRET="local-training-secret" npm run secure
```
