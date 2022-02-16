import type {CategoryEntity} from "$lib/database/entities/category.entity";
import {writable} from "svelte/store";

export const categoriesWritable = writable<CategoryEntity[]>([]);

export const emitCategories = async () => {
    const res = await fetch('/api/shop/category');
    const json = await res.json();
    categoriesWritable.set(json.body);
}
