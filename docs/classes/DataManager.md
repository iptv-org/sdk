# Class: DataManager

Defined in: [core/dataManager.ts:26](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L26)

## Constructors

### Constructor

```ts
new DataManager(config?: {
  dataDir?: string;
}): DataManager;
```

Defined in: [core/dataManager.ts:33](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L33)

#### Parameters

##### config?

###### dataDir?

`string`

#### Returns

`DataManager`

## Methods

### downloadToDisk()

```ts
downloadToDisk(config?: {
  request?: AxiosRequestConfig<any, any>;
}): Promise<void>;
```

Defined in: [core/dataManager.ts:43](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L43)

#### Parameters

##### config?

###### request?

`AxiosRequestConfig`\<`any`, `any`\>

#### Returns

`Promise`\<`void`\>

***

### downloadFileToDisk()

```ts
downloadFileToDisk(basename: string, requestConfig?: AxiosRequestConfig<any, any>): Promise<unknown>;
```

Defined in: [core/dataManager.ts:64](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L64)

#### Parameters

##### basename

`string`

##### requestConfig?

`AxiosRequestConfig`\<`any`, `any`\>

#### Returns

`Promise`\<`unknown`\>

***

### loadFromDisk()

```ts
loadFromDisk(): Promise<void>;
```

Defined in: [core/dataManager.ts:98](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L98)

#### Returns

`Promise`\<`void`\>

***

### loadObjectFromDisk()

```ts
loadObjectFromDisk(basename: string): Promise<Record<string, string>>;
```

Defined in: [core/dataManager.ts:119](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L119)

#### Parameters

##### basename

`string`

#### Returns

`Promise`\<`Record`\<`string`, `string`\>\>

***

### loadFileFromDisk()

```ts
loadFileFromDisk(basename: string): Promise<object[]>;
```

Defined in: [core/dataManager.ts:135](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L135)

#### Parameters

##### basename

`string`

#### Returns

`Promise`\<`object`[]\>

***

### downloadToMemory()

```ts
downloadToMemory(config?: {
  request?: AxiosRequestConfig<any, any>;
}): Promise<void>;
```

Defined in: [core/dataManager.ts:153](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L153)

#### Parameters

##### config?

###### request?

`AxiosRequestConfig`\<`any`, `any`\>

#### Returns

`Promise`\<`void`\>

***

### loadFromMemory()

```ts
loadFromMemory(): void;
```

Defined in: [core/dataManager.ts:197](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L197)

#### Returns

`void`

***

### processData()

```ts
processData(): void;
```

Defined in: [core/dataManager.ts:201](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L201)

#### Returns

`void`

***

### getProcessedData()

```ts
getProcessedData(): Store;
```

Defined in: [core/dataManager.ts:205](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L205)

#### Returns

[`Store`](../@iptv-org/namespaces/Types/type-aliases/Store.md)

***

### getRawData()

```ts
getRawData(): RawData;
```

Defined in: [core/dataManager.ts:209](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L209)

#### Returns

[`RawData`](../@iptv-org/namespaces/Types/type-aliases/RawData.md)

***

### setRawData()

```ts
setRawData(rawData: RawData): void;
```

Defined in: [core/dataManager.ts:213](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L213)

#### Parameters

##### rawData

[`RawData`](../@iptv-org/namespaces/Types/type-aliases/RawData.md)

#### Returns

`void`
