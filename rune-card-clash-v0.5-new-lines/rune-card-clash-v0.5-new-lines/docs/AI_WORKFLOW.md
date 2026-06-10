# AI Workflow

Claude / ChatGPT / Codex に改修を依頼するときの指示例です。

## 基本指示

```text
このプロジェクトは Rune Card Clash v0.5 です。
ビルドなし、GitHub Pagesで動く静的HTML/CSS/JSゲームです。
ES Modulesやnpmは使わず、既存の window.RCC / window.RCC_DATA 構成を維持してください。
セーブ互換を壊さないでください。
大きな機能追加では docs/SAVE_SCHEMA.md と docs/CHANGELOG.md も更新してください。
```

## 進化ライン追加依頼

```text
js/data/monsters/ に新規ファイル monster-newline.js を追加し、1系統3段階の進化ラインを追加してください。
IDは lower_snake_case。
各モンスターは name, icon, element, rarity, family, form, role, hp, atk, def, spd, reel を持たせてください。
進化元には evolvesTo と evolveLevel を入れてください。
中間進化には evolvesFrom, evolvesTo, evolveLevel を入れてください。
最終進化には evolvesFrom を入れてください。
既存の COMMANDS に存在しない技IDは使わないでください。
index.html に新規ファイルの script 読み込みも追加してください。
```

## ステージ追加依頼

```text
js/data/stages/ に新規ファイル stage-chapter2.js を追加し、ステージを4つ追加してください。
既存または追加済みモンスターIDのみ参照してください。
unlock, exp, boss, enemies, pool, desc を必ず設定してください。
```

## バトル・進化改修依頼

```text
game.js 内の進化処理またはバトル処理を変更してください。
ただしデータ定義ファイルは必要がない限り変更しないでください。
セーブデータ形式を変える場合は schemaVersion を上げ、既存セーブからの移行処理を入れてください。
```
