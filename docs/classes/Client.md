# Class: Client

Defined in: [core/client.ts:10](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L10)

## Constructors

### Constructor

```ts
new Client(options?: {
  dataDir?: string;
  locale?: string;
}): Client;
```

Defined in: [core/client.ts:15](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L15)

#### Parameters

##### options?

###### dataDir?

`string`

###### locale?

`string`

#### Returns

`Client`

## Methods

### load()

```ts
load(): Promise<void>;
```

Defined in: [core/client.ts:22](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L22)

#### Returns

`Promise`\<`void`\>

***

### setLocale()

```ts
setLocale(locale: string): Promise<void>;
```

Defined in: [core/client.ts:40](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L40)

#### Parameters

##### locale

`string`

#### Returns

`Promise`\<`void`\>

***

### getData()

```ts
getData(): ProcessedData;
```

Defined in: [core/client.ts:56](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L56)

#### Returns

[`ProcessedData`](../@iptv-org/namespaces/Types/type-aliases/ProcessedData.md)

***

### searchChannels()

```ts
searchChannels(query: string): Collection<Channel>;
```

Defined in: [core/client.ts:60](https://github.com/iptv-org/sdk/blob/master/src/core/client.ts#L60)

#### Parameters

##### query

`string`

#### Returns

`Collection`\<[`Channel`](../@iptv-org/namespaces/Models/classes/Channel.md)\>
