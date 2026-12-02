import json
import os
import urllib.request
from datetime import datetime, timezone

OUT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "stats.json")

stats = {
    "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "github": {
        "login": "Anurag637",
        "public_repos": 36,
        "html_url": "https://github.com/Anurag637",
        "recent_repos": []
    },
    "leetcode": {
        "username": "Anurag637",
        "total": 145,
        "easy": 73,
        "medium": 64,
        "hard": 8,
        "ranking": 1245180
    }
}

try:
    req = urllib.request.Request(
        "https://api.github.com/users/Anurag637",
        headers={"User-Agent": "Anurag637-Portfolio-Sync"}
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        gh = json.loads(resp.read().decode("utf-8"))
        stats["github"]["public_repos"] = gh.get("public_repos", stats["github"]["public_repos"])
except Exception as exc:
    print("GitHub user fetch skipped:", exc)

try:
    req = urllib.request.Request(
        "https://api.github.com/users/Anurag637/repos?sort=updated&per_page=10",
        headers={"User-Agent": "Anurag637-Portfolio-Sync"}
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        repos = json.loads(resp.read().decode("utf-8"))
        stats["github"]["recent_repos"] = [
            {
                "name": r["name"],
                "language": r["language"],
                "stars": r["stargazers_count"],
                "url": r["html_url"],
                "updated_at": r["updated_at"][:10]
            }
            for r in repos
            if r["name"] != "Anurag637"
        ][:6]
except Exception as exc:
    print("GitHub repos fetch skipped:", exc)

try:
    query = """
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile { ranking }
        submitStats: submitStatsGlobal {
          acSubmissionNum { difficulty count }
        }
      }
    }
    """
    payload = json.dumps({"query": query, "variables": {"username": "Anurag637"}}).encode("utf-8")
    req = urllib.request.Request(
        "https://leetcode.com/graphql",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Referer": "https://leetcode.com/u/Anurag637/",
            "User-Agent": "Mozilla/5.0"
        },
        method="POST"
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        lc = json.loads(resp.read().decode("utf-8"))
        user = (lc.get("data") or {}).get("matchedUser")
        if user:
            ac = {x["difficulty"]: x["count"] for x in user["submitStats"]["acSubmissionNum"]}
            stats["leetcode"] = {
                "username": user["username"],
                "ranking": user["profile"]["ranking"],
                "total": ac.get("All", stats["leetcode"]["total"]),
                "easy": ac.get("Easy", stats["leetcode"]["easy"]),
                "medium": ac.get("Medium", stats["leetcode"]["medium"]),
                "hard": ac.get("Hard", stats["leetcode"]["hard"])
            }
except Exception as exc:
    print("LeetCode fetch skipped:", exc)

with open(OUT_PATH, "w", encoding="utf-8") as f:
    json.dump(stats, f, indent=2)
    f.write("\n")

print("Wrote verified stats to", OUT_PATH)
