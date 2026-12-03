// Profile lookup and a Latest search with fetch (Node 18+).
const BASE = "https://api.twitterapi.io";
const KEY = process.env.TWITTERAPI_IO_API_KEY;
if (!KEY) throw new Error("set TWITTERAPI_IO_API_KEY first");

async function get(path: string, params: Record<string, string>) {
  const url = `${BASE}${path}?${new URLSearchParams(params)}`;
  const res = await fetch(url, { headers: { "x-api-key": KEY! } });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

async function main() {
  const profile = (await get("/twitter/user/info", { userName: "NASA" })).data;
  console.log(`@${profile.userName}: ${profile.followers.toLocaleString()} followers`);

  // Newest first. Pass next_cursor back as cursor to get the next page.
  const page = await get("/twitter/tweet/advanced_search", {
    query: "from:NASA -filter:replies",
    queryType: "Latest",
  });
  for (const tweet of page.tweets.slice(0, 5)) {
    console.log(tweet.createdAt, "|", tweet.text.slice(0, 80).replace(/\n/g, " "));
  }
  console.log("more pages:", page.has_next_page);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
