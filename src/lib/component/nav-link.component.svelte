<script lang="ts">
    import {page} from '$app/stores'

    const propsHref = $$props.href;
    const urlPathName = $page.url.pathname;
    let isActive = false;
    if ($page.url.pathname === propsHref){
        isActive = true;
    } else if(propsHref === '/boutique' && urlPathName.startsWith(propsHref)){
        isActive = true;
    }
</script>

<a href="{propsHref}" class:active={isActive}>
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
