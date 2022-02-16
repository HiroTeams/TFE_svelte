export abstract class BaseDtoAbstact{
    constructor(object: object) {
        for (const [key, value] of Object.entries(object)) {
            this[key] = value;
        }
    }
}
