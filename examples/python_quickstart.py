"""Profile lookup and a Latest search with the Python standard library."""
import json
import os
import urllib.parse
import urllib.request

BASE = "https://api.twitterapi.io"
KEY = os.environ["TWITTERAPI_IO_API_KEY"]


def get(path, **params):
    url = f"{BASE}{path}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"x-api-key": KEY})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


profile = get("/twitter/user/info", userName="NASA")["data"]
print(f"@{profile['userName']}: {profile['followers']:,} followers")

# Newest first. Pass next_cursor back as cursor to get the next page.
page = get("/twitter/tweet/advanced_search", query="from:NASA -filter:replies", queryType="Latest")
for tweet in page["tweets"][:5]:
    print(tweet["createdAt"], "|", tweet["text"][:80].replace("\n", " "))
print("more pages:", page["has_next_page"])
