# Rune Card Clash v0.5 New Evolution Lines

オレカバトルそのもののコピーではなく、カード収集・3体編成・コマンドリール・進化ラインを持つオリジナルのブラウザゲーム試作です。

## v0.5の目的

v0.4.4でステージ・レア度・カード化率を整えたため、今回は完全新規の進化ラインを追加しました。新属性はまだ増やさず、既存の6属性内で5系統15体を追加しています。

## 遊び方

`index.html` をブラウザで開くと遊べます。GitHub Pagesにもそのまま配置できます。

## v0.5の主な変更

- 新規5系統15体を追加
- 合計60体規模に拡張
- 第18章までステージを追加
- `monster-lines-wave-03.js` を追加
- 新技を `commands-extra.js` に追加
- 進化ライン台帳 `monster-taxonomy.js` に wave_03 を登録
- v0.4.4のカード化率・序盤進化段階ルールを維持
- セーブキー互換を維持

## v0.5時点の規模

- 進化ライン: 19系統 / 57体
- 単独枠: 0体
- 旧ボス互換枠: 3体
- 合計: 60体
- ステージ: 18章

## v0.5で追加した進化ライン

| 系統 | 属性 | 役割 | 進化ライン |
|---|---:|---:|---|
| 甲殻系 | 水 | 防御 | カニリン → シェルクラブ → キングクラブ |
| 雷獣系 | 風 | 速度 | スパークラット → ボルトフェレット → テンペストビースト |
| 毒茸系 | 闇 | 魔法 | ポイズンマッシュ → マイコメイジ → ベノムロード |
| 機兵系 | 光 | 攻防 | ブロンズギア → ギアウォーカー → アークマシン |
| 砂竜系 | 土 | 攻防 | サンドリザード → デューンサウルス → グランサンドラ |

## 触る場所

- 基本進化ライン: `js/data/monsters/monster-lines-core.js`
- 追加進化ライン第1弾: `js/data/monsters/monster-lines-wave-01.js`
- 追加進化ライン第2弾: `js/data/monsters/monster-lines-wave-02.js`
- 追加進化ライン第3弾: `js/data/monsters/monster-lines-wave-03.js`
- 進化ライン台帳: `js/data/monsters/monster-taxonomy.js`
- 技追加: `js/data/commands-extra.js`
- ステージ調整: `js/data/stages/stage-main.js`
- レア度・カード化率: `js/core/config.js`
- データ検証: `js/dev/data-validator.js`

## 拡張時の原則

1. キャラは原則として「進化前・中間・最終」の3体1系統で追加する。
2. 追加したら `monster-taxonomy.js` の `MONSTER_LINES` に登録する。
3. 第1〜3章は進化前中心にする。
4. 最終進化のカード化候補は第8章以降を基本にする。
5. ボス候補のカード化率は通常より低くする。
6. 既存IDは安易に変更しない。セーブデータが壊れるため。
7. 画像は `assets/monsters/<monster_id>.png` を基本にする。

詳しくは `docs/BALANCE_V05.md` と `docs/MONSTER_ID_RULES.md` を確認してください。
