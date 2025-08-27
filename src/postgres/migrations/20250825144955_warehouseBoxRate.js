/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable("warehouse_box_rates", (table) => {
        table.increments("id").primary();
        table.integer("box_rate_id").references("id").inTable("box_rates").onDelete("CASCADE");
        table.integer("warehouse_id").references("id").inTable("warehouses").onDelete("CASCADE");
        table.float("box_delivery_base").nullable();
        table.float("box_delivery_coef_expr").nullable();
        table.float("box_delivery_liter").nullable();
        table.float("box_delivery_marketplace_base").nullable();
        table.float("box_delivery_marketplace_coef_expr").nullable();
        table.float("box_delivery_marketplace_liter").nullable();
        table.float("box_storage_base").nullable();
        table.float("box_storage_coef_expr").nullable();
        table.float("box_storage_liter").nullable();
        table.unique(["box_rate_id", "warehouse_id"]);
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable("warehouse_box_rates");
}
