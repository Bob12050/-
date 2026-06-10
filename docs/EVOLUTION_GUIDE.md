# Evolution Guide

## 基本方針

Rune Card Clash は今後、キャラクター数を「進化ライン」を軸に増やします。

推奨形式は以下です。

```text
進化元 → 中間進化 → 最終進化
```

1系統3体で管理すると、20系統で60体、50系統で150体まで拡張しやすくなります。

## 必須項目

進化元モンスターには以下を入れます。

```js
evolvesTo: 'next_monster_id',
evolveLevel: 10,
family: 'line_name',
form: 1
```

中間進化には以下を入れます。

```js
evolvesFrom: 'before_monster_id',
evolvesTo: 'next_monster_id',
evolveLevel: 24,
family: 'line_name',
form: 2
```

最終進化には以下を入れます。

```js
evolvesFrom: 'before_monster_id',
family: 'line_name',
form: 3
```

## v0.3時点の進化仕様

- 進化条件はレベルのみ
- 進化後もレベルは維持
- カードIDは維持
- チーム編成も維持
- 進化後は進化先モンスターの基礎リールへ更新
- 進化回数は `state.evolutions` に保存

## 今後の拡張候補

- 進化アイテム
- 特定ステージクリア条件
- レア進化分岐
- 進化後Lv1に戻す方式
- リールの一部引き継ぎ
- 合体・配合進化
