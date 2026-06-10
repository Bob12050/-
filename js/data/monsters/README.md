# monsters/

モンスターデータ置き場です。

## 現在の構成

- `monster-lines-core.js`: 基本5進化ライン
- `monster-lines-wave-01.js`: 追加第1弾の5進化ライン
- `monster-lines-wave-03.js`: v0.5で追加した完全新規5進化ライン
- `monster-standalone.js`: まだ進化ライン化していない単独枠
- `monster-legacy.js`: 旧バージョン互換のボス枠
- `monster-taxonomy.js`: 進化ライン台帳・表示順・グループ管理

## 次に追加するとき

`monster-lines-wave-04.js` を作り、3体1系統で追加してください。
作成後は `index.html` と `tools/build-standalone.py` に読み込みを追加します。
