# Architecture

## 方針

Rune Card Clash は、GitHub Pagesでそのまま動く静的HTML/CSS/JSゲームです。npm、ビルド環境、サーバーは必須にしません。

ただし大規模拡張に備えて、以下の責務分離を守ります。

```text
index.html              画面の骨組み
css/style.css           見た目
js/core/                バージョン、定数、汎用ヘルパー
js/data/                モンスター・技・属性・ステージの定義
js/dev/                 データ検証
js/systems/             将来のゲームロジック分割先
js/ui/                  将来の画面描画分割先
assets/                 画像・音・背景
docs/                   設計・運用ルール
tools/                  単体HTML生成など
```

## 現在の実装状態

v0.4.1時点では、ゲーム処理とUI描画の多くは `js/game.js` に残しています。これは動作安定を優先したためです。

次の大きな整理では、以下の順に切り出します。

```text
1. storage-system.js       セーブ/ロード/正規化
2. progression-system.js   経験値・レベル・ステータス
3. evolution-system.js     進化判定・進化処理
4. reward-system.js        カード化・報酬処理
5. battle-system.js        戦闘処理
6. ui/screens/*.js         各画面の描画
```

## データ追加のルール

モンスターは `window.RCC.DATA_RAW.MONSTERS` に追加します。既存IDを変更するとセーブデータが壊れるため、名前変更は可能でもID変更は原則禁止です。

進化ラインは以下を必ずそろえます。

- `family`
- `form`
- `evolvesTo`
- `evolvesFrom`
- `evolveLevel`

## セーブ互換

セーブキーは `js/core/config.js` の `SAVE_KEY` で管理します。旧バージョンのデータを読み継ぐため、明確な移行処理なしに変更しません。


## v0.4.2 Monster Organization

モンスターは `MONSTERS` の単純な一覧だけでなく、`MONSTER_LINES` による台帳管理へ移行しました。ゲーム本体のカード・バトル処理は引き続き `MONSTERS` を参照し、図鑑や進化ライン表示は `MONSTER_LINES` の順序を優先します。
