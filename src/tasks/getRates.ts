import { queryBoxRates } from "#api/queryBoxRates.js";
import { error, log } from "#logger/logger.js";
import { addRates } from "#usecases/addRates.js";
import { dateToday } from "#utils/date.js";

export const getRates = async () => {
    const today = dateToday();
    try {
        const rates = await queryBoxRates(today);
        addRates(rates.response.data);
        log("Updated rates");
    } catch (e: any) {
        if ("message" in e && e.message) {
            error(e.message.toString());
        }
    }
};
