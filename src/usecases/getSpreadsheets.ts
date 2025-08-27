import spreadsheets from "#database/spreadsheets.js";
import knex from "#postgres/knex.js";

export const getSpreadsheets = async () => {
    return spreadsheets(knex).select();
};
