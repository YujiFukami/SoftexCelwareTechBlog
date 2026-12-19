"""見出しと段落だけの下書きを1件作る、いちばん小さな投稿スクリプト。

使い方: python post_draft_minimal.py [カバー画像のパス]
事前に環境変数 WIX_API_KEY、WIX_SITE_ID、WIX_MEMBER_ID を設定しておく。
"""
import os
import sys
import uuid

from retry_client import post_json
from upload_local_file import upload_local_file


def text_node(text):
    return {"type": "TEXT", "id": "", "textData": {"text": text, "decorations": []}}


def heading(text, level=2):
    return {
        "type": "HEADING",
        "id": uuid.uuid4().hex[:8],
        "headingData": {"level": level},
        "nodes": [text_node(text)],
    }


def paragraph(text):
    return {
        "type": "PARAGRAPH",
        "id": uuid.uuid4().hex[:8],
        "paragraphData": {},
        "nodes": [text_node(text)],
    }


def main():
    draft_post = {
        "title": "APIから作った下書き（テスト）",
        "memberId": os.environ["WIX_MEMBER_ID"],
        "excerpt": "Wix Blog REST APIの動作確認用の下書きです。",
        "richContent": {
            "nodes": [
                heading("はじめに"),
                paragraph("この記事はPythonスクリプトから下書きとして登録しました。"),
            ]
        },
    }

    if len(sys.argv) > 1:  # カバー画像を指定したときだけアップロードする
        image = upload_local_file(sys.argv[1])
        draft_post["heroImage"] = {"id": image["id"], "url": image["url"]}

    created = post_json(
        "https://www.wixapis.com/blog/v3/draft-posts",
        {"draftPost": draft_post, "publish": False, "fieldsets": ["URL"]},
    )
    draft = created["draftPost"]
    print("下書きを作りました:", draft["id"])
    url = draft.get("url") or {}  # 公開したときのURLの見本（base と path に分かれて返る）
    print("公開後のURL（予定）:", url.get("base", "") + url.get("path", ""))


if __name__ == "__main__":
    main()
