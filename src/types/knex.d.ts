import { Knex } from "knex";

declare module "knex/types/tables.js" {
    interface Spreadsheet {
        spreadsheet_id: number;
    }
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
        box_rate_id: string;
        warehouse_id: string;
        box_delivery_base: string;
        box_delivery_coef_expr: string;
        box_delivery_liter: string;
        box_delivery_marketplace_base: string;
        box_delivery_marketplace_coef_expr: string;
        box_delivery_marketplace_liter: string;
        box_storage_base: string;
        box_storage_coef_expr: string;
        box_storage_liter: string;
    }
    interface Tables {
        box_rates: BoxRate;
        warehouses: Warehouse;
        warehouse_box_rates: WarehouseBoxRate;
        spreadsheets: Spreadsheet;
    }
}
