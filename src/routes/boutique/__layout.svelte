<script lang="ts">
    import SubNav from '../_sub-navbar.component.svelte';
    import {onMount} from "svelte";
    import {
        caddyWritable,
        categoriesWritable,
        emitCaddy,
        emitCategories
    } from "../../lib/front-service/shop.front-service";
    import {getStores} from "$app/stores";

    export let route: string;
    export let subNav;
    let categories = [];

    let caddyArticles = [];
    let totalArticles = 0;
    const {session} = getStores();
    onMount(async () => {
        categoriesWritable.subscribe((allCategories) => categories = allCategories);
        await emitCategories();
        if ($session){
            caddyWritable.subscribe((allCaddyArticles) => {
                caddyArticles = allCaddyArticles
                totalArticles = getNumberOfArticles();
            });
            await emitCaddy();
        }
    });

    const getNumberOfArticles = (): number => {
        let total = 0;
        for (const {quantity} of caddyArticles){
            total += quantity;
        }
        return total;
    }
</script>
<SubNav title="Boutique" bind:resetNavigation={subNav} subTitle="false"/>
<div class="container">
    <div class="container-in">
        <div class="container-header">
            <div class="left-side text-white title-font">
                <h3 class="title-font">Faites vos achats ici !</h3>
            </div>
            <div class="right-side text-white">
                <a href="/boutique/panier" class="button text-white" style="text-decoration: unset">
                    <img src="/logo/caddy.png" alt="panier" class="caddy-icon">
                    <p class="normal-font">
                        Mon panier {totalArticles === 0 ? '' : '(' + totalArticles + ')'}
                    </p>
                </a>
            </div>
        </div>
        <div class="container-body normal-font">
            <div class="left-side">
                <ul>
                    {#each categories as category}
                        <li><a href="/boutique/categorie/{category.id}/0/{category.name}" class="text-black">{category.name}</a></li>
                    {/each}
                </ul>
            </div>
            <div class="right-side text-white">
                <slot/>
            </div>
        </div>
    </div>
</div>
<style lang="scss">
  .container {
    min-height: 80vh;
    background-color: #5c0009;
    display: flex;
    justify-content: center;
  }

  .container-in {
    width: 80%;
    margin: 0;

    .container-header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      height: 75px;
      border-bottom: white solid 2px;

      .left-side {
        display: flex;
        align-items: end;

      }

      .right-side {
        display: flex;
        align-items: end;

        .button {
          display: flex;
          align-items: center;
          background-color: #B31C23;
          border-radius: 5px;
          padding-right: 50px;
          padding-left: 50px;
          margin-bottom: 3px;
          cursor: pointer;
          .caddy-icon{
            margin-right: 5px;
            width: 30px;
          }
          .normal-font:hover {
            text-decoration: underline;
          }
        }

        .button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }
      }
    }

    .container-body {
      margin-top: 25px;
      margin-bottom: 25px;
      display: flex;

      .left-side {
        width: 25%;

        ul {
          list-style-type: none;
          margin: 0;
          padding: 0;
          width: 100%;
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
          border: 1px solid black;
          border-radius: 5px;
          background-color: white;
          li {
            padding-top: 10px;
            padding-bottom: 10px;
            text-align: center;
            border-bottom: solid black 1px;
            .text-black {
              text-decoration: unset;
            }

            .text-black:hover {
              text-decoration: underline;
            }
          }
        }
      }

      .right-side {
        width: 75%;
      }
    }
  }
</style>
