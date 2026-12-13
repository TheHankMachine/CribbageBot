// TODO: clean the fuck up

function date() {
    return new Date().toLocaleDateString('nl', {
        timeZone: 'Etc/GMT+4',
    });
};

function debugToday() {
    return Math.floor(+Date.now() / 1_000 / 30).toString();
}

export namespace Constants {

    export const today: () => string = process.env.ADMIN_EVERYONE ? date : debugToday;

    export const CURRENCY_NAME = '🐒';

    export const HAND_SIZE = 6;
    export const DISCARD_COUNT = 2;

    export const MAX_ANSI_WIDTH = 40;
}
