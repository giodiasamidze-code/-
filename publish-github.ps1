# Publish this folder to: https://github.com/giodiasamidze-code/geografia-guria
# Prerequisites: Git installed (https://git-scm.com/download/win), repo created on GitHub, auth configured.
# Run in PowerShell from this directory:  .\publish-github.ps1

$ErrorActionPreference = "Continue"
Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git was not found in PATH. Install Git for Windows, restart the terminal, then run this script again."
  exit 1
}

$origin = "https://github.com/giodiasamidze-code/geografia-guria.git"

if (-not (Test-Path .git)) {
  git init
}

git add .
git commit -m "Guria site: React, Vite, Tailwind, Framer Motion"
if (-not $?) {
  Write-Host "Note: commit skipped (no changes or nothing new to commit)."
}

git branch -M main

$existing = git remote get-url origin 2>$null
if ($existing) {
  git remote set-url origin $origin
  Write-Host "Updated remote origin -> $origin"
} else {
  git remote add origin $origin
  Write-Host "Added remote origin -> $origin"
}

Write-Host "Pushing to origin main ..."
git push -u origin main
if (-not $?) {
  Write-Host ""
  Write-Host "If push failed: sign in to GitHub (HTTPS credential or SSH), or create the empty repo first at:"
  Write-Host "  https://github.com/new  (name: geografia-guria, owner: giodiasamidze-code)"
  Write-Host "If the remote already has commits (e.g. README), run: git pull origin main --rebase  then push again."
  exit 1
}

Write-Host "Done. Repository: https://github.com/giodiasamidze-code/geografia-guria"
Write-Host ""
Write-Host "GitHub Pages (one-time): Repo Settings -> Pages -> Build and deployment -> Source: GitHub Actions."
Write-Host "After the workflow runs, the site will be at:"
Write-Host "  https://giodiasamidze-code.github.io/geografia-guria/"
