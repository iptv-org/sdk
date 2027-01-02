# Class: Feed

Defined in: [models/feed.ts:7](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L7)

## Constructors

### Constructor

```ts
new Feed(data: FeedData): Feed;
```

Defined in: [models/feed.ts:25](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L25)

#### Parameters

##### data

[`FeedData`](../../Types/type-aliases/FeedData.md)

#### Returns

`Feed`

## Properties

### channel

```ts
channel: string;
```

Defined in: [models/feed.ts:9](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L9)

Channel ID

***

### id

```ts
id: string;
```

Defined in: [models/feed.ts:11](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L11)

Unique feed ID

***

### is\_main

```ts
is_main: boolean;
```

Defined in: [models/feed.ts:15](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L15)

Indicates if this feed is the main for the channel

***

### broadcast\_area

```ts
broadcast_area: string[];
```

Defined in: [models/feed.ts:17](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L17)

List of codes describing the broadcasting area (`r/<region_code>`, `c/<country_code>`, `s/<subdivision_code>`, `ct/<city_code>`)

***

### languages

```ts
languages: string[];
```

Defined in: [models/feed.ts:19](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L19)

List of language codes in which the feed is broadcast

***

### timezones

```ts
timezones: string[];
```

Defined in: [models/feed.ts:21](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L21)

List of timezone IDs in which the feed is broadcast

***

### format

```ts
format: string;
```

Defined in: [models/feed.ts:23](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L23)

Video format of the feed

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/feed.ts:36](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L36)

##### Returns

`string`

## Methods

### getStreamId()

```ts
getStreamId(): string;
```

Defined in: [models/feed.ts:43](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L43)

#### Returns

`string`

Stream ID for the feed

***

### getFullName()

```ts
getFullName(): string;
```

Defined in: [models/feed.ts:48](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L48)

#### Returns

`string`

Full name of the feed

***

### getChannel()

```ts
getChannel(): Channel | undefined;
```

Defined in: [models/feed.ts:56](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L56)

#### Returns

[`Channel`](Channel.md) \| `undefined`

Channel associated with the feed

***

### getStreams()

```ts
getStreams(): Collection<Stream>;
```

Defined in: [models/feed.ts:61](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L61)

#### Returns

`Collection`\<[`Stream`](Stream.md)\>

List of streams for the feed

***

### getGuides()

```ts
getGuides(): Collection<Guide>;
```

Defined in: [models/feed.ts:73](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L73)

#### Returns

`Collection`\<[`Guide`](Guide.md)\>

List of guides for the feed

***

### getLanguages()

```ts
getLanguages(): Collection<Language>;
```

Defined in: [models/feed.ts:85](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L85)

#### Returns

`Collection`\<[`Language`](Language.md)\>

List of languages in which the feed is broadcast

***

### getTimezones()

```ts
getTimezones(): Collection<Timezone>;
```

Defined in: [models/feed.ts:96](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L96)

#### Returns

`Collection`\<[`Timezone`](Timezone.md)\>

List of timezones in which the feed is broadcast

***

### getBroadcastArea()

```ts
getBroadcastArea(): BroadcastArea;
```

Defined in: [models/feed.ts:108](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L108)

#### Returns

[`BroadcastArea`](BroadcastArea.md)

Broadcast area of the feed

***

### getBroadcastAreaCodes()

```ts
getBroadcastAreaCodes(): Collection<string>;
```

Defined in: [models/feed.ts:113](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L113)

#### Returns

`Collection`\<`string`\>

List of broadcast area codes of the feed

***

### getBroadcastAreaLocations()

```ts
getBroadcastAreaLocations(): Collection<BroadcastAreaLocation>;
```

Defined in: [models/feed.ts:118](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L118)

#### Returns

`Collection`\<[`BroadcastAreaLocation`](BroadcastAreaLocation.md)\>

List of broadcast area locations of the feed

***

### getLogos()

```ts
getLogos(): Collection<Logo>;
```

Defined in: [models/feed.ts:123](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L123)

#### Returns

`Collection`\<[`Logo`](Logo.md)\>

List of logos for the feed

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/feed.ts:128](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L128)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): FeedData;
```

Defined in: [models/feed.ts:133](https://github.com/iptv-org/sdk/blob/master/src/models/feed.ts#L133)

#### Returns

[`FeedData`](../../Types/type-aliases/FeedData.md)

JS object with all data
