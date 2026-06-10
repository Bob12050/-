# File Map

## 主要ファイル

| ファイル | 役割 | 変更頻度 |
|---|---|---|
| `index.html` | 画面構造と読み込み順 | 低 |
| `css/style.css` | UIデザイン、スマホ表示 | 中 |
| `js/core/config.js` | バージョン、セーブキー、最大Lv、タブ | 中 |
| `js/data/elements.js` | 属性と相性 | 低 |
| `js/data/commands.js` | 基本技 | 中 |
| `js/data/commands-extra.js` | 追加技 | 高 |
| `js/data/monsters/monster-lines-core.js` | 基本5進化ライン | 中 |
| `js/data/monsters/monster-lines-wave-01.js` | 追加第1弾の5進化ライン | 中 |
| `js/data/monsters/monster-standalone.js` | 単独・仮置きモンスター | 中 |
| `js/data/monsters/monster-legacy.js` | 旧ボス互換枠 | 低 |
| `js/data/monsters/monster-taxonomy.js` | 進化ライン台帳・表示順 | 高 |
| `js/data/stages/stage-main.js` | 章・敵・カード化候補 | 高 |
| `js/data/index.js` | データ集約 | 低 |
| `js/dev/data-validator.js` | データ検証 | 中 |
| `js/game.js` | 現在のゲーム本体 | 中 |

## モンスター追加時の基本

- 新しい進化ラインを増やす場合は `monster-lines-wave-02.js` を作る。
- 追加した進化ラインは `monster-taxonomy.js` に登録する。
- 単独枠を進化ライン化する場合も、元のIDは進化前として残す。
- 新しいステージ群を別章として分ける場合は `stage-chapter-02.js` を作る。
- `index.html` に読み込み順を追加する。
- `tools/build-standalone.py` の `scripts` にも追加する。
