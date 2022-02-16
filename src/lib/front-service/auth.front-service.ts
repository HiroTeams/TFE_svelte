// @ts-ignore
import {goto} from "$app/navigation";

export const login = (user, session) => {
    session.set(user);
    goto('/');
}

export const logout = (session) => {
    session.set(undefined);
    goto('/');
}

