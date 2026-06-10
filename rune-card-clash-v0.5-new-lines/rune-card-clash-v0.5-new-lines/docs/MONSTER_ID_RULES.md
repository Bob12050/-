# Monster ID Rules

## 基本

- IDは `lower_snake_case` にする。
- 一度公開したIDは変更しない。
- 日本語名は変更してもよいが、ID変更はセーブデータ破損につながる。
- 進化ラインの `family` は `monster-taxonomy.js` の `line.id` と一致させる。

## 推奨フォーマット

```js
monster_id:{
  name:'表示名',
  icon:'絵文字または仮アイコン',
  element:'fire',
  rarity:1,
  family:'line_id',
  familyName:'系統名',
  form:1,
  role:'攻撃',
  lineType:'wave_02',
  appearsFrom:13,
  evolvesTo:'next_monster_id',
  evolveLevel:14,
  hp:55,
  atk:20,
  def:8,
  spd:15,
  reel:['miss','attack','fire','focus','attack','miss']
}
```

## formの意味

| form | 意味 |
|---|---|
| 1 | 進化前 |
| 2 | 中間進化 |
| 3 | 最終進化 |

## lineTypeの意味

| lineType | 意味 |
|---|---|
| `core` | 初期から存在する基本系統 |
| `wave_01` | 追加第1弾の進化系統 |
| `wave_02` | 単独枠から進化ライン化した追加第2弾 |
| `wave_03` | 次回以降の完全新規追加系統 |
| `standalone` | まだ進化ライン化していない単独枠 |
| `legacy` | 旧バージョン互換枠 |

## 追加後に必ずやること

1. `js/data/monsters/monster-lines-wave-XX.js` に3体を追加。既存単独枠をライン化する場合は、既存IDを進化前として残す。
2. `js/data/monsters/monster-taxonomy.js` の `MONSTER_LINES` に登録。
3. `js/data/stages/stage-main.js` の敵・カード化候補に配置。
4. `docs/MONSTER_CATALOG.md` に追記。
5. `tools/build-standalone.py` の scripts に新規ファイルを追加。
6. `data-validator.js` の警告が出ないことを確認。
