import os
import time

import requests

# 実値は環境変数に入れておき、コードには書かない
API_KEY = os.environ["WIX_API_KEY"]
SITE_ID = os.environ["WIX_SITE_ID"]

RETRY_STATUS = {429, 502, 503, 504}


def headers():
    return {
        "Authorization": API_KEY,
        "wix-site-id": SITE_ID,
        "Content-Type": "application/json",
    }


def post_json(url, payload, retries=3):
    for index in range(retries):
        response = requests.post(url, json=payload, headers=headers(), timeout=30)
        if response.ok:
            return response.json() if response.content else {}

        should_retry = response.status_code in RETRY_STATUS and index < retries - 1
        if should_retry:
            time.sleep(1.5 * (index + 1))
            continue

        raise RuntimeError(f"{response.status_code}: {response.text}")
