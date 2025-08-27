export const YYYYMMDD = (date: Date) => {
    // Канадская локаль, потому что только
    // в ней дата в нужном формате YYYY-MM-DD
    // мне лень вручную разбирать дату и
    // форматировать ее как надо
    return date.toLocaleDateString("en-CA");
};

export const dateToday = () => {
    return YYYYMMDD(new Date());
};
