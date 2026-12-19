# Class: Country

Defined in: [models/country.ts:9](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L9)

## Constructors

### Constructor

```ts
new Country(data: CountryData): Country;
```

Defined in: [models/country.ts:19](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L19)

#### Parameters

##### data

[`CountryData`](../../Types/type-aliases/CountryData.md)

#### Returns

`Country`

## Properties

### code

```ts
code: string;
```

Defined in: [models/country.ts:13](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L13)

[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country

***

### languages

```ts
languages: string[];
```

Defined in: [models/country.ts:15](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L15)

List of official language [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) codes of the country

***

### flag

```ts
flag: string;
```

Defined in: [models/country.ts:17](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L17)

Country flag emoji

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/country.ts:26](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L26)

##### Returns

`string`

## Methods

### getLanguages()

```ts
getLanguages(): Collection<Language>;
```

Defined in: [models/country.ts:33](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L33)

#### Returns

`Collection`\<[`Language`](Language.md)\>

List of official languages of the country

***

### getChannels()

```ts
getChannels(): Collection<Channel>;
```

Defined in: [models/country.ts:46](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L46)

#### Returns

`Collection`\<[`Channel`](Channel.md)\>

List of channels broadcast from the country

***

### getRegions()

```ts
getRegions(): Collection<Region>;
```

Defined in: [models/country.ts:51](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L51)

#### Returns

`Collection`\<[`Region`](Region.md)\>

List of regions that include the country

***

### getSubdivisions()

```ts
getSubdivisions(): Collection<Subdivision>;
```

Defined in: [models/country.ts:56](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L56)

#### Returns

`Collection`\<[`Subdivision`](Subdivision.md)\>

List of subdivisions of the country

***

### getCities()

```ts
getCities(): Collection<City>;
```

Defined in: [models/country.ts:63](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L63)

#### Returns

`Collection`\<[`City`](City.md)\>

List of cities of the country

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/country.ts:68](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L68)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): CountryData;
```

Defined in: [models/country.ts:73](https://github.com/iptv-org/sdk/blob/master/src/models/country.ts#L73)

#### Returns

[`CountryData`](../../Types/type-aliases/CountryData.md)

JS object with all data
