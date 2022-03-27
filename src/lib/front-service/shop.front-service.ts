import {writable} from "svelte/store";
import type {Category, Article, CaddyArticle} from '@prisma/client';

export const categoriesWritable = writable<Category[]>([]);
export const userArticlesWritable = writable<Article[]>([]);
export const articlesWritable = writable<Article[]>([]);
export const caddyWritable = writable<CaddyArticle[]>([]);


export const emitCategories = async () => {
    const res = await fetch('/api/shop/categories');
    const json = await res.json();
    categoriesWritable.set(json.body);
}
export const emitUserArticles = async (page: number) => {
    const res = await fetch(`/api/shop/seller/articles?page=${page}`, {credentials: "same-origin"})
    const json = await res.json();
    userArticlesWritable.set(json.body)
}

export const emitArticles = async (page: number, categoryId: number) => {
    const res = await fetch(`/api/shop/articles?page=${page}&categoryId=${categoryId}`, {credentials: "same-origin"})
    const json = await res.json();
    articlesWritable.set(json.body);
}

export const emitCaddy = async () => {
    const res = await fetch(`/api/user/caddy`, {credentials: "same-origin"});
    const json = await res.json();
    caddyWritable.set(json.body);
}