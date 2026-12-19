# Class: Locale

Defined in: [models/locale.ts:6](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L6)

## Constructors

### Constructor

```ts
new Locale(data: LocaleData): Locale;
```

Defined in: [models/locale.ts:20](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L20)

#### Parameters

##### data

[`LocaleData`](../../Types/type-aliases/LocaleData.md)

#### Returns

`Locale`

## Properties

### code

```ts
code: string;
```

Defined in: [models/locale.ts:8](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L8)

[BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) code of the locale

***

### language

```ts
language: string;
```

Defined in: [models/locale.ts:12](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L12)

[ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) code of the language

***

### country

```ts
country: string | null;
```

Defined in: [models/locale.ts:14](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L14)

[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country

***

### script

```ts
script: string | null;
```

Defined in: [models/locale.ts:16](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L16)

[ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code of the writing script

***

### namespaces

```ts
namespaces: string[];
```

Defined in: [models/locale.ts:18](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L18)

List of available translation namespaces

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/locale.ts:29](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L29)

##### Returns

`string`

## Methods

### getNamespaces()

```ts
getNamespaces(): Collection<LocaleNamespace>;
```

Defined in: [models/locale.ts:36](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L36)

#### Returns

`Collection`\<[`LocaleNamespace`](LocaleNamespace.md)\>

List of loaded translation namespaces for the locale

***

### getResources()

```ts
getResources(): Record<string, Record<string, string>>;
```

Defined in: [models/locale.ts:43](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L43)

#### Returns

`Record`\<`string`, `Record`\<`string`, `string`\>\>

Translation strings grouped by namespace

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/locale.ts:53](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L53)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): LocaleData;
```

Defined in: [models/locale.ts:58](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L58)

#### Returns

[`LocaleData`](../../Types/type-aliases/LocaleData.md)

JS object with all data
