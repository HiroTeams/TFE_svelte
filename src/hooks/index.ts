import {initDatabase} from "$lib/database";
import type {GetSession, Handle} from '@sveltejs/kit';
import {parse} from "cookie";
import * as jwt from "jsonwebtoken";
import * as dotenv from 'dotenv';
// @ts-ignore
import {SimpleUserModel} from "$lib/model/user/simple-user.model";
dotenv.config();
initDatabase();

export const handle: Handle = async ({ event, resolve }) => {
    const cookies = parse(event.request.headers.get('cookie') || '');
    let payload: SimpleUserModel;
    try {
        payload = jwt.verify(cookies.token, process.env.SECRET);
        // @ts-ignore
        delete payload.iat;
        // @ts-ignore
        delete payload.exp;
    } catch (e) { }
    if (payload){
        event.locals = payload;
    } else {
        event.locals = {};
    }
    const response = await resolve(event);
    console.log('hook')
    return response;
}

export const getSession: GetSession = (event): App.Session|undefined => {
    return Object.keys(event.locals).length !== 0 ? event.locals : undefined;
}
