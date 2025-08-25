/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable("box_rates", (table) => {
        table.increments("id").primary();
        table.datetime("created_at");
        table.datetime("updated_at");
        table.date("dt_next_box");
        table.date("dt_till_max");
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable("box_rates");
}
