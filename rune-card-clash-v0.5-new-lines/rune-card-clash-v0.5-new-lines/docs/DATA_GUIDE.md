# Data Guide

## ID命名ルール

IDはすべて `lower_snake_case` にします。

良い例:

```js
rune_pulu
pulu_knight
king_pulu
```

悪い例:

```js
RunePulu
pulu-knight
ぷるナイト
```

## モンスター追加形式

`js/data/monsters/monster-core.js` または新規ファイルに追加します。

```js
new_monster_id: {
  name: '表示名',
  icon: '🐺',
  element: 'wind',
  rarity: 2,
  family: 'wolf',
  form: 2,
  role: '速度',
  evolvesFrom: 'before_id',
  evolvesTo: 'next_id',
  evolveLevel: 26,
  hp: 70,
  atk: 23,
  def: 10,
  spd: 23,
  reel: ['miss','attack','wind','heavy','gale','focus']
}
```

## 進化項目

| 項目 | 意味 |
|---|---|
| `family` | 進化系統名 |
| `form` | 進化段階。1=初期、2=中間、3=最終 |
| `evolvesFrom` | 進化元ID |
| `evolvesTo` | 進化先ID |
| `evolveLevel` | 進化可能になるLv |
| `role` | 攻撃、耐久、速度、防御、魔法などの役割 |

## 技追加形式

`js/data/commands.js` に追加します。

```js
new_skill: {
  name: '新技名',
  type: 'damage',
  power: 1.4,
  element: 'fire',
  desc: '説明文'
}
```

現在の主な `type`:

- `miss`
- `damage`
- `buff`
- `heal`
- `guard`

## ステージ追加形式

`js/data/stages/stage-main.js` または新規ファイルに追加します。

```js
{
  id: 'new_chapter',
  name: '第8章 新ステージ',
  unlock: 7,
  exp: 100,
  boss: 'boss_monster_id',
  enemies: ['enemy1','enemy2','enemy3'],
  pool: ['drop1','drop2','drop3'],
  desc: '説明文'
}
```
