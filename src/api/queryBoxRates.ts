import env from "#config/env/env.js";
import { WarehouseBoxRatesResponse } from "#types/api.js";

export const queryBoxRates = async (date: string) => {
    const res = await fetch(`${env.API_ENDPOINT}?date=${date}`, {
        headers: {
            "Authorization": env.API_KEY,
        },
    });
    return res.json() as Promise<WarehouseBoxRatesResponse>;
};
