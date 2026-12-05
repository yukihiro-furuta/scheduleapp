# テストデータ 10件（月・ステータスを分散）
events_data = [
  # 2026-10
  { id: "a1000000-0000-0000-0000-000000000001", title: "10月 プロジェクト計画",    description: "第4四半期の計画策定",              start_date: "2026-10-05", end_date: "2026-10-07", start_time: "10:00", end_time: "12:00", status: "planned",     category: "work" },
  { id: "a1000000-0000-0000-0000-000000000002", title: "10月 スプリントレビュー",  description: nil,                               start_date: "2026-10-28", end_date: nil,          start_time: "15:00", end_time: "16:00", status: "completed",   category: "work" },
  # 2026-11
  { id: "a1000000-0000-0000-0000-000000000003", title: "11月 要件定義ミーティング", description: "バックエンドAPI設計の確認",         start_date: "2026-11-10", end_date: "2026-11-10", start_time: "13:00", end_time: "14:30", status: "planned",     category: "work" },
  { id: "a1000000-0000-0000-0000-000000000004", title: "11月 バックエンド実装",    description: "EventエンティティとCRUD APIの実装", start_date: "2026-11-15", end_date: "2026-11-25", start_time: nil,     end_time: nil,     status: "in_progress", category: "work" },
  { id: "a1000000-0000-0000-0000-000000000005", title: "11月 環境構築",           description: "Docker + MySQL + Rails の環境整備",  start_date: "2026-11-01", end_date: "2026-11-10", start_time: nil,     end_time: nil,     status: "completed",   category: "work" },
  # 2026-12
  { id: "a1000000-0000-0000-0000-000000000006", title: "12月 フロントエンド実装",  description: "Next.js + TypeScript のUI構築",     start_date: "2026-12-01", end_date: "2026-12-20", start_time: nil,     end_time: nil,     status: "planned",     category: "work" },
  { id: "a1000000-0000-0000-0000-000000000007", title: "12月 API結合テスト",       description: "フロントエンドとバックエンドの結合確認", start_date: "2026-12-15", end_date: "2026-12-19", start_time: "10:00", end_time: "17:00", status: "planned",     category: "work" },
  { id: "a1000000-0000-0000-0000-000000000008", title: "12月 コードレビュー",      description: "バックエンド全体のコードレビュー",    start_date: "2026-12-10", end_date: nil,          start_time: "14:00", end_time: "15:00", status: "in_progress", category: "work" },
  # 2027-01
  { id: "a1000000-0000-0000-0000-000000000009", title: "1月 リリース準備",        description: "本番環境セットアップと最終確認",       start_date: "2027-01-05", end_date: "2027-01-10", start_time: nil,     end_time: nil,     status: "in_progress", category: "work" },
  { id: "a1000000-0000-0000-0000-000000000010", title: "1月 リリース完了",        description: "v1.0 本番リリース",                   start_date: "2027-01-15", end_date: "2027-01-15", start_time: "10:00", end_time: "11:00", status: "completed",   category: "work" },
]

events_data.each do |data|
  Event.find_or_create_by(id: data[:id]) do |e|
    e.assign_attributes(data)
  end
end

puts "#{Event.count} events seeded."
