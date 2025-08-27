import env from "#config/env/env.js";
import { google, sheets_v4 } from "googleapis";
import { GoogleAuth } from "google-auth-library";
import { error, log } from "#logger/logger.js";

export const updateSheetsQuery = async (sheetsData: sheets_v4.Schema$ValueRange[], spreadsheetIds: string[]) => {
    const auth = new GoogleAuth({
        keyFilename: env.GOOGLE_KEY_FILE_PATH,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({
        auth,
        version: "v4",
    });
    try {
        for (let spreadsheetId of spreadsheetIds) {
            const spreadsheet = await sheets.spreadsheets.values.batchUpdate({
                requestBody: {
                    valueInputOption: "RAW",
                    data: sheetsData,
                },
                spreadsheetId,
            });
            log(`Updated spreadsheet ${spreadsheet.data.spreadsheetId}`);
        }
    } catch (e: any) {
        if ("message" in e) error(e.message.toString());
    }
};
