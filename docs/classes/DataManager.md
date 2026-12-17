# Class: DataManager

Defined in: [core/dataManager.ts:41](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L41)

## Constructors

### Constructor

```ts
new DataManager(config?: {
  dataDir?: string;
}): DataManager;
```

Defined in: [core/dataManager.ts:49](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L49)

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
  request?: AxiosRequestConfig<any>;
}): Promise<void>;
```

Defined in: [core/dataManager.ts:59](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L59)

#### Parameters

##### config?

###### request?

`AxiosRequestConfig`\<`any`\>

#### Returns

`Promise`\<`void`\>

***

### downloadFileToDisk()

```ts
downloadFileToDisk(basename: string, requestConfig?: AxiosRequestConfig<any>): Promise<unknown>;
```

Defined in: [core/dataManager.ts:66](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L66)

#### Parameters

##### basename

`string`

##### requestConfig?

`AxiosRequestConfig`\<`any`\>

#### Returns

`Promise`\<`unknown`\>

***

### loadFromDisk()

```ts
loadFromDisk(): Promise<void>;
```

Defined in: [core/dataManager.ts:100](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L100)

#### Returns

`Promise`\<`void`\>

***

### loadFileFromDisk()

```ts
loadFileFromDisk(basename: string): Promise<object[]>;
```

Defined in: [core/dataManager.ts:106](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L106)

#### Parameters

##### basename

`string`

#### Returns

`Promise`\<`object`[]\>

***

### downloadToMemory()

```ts
downloadToMemory(config?: {
  request?: AxiosRequestConfig<any>;
}): Promise<void>;
```

Defined in: [core/dataManager.ts:124](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L124)

#### Parameters

##### config?

###### request?

`AxiosRequestConfig`\<`any`\>

#### Returns

`Promise`\<`void`\>

***

### loadFromMemory()

```ts
loadFromMemory(): void;
```

Defined in: [core/dataManager.ts:139](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L139)

#### Returns

`void`

***

### processData()

```ts
processData(): void;
```

Defined in: [core/dataManager.ts:143](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L143)

#### Returns

`void`

***

### getProcessedData()

```ts
getProcessedData(): ProcessedData;
```

Defined in: [core/dataManager.ts:147](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L147)

#### Returns

[`ProcessedData`](../@iptv-org/namespaces/Types/type-aliases/ProcessedData.md)

***

### getRawData()

```ts
getRawData(): RawData;
```

Defined in: [core/dataManager.ts:168](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L168)

#### Returns

[`RawData`](../@iptv-org/namespaces/Types/type-aliases/RawData.md)

***

### setRawData()

```ts
setRawData(rawData: RawData): void;
```

Defined in: [core/dataManager.ts:172](https://github.com/iptv-org/sdk/blob/master/src/core/dataManager.ts#L172)

#### Parameters

##### rawData

[`RawData`](../@iptv-org/namespaces/Types/type-aliases/RawData.md)

#### Returns

`void`
