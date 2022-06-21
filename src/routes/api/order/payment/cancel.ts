// @ts-ignore
import type {RequestHandler} from "@sveltejs/kit";

// @ts-ignore
export const get: RequestHandler = async ({locals, url }) => {
    const origin = url.origin;
    return {
        headers: {
            location: origin + '/boutique/panier',
        },
        status: 302
    }
}
