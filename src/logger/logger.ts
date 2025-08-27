export const log = (msg: string) => {
    console.log(`[${new Date()}]: Log: ${msg}`);
};

export const error = (msg: string) => {
    console.error(`[${new Date()}]: Error: ${msg}`);
};
