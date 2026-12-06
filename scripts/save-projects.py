#!/usr/bin/env python3
"""Save the public repo list the site falls back to when GitHub is unavailable.

    python3 scripts/save-projects.py

Run it after adding a public repo. Writes server/savedProjects.json.
"""
import json
import subprocess
from pathlib import Path

OWNER = "NarhAyiku"
OUTPUT = Path(__file__).resolve().parent.parent / "server/savedProjects.json"

raw = subprocess.run(
    ["gh", "api", f"users/{OWNER}/repos?sort=updated&per_page=100"],
    capture_output=True, text=True, check=True,
).stdout
projects = [
    {
        "id": repo["id"],
        "name": repo["name"],
        "description": repo["description"],
        "url": repo["html_url"],
        "language": repo["language"],
        "stars": repo["stargazers_count"],
        "updatedAt": repo["updated_at"],
        "topics": repo["topics"],
        "homepage": repo["homepage"] or None,
    }
    for repo in json.loads(raw)
]
OUTPUT.write_text(json.dumps(projects, indent=2, ensure_ascii=False) + "\n")
print(f"Saved {len(projects)} repos")
