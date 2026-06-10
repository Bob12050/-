# Save Schema

## v0.3.0

セーブキーは v0.2 互換のため変更しません。

```js
SAVE_KEY: 'rune-card-clash-save-v02'
SAVE_SCHEMA_VERSION: 2
```

## state

```js
{
  version: '0.3.0',
  schemaVersion: 2,
  gold: 0,
  wins: 0,
  evolutions: 0,
  unlockedStage: 1,
  owned: [],
  team: [],
  seen: [],
  defeatedBosses: []
}
```

## card

```js
{
  id: 'random_id',
  mid: 'monster_id',
  exp: 0,
  reel: ['miss','attack','attack','water','guard','miss'],
  obtainedAt: 0,
  evolvedCount: 0
}
```

## v0.3の互換方針

- v0.2系セーブを読み込む
- 既存カードIDを維持
- 旧モンスターIDを消さない
- 進化時もカードIDを維持
- 進化後は `mid` を進化先IDへ変更
- 進化後は `reel` を進化先の基礎リールへ更新
