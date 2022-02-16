import {ErrorResponse} from "$lib/response/error.response";

export class RedirectResponse extends ErrorResponse {
    constructor(status: number,
                error: string,
                public redirect: string,
                ...message: Array<string>) {
        super(status, error, ...message);
    }
}
