# workerd Rpc.Serializable Type Bug Reproduction

Minimal reproduction of a type error in `Rpc.Serializable<T>` when using `WorkflowStep.do()` with a Durable Object stub.

## The Problem

When calling a DO method inside `step.do()`, TypeScript errors on symbol keys:

```
Type '{ state: string; } & Disposable' is not assignable to type 'Serializable<...>'.
  Types of property '[Symbol.dispose]' are incompatible.
    Type '() => void' is not assignable to type 'never'.
```

The original `Serializable` mapped type maps symbol keys to `never` values instead of filtering them out:

```typescript
{
  [K in keyof T]: K extends number | string ? Serializable<T[K]> : never;
}
```

## The Fix

Use key remapping with `as` clause to filter keys instead:

```typescript
{
  [K in keyof T as K extends string | number ? K : never]: Serializable<T[K]>;
}
```

## Reproduce

```bash
npm install
npx wrangler types
npm run check
```
