import type {GetSession, Handle} from '@sveltejs/kit';
import {parse} from "cookie";
import jwt from "jsonwebtoken";
import * as dotenv from 'dotenv';
// @ts-ignore
import {SimpleUserModel} from "$lib/model/user/simple-user.model";
import {prisma} from "$lib/database";
dotenv.config();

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
        // @ts-ignore
        prisma.user.update({where: {id: payload.id}, data: {updatedAt: new Date()}}).finally();
    } else {
        event.locals = {};
    }
    const response = await resolve(event);
    return response;
}

export const getSession: GetSession = (event): App.Session|undefined => {
    return Object.keys(event.locals).length !== 0 ? event.locals : undefined;
}
