import {writable} from "svelte/store";
import type {Category, Article} from '@prisma/client';

export const categoriesWritable = writable<Category[]>([]);

export const userArticlesWritable = writable<Article[]>([]);

export const articlesWritable = writable<Article[]>([]);

export const emitCategories = async () => {
    const res = await fetch('/api/shop/category');
    const json = await res.json();
    categoriesWritable.set(json.body);
}
export const emitUserArticles = async (page: number) => {
    const res = await fetch(`/api/shop/seller/article?page=${page}`, {credentials: "same-origin"})
    const json = await res.json();
    userArticlesWritable.set(json.body)
}

export const emitArticles = async (page: number, categoryId: number) => {
    const res = await fetch(`/api/shop/article?page=${page}&categoryId=${categoryId}`, {credentials: "same-origin"})
    const json = await res.json();
    articlesWritable.set(json.body);
}