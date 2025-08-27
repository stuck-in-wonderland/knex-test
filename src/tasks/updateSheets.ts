import { updateSheetsQuery } from "#api/updateSheets.js";
import { getRates } from "#usecases/getRates.js";
import { getSpreadsheets } from "#usecases/getSpreadsheets.js";
import { dateToday } from "#utils/date.js";

const sheetsColumnNames = [
    "Логистика, первый литр",
    "Коэффициент Логистика, %",
    "Логистика, доп. литр",
    "Логистика FBS, первый литр",
    "Коэффициент FBS, %",
    "Логистика FBS, доп. литр",
    "Хранение в день, первый литр",
    "Коэффициент Хранение, %",
    "Хранение в день, доп. литр",
    "Страна/Округ",
    "Название склада",
];

export const updateSheets = async () => {
    const today = dateToday();
    const spreadsheets = await getSpreadsheets();
    if (!spreadsheets.length) return;
    const rates = await getRates(today);
    if (!rates) return;
    const lastRowIndex = rates.warehouses_list.length + 1;
    const values = rates.warehouses_list.map((rate) => {
        return [
            rate.box_delivery_base,
            rate.box_delivery_coef_expr,
            rate.box_delivery_liter,
            rate.box_delivery_marketplace_base,
            rate.box_delivery_marketplace_coef_expr,
            rate.box_delivery_marketplace_liter,
            rate.box_storage_base,
            rate.box_storage_coef_expr,
            rate.box_storage_liter,
            rate.geo_name,
            rate.warehouse_name,
        ];
    });
    await updateSheetsQuery(
        [
            { range: `A1:K1`, values: [sheetsColumnNames], majorDimension: "ROWS" },
            { range: `A2:K${lastRowIndex}`, values, majorDimension: "ROWS" },
        ],
        spreadsheets.map((sheet) => sheet.spreadsheet_id.toString()),
    );
};
