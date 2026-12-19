# Class: Region

Defined in: [models/region.ts:6](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L6)

## Constructors

### Constructor

```ts
new Region(data: RegionData): Region;
```

Defined in: [models/region.ts:14](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L14)

#### Parameters

##### data

[`RegionData`](../../Types/type-aliases/RegionData.md)

#### Returns

`Region`

## Properties

### code

```ts
code: string;
```

Defined in: [models/region.ts:8](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L8)

Code of the region

***

### countries

```ts
countries: string[];
```

Defined in: [models/region.ts:12](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L12)

List of countries in the region

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/region.ts:20](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L20)

##### Returns

`string`

## Methods

### getRegions()

```ts
getRegions(): Collection<Region>;
```

Defined in: [models/region.ts:27](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L27)

#### Returns

`Collection`\<`Region`\>

List of regions related to the region

***

### getCountries()

```ts
getCountries(): Collection<Country>;
```

Defined in: [models/region.ts:37](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L37)

#### Returns

`Collection`\<[`Country`](Country.md)\>

List of country of the region

***

### getSubdivisions()

```ts
getSubdivisions(): Collection<Subdivision>;
```

Defined in: [models/region.ts:48](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L48)

#### Returns

`Collection`\<[`Subdivision`](Subdivision.md)\>

List of subdivisions of the region

***

### getCities()

```ts
getCities(): Collection<City>;
```

Defined in: [models/region.ts:58](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L58)

#### Returns

`Collection`\<[`City`](City.md)\>

List of cities of the region

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/region.ts:68](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L68)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): RegionData;
```

Defined in: [models/region.ts:73](https://github.com/iptv-org/sdk/blob/master/src/models/region.ts#L73)

#### Returns

[`RegionData`](../../Types/type-aliases/RegionData.md)

JS object with all data
