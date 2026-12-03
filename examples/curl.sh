#!/bin/bash
# Profile lookup and a Latest search with cURL.
set -e
: "${TWITTERAPI_IO_API_KEY:?set TWITTERAPI_IO_API_KEY first}"
BASE=https://api.twitterapi.io

# 1. Profile
curl -s -G "$BASE/twitter/user/info" \
  -H "x-api-key: $TWITTERAPI_IO_API_KEY" \
  --data-urlencode "userName=NASA"
echo

# 2. Search (newest first). Pass next_cursor back as cursor for the next page.
curl -s -G "$BASE/twitter/tweet/advanced_search" \
  -H "x-api-key: $TWITTERAPI_IO_API_KEY" \
  --data-urlencode "query=from:NASA -filter:replies" \
  --data-urlencode "queryType=Latest"
echo
