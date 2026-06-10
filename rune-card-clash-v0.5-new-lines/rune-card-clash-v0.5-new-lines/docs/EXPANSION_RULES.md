# EXPANSION_RULES

## 基本方針

このゲームは大規模拡張を前提に、モンスターを「進化ライン単位」で追加します。

## モンスター追加ルール

1. できるだけ `進化元 → 中間進化 → 最終進化` の3体セットで追加する
2. IDは lower_snake_case にする
3. 既存IDは変更しない
4. 第1章には進化前だけを出す
5. 中間進化は第2章以降、最終進化は第8章以降を目安にする
6. 新規追加は `monster-wave-XX.js` に分ける

## ファイル分割ルール

- 基礎モンスター: `monster-core.js`
- 追加第1弾: `monster-wave-01.js`
- 追加第2弾以降: `monster-wave-02.js` のように増やす
- 追加技: `commands-extra.js` または `commands-wave-XX.js`

## セーブ互換ルール

- 既存の monster id を削除・改名しない
- 既存カードを弱体化しすぎない
- SAVE_KEYは不用意に変えない
- セーブ形式を変える場合は `SAVE_SCHEMA.md` を更新する
