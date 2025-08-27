export type WarehouseBoxRate = {
    boxDeliveryBase: string;
    boxDeliveryCoefExpr: string;
    boxDeliveryLiter: string;
    boxDeliveryMarketplaceBase: string;
    boxDeliveryMarketplaceCoefExpr: string;
    boxDeliveryMarketplaceLiter: string;
    boxStorageBase: string;
    boxStorageCoefExpr: string;
    boxStorageLiter: string;
    geoName: string;
    warehouseName: string;
};

export type WarehouseBoxRatesData = {
    dtNextBox: string;
    dtTillMax: string;
    warehouseList: WarehouseBoxRate[] | null;
};

export type WarehouseBoxRatesResponse = {
    response: {
        data: WarehouseBoxRatesData;
    };
};
