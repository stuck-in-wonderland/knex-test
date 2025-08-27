import { Knex } from "knex";
declare module "knex/types/tables.js" {
    interface Spreadsheet {
        spreadsheet_id: number;
    }
    // Я вынес склады в отдельную таблицу,
    // чтобы уменьшить место, занимаемое БД
    // И чтобы показать, как я могу работать
    // с отношениями таблиц
    interface Warehouse {
        id: number;
        warehouse_name: string;
        geo_name: string;
    }
    interface BoxRate {
        id: number;
        created_at: string;
        updated_at: string;
        dt_till_max: string;
        dt_next_box: string;
    }
    interface WarehouseBoxRate {
        id: number;
        box_rate_id: number;
        warehouse_id: number;
        box_delivery_base: number;
        box_delivery_coef_expr: number;
        box_delivery_liter: number;
        box_delivery_marketplace_base: number;
        box_delivery_marketplace_coef_expr: number;
        box_delivery_marketplace_liter: number;
        box_storage_base: number;
        box_storage_coef_expr: number;
        box_storage_liter: number;
    }
    interface Tables {
        box_rates: BoxRate;
        warehouses: Warehouse;
        warehouse_box_rates: WarehouseBoxRate;
        spreadsheets: Spreadsheet;
    }
}
