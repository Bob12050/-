# Scaling Rules

## 100体規模まで増やすためのルール

### 1. 1ファイルに詰め込みすぎない

モンスターは30〜45体ごとにファイルを分けます。

```text
monster-core.js       初期ライン
monster-wave-01.js    追加ライン1
monster-wave-02.js    追加ライン2
monster-bosses.js     ボス専用
monster-special.js    イベント・レア枠
```

### 2. 進化ライン単位で増やす

基本は3段階です。

```text
form: 1 進化前
form: 2 中間進化
form: 3 最終進化
```

例外として、ボス・イベント・レア枠は `form: 1` の単独でも構いません。ただし `family` は必ず付けます。

### 3. 出現タイミング

- 第1章: 進化前のみ
- 第2〜7章: 中間進化まで
- 第8章以降: 最終進化をカード化候補に入れてよい
- 終盤章: 最終進化・ボス系を中心にする

### 4. IDを変えない

`mid` はセーブデータに保存されます。名前・ステータス・技は変更可能ですが、ID変更は原則禁止です。

### 5. game.jsの肥大化対策

次にロジックを増やす場合は、まず `js/systems/` に切り出す候補を決めます。

優先度:

1. `storage-system.js`
2. `progression-system.js`
3. `evolution-system.js`
4. `battle-system.js`
5. `reward-system.js`
