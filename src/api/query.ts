import env from "#config/env/env.js";
import { WarehouseBoxRatesResponse } from "#types/api.js";
import { YYYYMMDD } from "#utils/date.js";

export const query = async (date: Date) => {
    const res = await fetch(`${env.API_ENDPOINT}?date=${YYYYMMDD(date)}`, {
        headers: {
            "Authorization": env.API_KEY,
        },
    });
    return res.json() as Promise<WarehouseBoxRatesResponse>;
};
