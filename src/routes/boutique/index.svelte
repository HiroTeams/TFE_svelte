<script>
    // @ts-ignore
    import {goto} from "$app/navigation";
    import {onMount} from "svelte";
    import {categoriesWritable} from "../../lib/front-service/shop.front-service";
    onMount(async () => {
        const firstCategory = $categoriesWritable[0];
        console.log(`/boutique/0/${firstCategory.id}/${firstCategory.name}`)
        goto(`/boutique/0/${firstCategory.id}/${firstCategory.name}`)
    });
</script>