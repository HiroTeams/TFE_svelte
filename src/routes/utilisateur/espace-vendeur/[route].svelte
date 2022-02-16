<script lang="ts" context="module">
    import type {Load} from "@sveltejs/kit";
    import {RedirectResponse} from "$lib/response/redirect.response";
    import {UserRoleEnum} from "$lib/enum/user-role.enum";

    export const load: Load = ({session, params}) => {
        if(!session){
            return new RedirectResponse(302, 'Found', '/');
        }
        // @ts-ignore
        if(session.role === UserRoleEnum.CLIENT){
            return new RedirectResponse(302, 'Found', '/');
        }
        const routes = ['mes-articles', 'historique-achats'];
        const route = params.route;
        if(!routes.includes(route)) return new RedirectResponse(302, 'Found', './'+routes[0]);
        return {
            props: {
                route: params.route
            }
        }
    }
</script>
<script lang="ts">
    import SubNav from '$lib/component/sub-navbar.component.svelte';
    import SellerArticles from '$lib/component/seller-space/seller-articles.component.svelte';
    import AddArticleModal from '$lib/component/seller-space/modal/add-article.modal.svelte';
    import {isShowModal} from "../../../store";
    import {onMount} from "svelte";
    import {emitCategories} from "../../../lib/front-service/shop.front-service";


    export let route: string;
    export let subNav;

    export const toggleModal = () => {
        isShowModal.set(!$isShowModal);
    }
    onMount(async () => {
        await emitCategories();
    })
</script>
<AddArticleModal isShow="{$isShowModal}"/>
<SubNav title="Espace vendeur" bind:resetNavigation={subNav}/>
<div class="container">
    <div class="container-in">
        <div class="container-header">
            <div class="left-side text-white title-font">
                <h3 class="title-font">Gerer votre profil vendeur</h3>
            </div>
            <div class="right-side text-white">
                <div class="button" on:click={toggleModal}>
                    <span class="add-icon">+</span><p class="normal-font">Ajouter un article</p>
                </div>
            </div>
        </div>
        <div class="container-body normal-font">
            <div class="left-side">
                <ul>
                    <li><a href="./mes-articles" class="text-black" on:click={subNav}>Mes articles</a></li>
                    <li><a href="./historique-achats" class="text-black" on:click={subNav}>Historique d'achats</a></li>
                </ul>
            </div>
            <div class="right-side text-white">
                {#if route === 'mes-articles'}
                    <SellerArticles/>
                {/if}
                {#if route === 'historique-achats'}
                    <SellerArticles/>
                {/if}
            </div>
        </div>
    </div>
</div>
<style lang="scss">
    .container{
      height: 80vh;
      background-color: #5c0009;
      display: flex;
      justify-content: center;
    }
    .container-in{
      width: 80%;
      margin: 0;
      .container-header{
        width: 100%;
        display: flex;
        justify-content: space-between;
        height: 75px;
        border-bottom: white solid 2px;
        .left-side{
          display: flex;
          align-items: end;
        }
        .right-side{
          display: flex;
          align-items: end;
          .button{
            display: flex;
            align-items: center;
            background-color: #B31C23;
            border-radius: 5px;
            padding-right: 15px;
            padding-left: 15px;
            margin-bottom: 3px;
            cursor: pointer;
            .add-icon{
              font-size: 30px;
              font-weight: bold;
              margin-right: 5px;
            }
          }
          .button:hover{
            box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
          }
        }
      }
      .container-body{
        margin-top: 25px;
        display: flex;
        .left-side{
          width: 25%;
          ul{
            list-style-type: none;
            margin: 0;
            padding: 0;
            width: 100%;
            box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
            border: 1px solid black;
            li{
              padding-top: 10px;
              padding-bottom: 10px;
              text-align: center;
              background-color: white;
              .text-black{
                text-decoration: unset;
              }
              .text-black:hover {
                text-decoration: underline;
              }
            }
          }
        }
        .right-side{
          width: 75%;
        }
      }
    }
</style>
