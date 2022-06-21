<script context="module" lang="ts">
    import type {Load} from '@sveltejs/kit';
    import {RedirectResponse} from "../../lib/response/redirect.response";

    export const load: Load = async ({session, fetch}) => {
        if (!session) {
            return new RedirectResponse(302, 'Found', '/utilisateur/connexion');
        }
        const res = await fetch('/api/user/invoices');
        const json = await res.json();
        return {
            props: {
                invoices: json.body
            }
        }
    };
</script>

<script lang="ts">
    import SubNav from '../_sub-navbar.component.svelte';
    import {goto} from "$app/navigation";
    export let invoices;
    export let subNav;
    export let user;
    let successMessage: string;
    export const goPdf = (id) => {
        goto('/utilisateur/facture/'+id);
    }
</script>
<div class="container">
    <SubNav title="Mon profil" bind:resetNavigation={subNav} subTitle="true"/>
    <div class="in-container">
        <br>
        <h2>Mes achats</h2>
        <hr>
        {#each invoices as invoice}
            {#each invoice.invoiceArticle as invoiceArticle}
                <div class="row">
                    <div class="article-image">
                        <img src="/cdn/public/image/article/{invoiceArticle.article.image}?width=100" alt="article-image"
                             class="article-image">
                    </div>
                    <div class="article-description">
                        <h3>
                            {invoiceArticle.article.name}
                        </h3>
                    </div>
                    <div class="quantity">
                        x{invoiceArticle.quantity}
                    </div>
                    <div class="manage">
                        <img src="/logo/download.svg" alt="Telecharger">
                    </div>
                </div>
            {/each}
        {/each}
        <br>
        <h2>Mes factures</h2>
        <hr>
        {#each invoices as invoice}
            <div class="row">
                <div class="date">

                </div>
                <div class="article-description">
                    <h3>
                        {new Date(invoice.createdAt).toLocaleDateString('en-GB')}
                    </h3>
                </div>
                <div class="quantity">
                </div>
                <div class="manage">
                    <img src="/logo/pdf.png" alt="pdf" on:click={() => goPdf(invoice.id)}>
                </div>
            </div>
        {/each}
        <br>
    </div>
    {#if successMessage}
        <div class="successContainer text-white">
            <p>
                {successMessage}
            </p>
        </div>
    {/if}
</div>

<style lang="scss">
  .container {
    font-family: "SourceSansPro";
    background: url("/image/background/dark_bg_pattern.png");
    background-size: 150px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 0;
    box-shadow: 5px 5px 5px 0 rgba(0, 0, 0, 0.75);

    .in-container {
      width: 40vw;
      margin: 20px 0;
      background-color: white;
      height: 100%;
      padding: 25px;
      z-index: 2;

      h2 {
        margin: 0;
        padding: 0;
        font-family: "InterBold";
      }

      hr {
        margin: 0px;
        border-bottom: black solid 1px;
      }
    }

    .row {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 2fr 1fr 1fr 1fr;
      min-height: 50px;
      border-bottom: solid 1px black;

      .article-description, .quantity, .price, .manage {
        display: flex;
        justify-content: center;
        flex-direction: column;
      }

      .manage {
        flex-direction: row;

        img {
          width: 20px;
          height: 20px;
        }

        p, img {
          margin: auto;
          padding-right: 10px;
          cursor: pointer;
          font-weight: bold;
          text-align: center;
        }

      }

      .article-image {
        position: relative;

        img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .article-description {
        margin-left: 15px;

        h3, h5 {
          margin: 0;
        }
      }
    }


    .successContainer {
      width: 40vw;
      background-color: green;
      border-radius: 5px;
      padding-bottom: 20px;
      padding-top: 20px;
      padding-right: 50px;
      margin-top: -20px;
      margin-bottom: 20px;
      z-index: 0;
      animation: translateDown 0.5s;

      p {
        padding-right: 25px;
        padding-left: 25px;
        margin: 0;
      }
    }
  }
</style>
