#!/usr/bin/env bash
set -euo pipefail

# Usage: run from repository root: ./upload_to_github.sh
# This script initializes git (if needed), makes a safe commit while
# keeping local env files out of the repo, sets the remote, and pushes.

REMOTE_URL="https://github.com/AkanshtTiwary/CourseInstructor.git"
BRANCH="main"

echo "=== Upload helper: will initialize repo, commit, and push to ${REMOTE_URL} ==="

# ensure .gitignore contains .env
if ! grep -qxF ".env" .gitignore 2>/dev/null; then
  echo ".env" >> .gitignore
  echo "Added .env to .gitignore"
fi

# init repo if missing
if [ ! -d .git/.git ]; then
  echo "Initializing git repository..."
  git init
  git switch -c ${BRANCH} || git checkout -b ${BRANCH}
else
  echo "Git repository already initialized"
fi

# stage everything
git add .

# Unstage local env files so they are not committed
git reset -- backend/.env frontend/.env >/dev/null 2>&1 || true

# Mark env files assume-unchanged so future changes won't be accidentally committed
if git ls-files --error-unmatch backend/.env >/dev/null 2>&1; then
  git update-index --assume-unchanged backend/.env || true
fi
if git ls-files --error-unmatch frontend/.env >/dev/null 2>&1; then
  git update-index --assume-unchanged frontend/.env || true
fi

# Commit
if git rev-parse --verify HEAD >/dev/null 2>&1; then
  git commit --allow-empty -m "Update repository (env kept local)" || true
else
  git commit -m "Initial commit (env kept local)" || true
fi

# Add remote and push
if git remote | grep -q origin; then
  git remote set-url origin "${REMOTE_URL}"
else
  git remote add origin "${REMOTE_URL}"
fi

echo "About to push to origin/${BRANCH}. You may be prompted for credentials."

git push -u origin ${BRANCH}

echo "Push complete. If push failed due to authentication, authenticate locally (gh auth login or set up SSH/PAT) and re-run this script."
