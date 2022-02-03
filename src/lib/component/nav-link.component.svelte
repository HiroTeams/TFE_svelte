<script lang="ts">
    import {page} from '$app/stores'

    $: isActive = $page.url.pathname === $$props.href;
</script>

<a href="{$$props.href}" class:active={isActive}>
    <slot/>
</a>

<style>
    a {
        text-decoration: none;
        font-size: 20px;
        color: #212121;
        transition: 0.1s;
    }
    a.active {
        font-size: 25px;
    }
</style>
