# Class: Category

Defined in: [models/category.ts:4](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L4)

## Constructors

### Constructor

```ts
new Category(data: CategoryData): Category;
```

Defined in: [models/category.ts:12](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L12)

#### Parameters

##### data

[`CategoryData`](../../Types/type-aliases/CategoryData.md)

#### Returns

`Category`

## Properties

### id

```ts
id: string;
```

Defined in: [models/category.ts:6](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L6)

Category ID

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/category.ts:18](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L18)

##### Returns

`string`

***

### description

#### Get Signature

```ts
get description(): string;
```

Defined in: [models/category.ts:24](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L24)

##### Returns

`string`

## Methods

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/category.ts:31](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L31)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): CategoryData;
```

Defined in: [models/category.ts:36](https://github.com/iptv-org/sdk/blob/master/src/models/category.ts#L36)

#### Returns

[`CategoryData`](../../Types/type-aliases/CategoryData.md)

JS object with all data
