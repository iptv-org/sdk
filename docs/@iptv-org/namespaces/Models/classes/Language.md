# Class: Language

Defined in: [models/language.ts:4](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L4)

## Constructors

### Constructor

```ts
new Language(data: LanguageData): Language;
```

Defined in: [models/language.ts:10](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L10)

#### Parameters

##### data

[`LanguageData`](../../Types/type-aliases/LanguageData.md)

#### Returns

`Language`

## Properties

### code

```ts
code: string;
```

Defined in: [models/language.ts:8](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L8)

[ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) code of the language

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/language.ts:15](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L15)

##### Returns

`string`

## Methods

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/language.ts:22](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L22)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): LanguageData;
```

Defined in: [models/language.ts:27](https://github.com/iptv-org/sdk/blob/master/src/models/language.ts#L27)

#### Returns

[`LanguageData`](../../Types/type-aliases/LanguageData.md)

JS object with all data
