# Type Alias: Store

```ts
type Store = {
  blocklistRecordsGroupedByChannel: Dictionary<BlocklistRecord[]>;
  categoriesKeyById: Dictionary<Category>;
  channelsGroupedByCountry: Dictionary<Channel[]>;
  channelsKeyById: Dictionary<Channel>;
  citiesKeyByCode: Dictionary<City>;
  countriesKeyByCode: Dictionary<Country>;
  feedsGroupedByChannel: Dictionary<Feed[]>;
  feedsKeyByStreamId: Dictionary<Feed>;
  guidesGroupedByChannel: Dictionary<Guide[]>;
  guidesGroupedByStreamId: Dictionary<Guide[]>;
  languagesKeyByCode: Dictionary<Language>;
  localesKeyByCode: Dictionary<Locale>;
  logosGroupedByChannel: Dictionary<Logo[]>;
  logosGroupedByStreamId: Dictionary<Logo[]>;
  regionsKeyByCode: Dictionary<Region>;
  streamsGroupedByChannel: Dictionary<Stream[]>;
  streamsGroupedById: Dictionary<Stream[]>;
  subdivisionsKeyByCode: Dictionary<Subdivision>;
  timezonesKeyById: Dictionary<Timezone>;
  localeNamespacesGroupedByLocale: Dictionary<LocaleNamespace[]>;
  blocklist: Collection<BlocklistRecord>;
  categories: Collection<Category>;
  channels: Collection<Channel>;
  cities: Collection<City>;
  countries: Collection<Country>;
  feeds: Collection<Feed>;
  guides: Collection<Guide>;
  languages: Collection<Language>;
  locales: Collection<Locale>;
  logos: Collection<Logo>;
  regions: Collection<Region>;
  streams: Collection<Stream>;
  subdivisions: Collection<Subdivision>;
  timezones: Collection<Timezone>;
  localeNamespaces: Collection<LocaleNamespace>;
  i18n: i18n;
  locale: string;
};
```

Defined in: [types/store.d.ts:3](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L3)

## Properties

### blocklistRecordsGroupedByChannel

```ts
blocklistRecordsGroupedByChannel: Dictionary<BlocklistRecord[]>;
```

Defined in: [types/store.d.ts:4](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L4)

***

### categoriesKeyById

```ts
categoriesKeyById: Dictionary<Category>;
```

Defined in: [types/store.d.ts:5](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L5)

***

### channelsGroupedByCountry

```ts
channelsGroupedByCountry: Dictionary<Channel[]>;
```

Defined in: [types/store.d.ts:6](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L6)

***

### channelsKeyById

```ts
channelsKeyById: Dictionary<Channel>;
```

Defined in: [types/store.d.ts:7](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L7)

***

### citiesKeyByCode

```ts
citiesKeyByCode: Dictionary<City>;
```

Defined in: [types/store.d.ts:8](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L8)

***

### countriesKeyByCode

```ts
countriesKeyByCode: Dictionary<Country>;
```

Defined in: [types/store.d.ts:9](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L9)

***

### feedsGroupedByChannel

```ts
feedsGroupedByChannel: Dictionary<Feed[]>;
```

Defined in: [types/store.d.ts:10](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L10)

***

### feedsKeyByStreamId

```ts
feedsKeyByStreamId: Dictionary<Feed>;
```

Defined in: [types/store.d.ts:11](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L11)

***

### guidesGroupedByChannel

```ts
guidesGroupedByChannel: Dictionary<Guide[]>;
```

Defined in: [types/store.d.ts:12](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L12)

***

### guidesGroupedByStreamId

```ts
guidesGroupedByStreamId: Dictionary<Guide[]>;
```

Defined in: [types/store.d.ts:13](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L13)

***

### languagesKeyByCode

```ts
languagesKeyByCode: Dictionary<Language>;
```

Defined in: [types/store.d.ts:14](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L14)

***

### localesKeyByCode

```ts
localesKeyByCode: Dictionary<Locale>;
```

Defined in: [types/store.d.ts:15](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L15)

***

### logosGroupedByChannel

```ts
logosGroupedByChannel: Dictionary<Logo[]>;
```

Defined in: [types/store.d.ts:16](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L16)

***

### logosGroupedByStreamId

```ts
logosGroupedByStreamId: Dictionary<Logo[]>;
```

Defined in: [types/store.d.ts:17](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L17)

***

### regionsKeyByCode

```ts
regionsKeyByCode: Dictionary<Region>;
```

Defined in: [types/store.d.ts:18](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L18)

***

### streamsGroupedByChannel

```ts
streamsGroupedByChannel: Dictionary<Stream[]>;
```

Defined in: [types/store.d.ts:19](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L19)

***

### streamsGroupedById

```ts
streamsGroupedById: Dictionary<Stream[]>;
```

Defined in: [types/store.d.ts:20](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L20)

***

### subdivisionsKeyByCode

```ts
subdivisionsKeyByCode: Dictionary<Subdivision>;
```

Defined in: [types/store.d.ts:21](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L21)

***

### timezonesKeyById

```ts
timezonesKeyById: Dictionary<Timezone>;
```

Defined in: [types/store.d.ts:22](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L22)

***

### localeNamespacesGroupedByLocale

```ts
localeNamespacesGroupedByLocale: Dictionary<LocaleNamespace[]>;
```

Defined in: [types/store.d.ts:23](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L23)

***

### blocklist

```ts
blocklist: Collection<BlocklistRecord>;
```

Defined in: [types/store.d.ts:24](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L24)

***

### categories

```ts
categories: Collection<Category>;
```

Defined in: [types/store.d.ts:25](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L25)

***

### channels

```ts
channels: Collection<Channel>;
```

Defined in: [types/store.d.ts:26](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L26)

***

### cities

```ts
cities: Collection<City>;
```

Defined in: [types/store.d.ts:27](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L27)

***

### countries

```ts
countries: Collection<Country>;
```

Defined in: [types/store.d.ts:28](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L28)

***

### feeds

```ts
feeds: Collection<Feed>;
```

Defined in: [types/store.d.ts:29](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L29)

***

### guides

```ts
guides: Collection<Guide>;
```

Defined in: [types/store.d.ts:30](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L30)

***

### languages

```ts
languages: Collection<Language>;
```

Defined in: [types/store.d.ts:31](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L31)

***

### locales

```ts
locales: Collection<Locale>;
```

Defined in: [types/store.d.ts:32](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L32)

***

### logos

```ts
logos: Collection<Logo>;
```

Defined in: [types/store.d.ts:33](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L33)

***

### regions

```ts
regions: Collection<Region>;
```

Defined in: [types/store.d.ts:34](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L34)

***

### streams

```ts
streams: Collection<Stream>;
```

Defined in: [types/store.d.ts:35](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L35)

***

### subdivisions

```ts
subdivisions: Collection<Subdivision>;
```

Defined in: [types/store.d.ts:36](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L36)

***

### timezones

```ts
timezones: Collection<Timezone>;
```

Defined in: [types/store.d.ts:37](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L37)

***

### localeNamespaces

```ts
localeNamespaces: Collection<LocaleNamespace>;
```

Defined in: [types/store.d.ts:38](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L38)

***

### i18n

```ts
i18n: i18n;
```

Defined in: [types/store.d.ts:39](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L39)

***

### locale

```ts
locale: string;
```

Defined in: [types/store.d.ts:40](https://github.com/iptv-org/sdk/blob/master/src/types/store.d.ts#L40)
