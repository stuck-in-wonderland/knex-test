import knex from "#postgres/knex.js";
import { WarehouseBoxRatesData } from "#types/api.js";
import boxRate from "#database/boxRate.js";
import { dateToday } from "#utils/date.js";
import warehouses from "#database/warehouses.js";
import warehouseBoxRate from "#database/warehouseBoxRate.js";
import { BoxRate } from "knex/types/tables.js";
export const addRates = (boxRateDTO: WarehouseBoxRatesData) => {
    const { warehouseList } = boxRateDTO;
    if (!warehouseList || !warehouseList.length) return;
    knex.transaction(async (trx) => {
        const newRate = (
            await boxRate(trx).insert({
                created_at: dateToday(),
                updated_at: dateToday(),
                dt_next_box: boxRateDTO.dtNextBox,
                dt_till_max: boxRateDTO.dtTillMax,
            })
        )[0] as BoxRate;
        const newWarehouses = await warehouses(trx).insert(
            warehouseList.map((warehouse) => ({ warehouse_name: warehouse.warehouseName, geo_name: warehouse.geoName })),
        );
        // Сохранить список Id складов, чтобы
        // не делать запрос к БД для поиска по имени каждого склада
        const warehousesIds = newWarehouses.reduce(
            (dict, warehouse) => {
                dict[warehouse.warehouse_name] = warehouse.id;
                return dict;
            },
            {} as Record<string, number>,
        );
        const newWarehouseBoxRates = await warehouseBoxRate(trx).insert(
            warehouseList.map((warehouse) => ({
                box_rate_id: newRate.id,
                warehouse_id: warehousesIds[warehouse.warehouseName],
                box_delivery_base: Number(warehouse.boxDeliveryBase),
                box_delivery_coef_expr: Number(warehouse.boxDeliveryCoefExpr),
                box_delivery_liter: Number(warehouse.boxDeliveryLiter),
                box_delivery_marketplace_base: Number(warehouse.boxDeliveryMarketplaceBase),
                box_delivery_marketplace_coef_expr: Number(warehouse.boxDeliveryMarketplaceCoefExpr),
                box_delivery_marketplace_liter: Number(warehouse.boxDeliveryMarketplaceLiter),
                box_storage_base: Number(warehouse.boxStorageBase),
                box_storage_coef_expr: Number(warehouse.boxStorageCoefExpr),
                box_storage_liter: Number(warehouse.boxStorageLiter),
            })),
        );
        await trx.commit().catch(trx.rollback);
    });
};
