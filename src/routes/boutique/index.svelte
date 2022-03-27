<script lang="ts" context="module">
    import {RedirectResponse} from "../../lib/response/redirect.response";

    export const load = async ({fetch}) => {
        const res = await fetch('/api/shop/categories');
        const json = await res.json();
        const body = json.body;
        const firstCategory = body[0];
        return new RedirectResponse(302, 'Found', `/boutique/categorie/${firstCategory.id}/0/${firstCategory.name}`);
    }
</script>
