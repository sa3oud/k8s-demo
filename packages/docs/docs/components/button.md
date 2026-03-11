---
sidebar_position: 1
---

# Button

Primary interactive element. Variants map to connection types.

## Variants

- `primary` — Coral accent, main CTA
- `secondary` — Elevated surface, secondary action
- `ghost` — Transparent, tertiary action
- `sage` — Sage green, tandem/collab actions
- `danger` — Outlined coral, destructive actions

## Sizes

`sm` / `md` / `lg`

## Props

| Prop | Type | Default |
|---|---|---|
| `variant` | `primary \| secondary \| ghost \| sage \| danger` | `primary` |
| `size` | `sm \| md \| lg` | `md` |
| `isLoading` | `boolean` | `false` |
| `fullWidth` | `boolean` | `false` |
| `leftIcon` | `ReactNode` | — |
| `rightIcon` | `ReactNode` | — |

## Usage
```tsx
<Button variant="primary">Connect ◈</Button>
<Button variant="sage" leftIcon="△">Learn together</Button>
<Button isLoading>Connecting...</Button>
```
