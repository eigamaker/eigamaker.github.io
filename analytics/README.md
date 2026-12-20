# アクセス解析ベースの自動改善サイクル

GA4 と Search Console のデータをもとに、**分析 → 企画 → 実装 → レビュー → (任意で)マージ・公開** までを GitHub Actions 上の Claude が自動で回す仕組みです。

## 流れ

```
月曜・木曜 09:00 JST（約3.5日ごと）
 ├─ 1. データ取得   scripts/analytics/fetch-analytics.mjs
 │                  GA4: 直近7日 vs その前7日（ページ・流入・端末・言語・イベント）
 │                  Search Console: クエリ・ページ・表示回数・CTR・順位
 │                  → analytics/reports/<日付>.json / .md / latest.md
 ├─ 2. 分析・企画・実装（Claude）  analytics/PLAYBOOK.md に従う
 │                  過去の施策の効果判定 → 改善を最大2件選ぶ → サイトを編集
 │                  → audit-seo で検証 → analytics/experiments.md に記録
 ├─ 3. PR 作成      auto-improve/<日付> ブランチ、ラベル auto-improve
 ├─ 4. レビュー（別の Claude）  analytics/REVIEW.md に従う
 │                  NG なら 1 回だけ自動修正 → 再レビュー
 │                  結果は PR コメント + ラベル auto-approved / needs-human
 └─ 5. マージ・公開  変数 AUTO_MERGE=true のときだけ自動。それ以外は人がマージ
```

施策は `analytics/experiments.md` に `proposed → shipped → win / loss / inconclusive` と記録され、次のサイクル以降で前後比較して判定されます。同じ失敗施策は繰り返しません。

## 初期設定（1回だけ）

1. **Google Cloud でサービスアカウントを作る**
   - Google Cloud コンソールでプロジェクトを作り、「Google Analytics Data API」と「Google Search Console API」を有効化
   - サービスアカウントを作成し、JSON キーをダウンロード
2. **閲覧権限を付ける**
   - GA4: 管理 → プロパティのアクセス管理 → サービスアカウントのメールを「閲覧者」で追加
   - Search Console: 設定 → ユーザーと権限 → 同じメールを「制限付き」で追加
3. **GitHub に登録**（リポジトリの Settings → Secrets and variables → Actions）
   - Secrets
     - `GOOGLE_SERVICE_ACCOUNT_JSON`: JSON キーの中身をそのまま貼る
     - `CLAUDE_CODE_OAUTH_TOKEN`（Claude のサブスクリプションを使う場合。手元で `claude setup-token` を実行して作る）または `ANTHROPIC_API_KEY`
   - Variables
     - `GA4_PROPERTY_ID`: GA4 の数字のプロパティ ID（測定 ID の G-… ではありません）
     - `GSC_SITE_URL`: `sc-domain:profilecode.codes`（URL プレフィックス型なら `https://profilecode.codes/`）
     - `AUTO_MERGE`: 自動マージまで任せるなら `true`。最初は未設定（人がマージ）を推奨
     - `CLAUDE_MODEL`: 任意。未設定なら `claude-sonnet-5-5`
4. Settings → Actions → General → 「Allow GitHub Actions to create and approve pull requests」をオン
5. Actions タブ → 「Improvement cycle」→ 「Run workflow」で手動実行して動作確認

## 調整方法

- **何を改善させるか**: `analytics/PLAYBOOK.md` の Goal・候補・禁止事項を編集
- **レビュー基準**: `analytics/REVIEW.md`
- **頻度**: `.github/workflows/improvement-cycle.yml` の `cron`（週1なら `0 0 * * 1`）
- **ローカルで試す**: `node scripts/analytics/fetch-analytics.mjs --sample`（ダミーデータでレポート生成）

## 補足

- Cloudflare Web Analytics も GraphQL API で取得できますが、GA4 のほうがイベント（診断開始・完了・アプリ誘導）まで見られるため、まず GA4 + Search Console にしています。必要になれば取得元を追加できます。
- 1 サイクルの変更は最大 10 ファイル程度・施策 2 件までに制限しています。認証・Supabase・法務ページ・ワークフロー自体は触らせません。
