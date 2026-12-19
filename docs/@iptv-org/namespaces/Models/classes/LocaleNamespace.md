# Class: LocaleNamespace

Defined in: [models/localeNamespace.ts:4](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L4)

## Constructors

### Constructor

```ts
new LocaleNamespace(data: LocaleNamespaceData): LocaleNamespace;
```

Defined in: [models/localeNamespace.ts:12](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L12)

#### Parameters

##### data

[`LocaleNamespaceData`](../../Types/type-aliases/LocaleNamespaceData.md)

#### Returns

`LocaleNamespace`

## Properties

### locale

```ts
locale: string;
```

Defined in: [models/localeNamespace.ts:6](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L6)

Locale BCP 47 code

***

### name

```ts
name: string;
```

Defined in: [models/localeNamespace.ts:8](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L8)

Namespace name

***

### strings

```ts
strings: Dictionary<string>;
```

Defined in: [models/localeNamespace.ts:10](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L10)

Key-value dictionary of translated strings

## Methods

### getStrings()

```ts
getStrings(): Record<string, string>;
```

Defined in: [models/localeNamespace.ts:19](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L19)

#### Returns

`Record`\<`string`, `string`\>

JS object with all strings

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/localeNamespace.ts:24](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L24)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): LocaleNamespaceData;
```

Defined in: [models/localeNamespace.ts:29](https://github.com/iptv-org/sdk/blob/master/src/models/localeNamespace.ts#L29)

#### Returns

[`LocaleNamespaceData`](../../Types/type-aliases/LocaleNamespaceData.md)

JS object with all data
