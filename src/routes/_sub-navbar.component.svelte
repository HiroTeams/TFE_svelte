<script lang="ts">
    import {page} from '$app/stores'
    export let title;
    export let subTitle = true;
    if (subTitle === 'false'){
        subTitle = false;
    }
    let currentUrl = $page.url.pathname.substring(1).split('/');
    export let navigation = currentUrl.length === 1 ? '' : currentUrl.join('    /    ');

    export const resetNavigation = () => {
        let currentUrl = $page.url.pathname.substring(1).split('/');
        navigation = currentUrl.length === 1 ? '' : currentUrl.join('    /    ');
    }

</script>
<div class="container">
    <div class="left-side text-white">
        <h1>{title}</h1>
    </div>
    {#if subTitle}
        <div class="right-side text-white">
            <h3>{navigation}</h3>
        </div>
    {/if}
</div>

<style lang="scss">
  .text-white {
    color: white;
  }
  .text-white::first-letter{
    text-transform: capitalize;
  }

  .container {
    font-family: "SourceSansPro";
    width: 100%;
    background-image: linear-gradient(to top, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url("/image/background/minecraft§_bg.webp");
    background-position: 0px -400px;
    background-size: cover;
    background-color: #B31C23;
    border-bottom: solid 1px black;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .right-side {
      margin-right: 34px;
    }
    .left-side{
      margin-left: 34px;
    }

  }
</style>
