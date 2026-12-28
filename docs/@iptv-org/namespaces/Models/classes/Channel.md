# Class: Channel

Defined in: [models/channel.ts:16](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L16)

## Constructors

### Constructor

```ts
new Channel(data: ChannelData): Channel;
```

Defined in: [models/channel.ts:42](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L42)

#### Parameters

##### data

[`ChannelData`](../../Types/type-aliases/ChannelData.md)

#### Returns

`Channel`

## Properties

### id

```ts
id: string;
```

Defined in: [models/channel.ts:18](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L18)

Unique channel ID

***

### alt\_names

```ts
alt_names: string[];
```

Defined in: [models/channel.ts:22](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L22)

List of alternative channel names

***

### network

```ts
network: string | null;
```

Defined in: [models/channel.ts:24](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L24)

Name of the network operating the channel

***

### owners

```ts
owners: string[];
```

Defined in: [models/channel.ts:26](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L26)

List of channel owners

***

### country

```ts
country: string;
```

Defined in: [models/channel.ts:28](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L28)

Country code from which the broadcast is transmitted ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2))

***

### categories

```ts
categories: string[];
```

Defined in: [models/channel.ts:30](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L30)

List of categories to which this channel belongs

***

### is\_nsfw

```ts
is_nsfw: boolean;
```

Defined in: [models/channel.ts:32](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L32)

Indicates whether the channel broadcasts adult content

***

### launched

```ts
launched: string | null;
```

Defined in: [models/channel.ts:34](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L34)

Launch date of the channel (`YYYY-MM-DD`)

***

### closed

```ts
closed: string | null;
```

Defined in: [models/channel.ts:36](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L36)

Date on which the channel closed (`YYYY-MM-DD`)

***

### replaced\_by

```ts
replaced_by: string | null;
```

Defined in: [models/channel.ts:38](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L38)

The ID of the channel that this channel was replaced by

***

### website

```ts
website: string | null;
```

Defined in: [models/channel.ts:40](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L40)

Official website URL

## Accessors

### name

#### Get Signature

```ts
get name(): string;
```

Defined in: [models/channel.ts:57](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L57)

##### Returns

`string`

## Methods

### isClosed()

```ts
isClosed(): boolean;
```

Defined in: [models/channel.ts:64](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L64)

#### Returns

`boolean`

`true` if the channel is marked as "closed"

***

### isBlocked()

```ts
isBlocked(): boolean;
```

Defined in: [models/channel.ts:69](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L69)

#### Returns

`boolean`

`true` if the channel is on the blocklist

***

### getCountry()

```ts
getCountry(): Country | undefined;
```

Defined in: [models/channel.ts:74](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L74)

#### Returns

[`Country`](Country.md) \| `undefined`

Country from which the channel is broadcasting

***

### getCategories()

```ts
getCategories(): Collection<Category>;
```

Defined in: [models/channel.ts:79](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L79)

#### Returns

`Collection`\<[`Category`](Category.md)\>

List of all categories of the channel

***

### getFeeds()

```ts
getFeeds(): Collection<Feed>;
```

Defined in: [models/channel.ts:90](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L90)

#### Returns

`Collection`\<[`Feed`](Feed.md)\>

List of all feeds of the channel

***

### getMainFeed()

```ts
getMainFeed(): Feed | undefined;
```

Defined in: [models/channel.ts:95](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L95)

#### Returns

[`Feed`](Feed.md) \| `undefined`

Main feed of the channel

***

### getBroadcastAreaCodes()

```ts
getBroadcastAreaCodes(): Collection<string>;
```

Defined in: [models/channel.ts:100](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L100)

#### Returns

`Collection`\<`string`\>

List of broadcast area codes of the channel

***

### getBroadcastAreaLocations()

```ts
getBroadcastAreaLocations(): Collection<BroadcastAreaLocation>;
```

Defined in: [models/channel.ts:110](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L110)

#### Returns

`Collection`\<[`BroadcastAreaLocation`](BroadcastAreaLocation.md)\>

List of broadcast area locations of the channel

***

### getLanguages()

```ts
getLanguages(): Collection<Language>;
```

Defined in: [models/channel.ts:120](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L120)

#### Returns

`Collection`\<[`Language`](Language.md)\>

List of all languages in which the channel is broadcast

***

### getTimezones()

```ts
getTimezones(): Collection<Timezone>;
```

Defined in: [models/channel.ts:130](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L130)

#### Returns

`Collection`\<[`Timezone`](Timezone.md)\>

List of all timezones in which the channel is broadcast

***

### getVideoFormats()

```ts
getVideoFormats(): Collection<string>;
```

Defined in: [models/channel.ts:140](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L140)

#### Returns

`Collection`\<`string`\>

List of all video formats in which the channel is broadcast

***

### getLogos()

```ts
getLogos(): Collection<Logo>;
```

Defined in: [models/channel.ts:150](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L150)

#### Returns

`Collection`\<[`Logo`](Logo.md)\>

List of all available logos for the channel

***

### getStreams()

```ts
getStreams(): Collection<Stream>;
```

Defined in: [models/channel.ts:155](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L155)

#### Returns

`Collection`\<[`Stream`](Stream.md)\>

List of all available streams for the channel

***

### getGuides()

```ts
getGuides(): Collection<Guide>;
```

Defined in: [models/channel.ts:160](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L160)

#### Returns

`Collection`\<[`Guide`](Guide.md)\>

List of all available guides for the channel

***

### getBlocklistRecords()

```ts
getBlocklistRecords(): Collection<BlocklistRecord>;
```

Defined in: [models/channel.ts:165](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L165)

#### Returns

`Collection`\<[`BlocklistRecord`](BlocklistRecord.md)\>

List of records in the blocklist associated with the channel

***

### getSearchable()

```ts
getSearchable(): ChannelSearchableData;
```

Defined in: [models/channel.ts:212](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L212)

#### Returns

[`ChannelSearchableData`](../../Types/type-aliases/ChannelSearchableData.md)

Data used to search for the channel

***

### toJSON()

```ts
toJSON(): string;
```

Defined in: [models/channel.ts:362](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L362)

#### Returns

`string`

JSON version of all data

***

### toObject()

```ts
toObject(): ChannelData;
```

Defined in: [models/channel.ts:367](https://github.com/iptv-org/sdk/blob/master/src/models/channel.ts#L367)

#### Returns

[`ChannelData`](../../Types/type-aliases/ChannelData.md)

JS object with all data
