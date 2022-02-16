import {SuccessResponse} from "$lib/response/success.response";
import {serialize} from "cookie";

export const post = () => {
    const cookie = [serialize('token', '', {expires: new Date(0), path: '/'})];
    return new SuccessResponse(200, 'OK', undefined, {
        'Set-Cookie': [cookie]
    })
}
