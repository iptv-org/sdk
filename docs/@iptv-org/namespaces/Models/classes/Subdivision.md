# Class: Subdivision

Defined in: [models/subdivision.ts:6](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L6)

## Constructors

### Constructor

```ts
new Subdivision(data: SubdivisionData): Subdivision;
```

Defined in: [models/subdivision.ts:16](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L16)

#### Parameters

##### data

[`SubdivisionData`](../../Types/type-aliases/SubdivisionData.md)

#### Returns

`Subdivision`

## Properties

### country

```ts
country: string;
```

Defined in: [models/subdivision.ts:8](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L8)

[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country

***

### code

```ts
code: string;
```

Defined in: [models/subdivision.ts:12](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L12)

[ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) code of the subdivision

***

### parent

```ts
parent: string | null;
```

Defined in: [models/subdivision.ts:14](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L14)

[ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) code of the parent subdivision

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/subdivision.ts:23](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L23)

##### Returns

`string`

## Methods

### getCountry()

```ts
getCountry(): Country | undefined;
```

Defined in: [models/subdivision.ts:30](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L30)

#### Returns

[`Country`](Country.md) \| `undefined`

Country in which the subdivision is located

***

### getParent()

```ts
getParent(): Subdivision | undefined;
```

Defined in: [models/subdivision.ts:35](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L35)

#### Returns

`Subdivision` \| `undefined`

Parent subdivision

***

### getCities()

```ts
getCities(): Collection<City>;
```

Defined in: [models/subdivision.ts:42](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L42)

#### Returns

`Collection`\<[`City`](City.md)\>

List of cities in which the subdivision is located

***

### getRegions()

```ts
getRegions(): Collection<Region>;
```

Defined in: [models/subdivision.ts:47](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L47)

#### Returns

`Collection`\<[`Region`](Region.md)\>

List of regions in which the city is located

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/subdivision.ts:55](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L55)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): SubdivisionData;
```

Defined in: [models/subdivision.ts:60](https://github.com/iptv-org/sdk/blob/master/src/models/subdivision.ts#L60)

#### Returns

[`SubdivisionData`](../../Types/type-aliases/SubdivisionData.md)

JS object with all data
