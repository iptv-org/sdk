# Class: Locale

Defined in: [models/locale.ts:3](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L3)

## Constructors

### Constructor

```ts
new Locale(data: LocaleData): Locale;
```

Defined in: [models/locale.ts:17](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L17)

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

Defined in: [models/locale.ts:5](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L5)

[BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) code of the locale

***

### name

```ts
name: string;
```

Defined in: [models/locale.ts:7](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L7)

Locale name

***

### language

```ts
language: string;
```

Defined in: [models/locale.ts:9](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L9)

[ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) code of the language

***

### country

```ts
country: string | null;
```

Defined in: [models/locale.ts:11](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L11)

[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country

***

### script

```ts
script: string | null;
```

Defined in: [models/locale.ts:13](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L13)

[ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code of the writing script

***

### namespaces

```ts
namespaces: string[];
```

Defined in: [models/locale.ts:15](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L15)

List of available translation namespaces

## Methods

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/locale.ts:27](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L27)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): LocaleData;
```

Defined in: [models/locale.ts:32](https://github.com/iptv-org/sdk/blob/master/src/models/locale.ts#L32)

#### Returns

[`LocaleData`](../../Types/type-aliases/LocaleData.md)

JS object with all data
