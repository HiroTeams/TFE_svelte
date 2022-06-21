<script lang="ts" context="module">
    import {RedirectResponse} from "../../lib/response/redirect.response";

    export const load = ({session}) => {
        if (!session) {
            return new RedirectResponse(302, 'Found', '/utilisateur/connexion');
        }
        return {
            props: {}
        }
    }
</script>
<script lang="ts">
    import {caddyWritable, emitCaddy} from "../../lib/front-service/shop.front-service";
    import {onMount} from "svelte";
    import {goto} from '$app/navigation';

    let caddyArticles = [];
    let totalPrice = 0;
    onMount(async () => {
        caddyWritable.subscribe((allCaddyArticles) => {
            caddyArticles = allCaddyArticles
            totalPrice = getTotalPrice();
        });
        await emitCaddy();
    });
    const getTotalPrice = (): number => {
        let total = 0;
        for (const {article, quantity} of caddyArticles) {
            total += article.price * quantity;
        }
        return total;
    }

    const onAddCaddy = async (articleId: number) => {
        await fetch('/api/user/caddy', {
            method: 'post',
            body: JSON.stringify({
                articleId: articleId
            })
        });
        await emitCaddy();
    }
    const onRemoveCaddy = async (articleId: string) => {
        await fetch('/api/user/caddy/remove/1/' + articleId, {
            method: 'delete',
        });
        await emitCaddy();
    }

    const onDeleteCaddy = async (articleId: number, quantity: number) => {
        await fetch('/api/user/caddy/remove/' + quantity + '/' + articleId, {
            method: 'delete',
        });
        await emitCaddy();
    }

    const onOrder = async () => {
        const res = await fetch('/api/order');
        const json = await res.json();
        goto(json.body.href);
    }
</script>
<div class="container">
    <div class="left-side text-black">
        <div class="row title">
            <div>

            </div>
            <div style="margin-left: 15px">
                Nom
            </div>
            <div>
                Quantité
            </div>
            <div>
                Prix
            </div>
        </div>
        {#each caddyArticles as caddyArticle}
            <div class="row">
                <div class="article-image">
                    <img src="/cdn/public/image/article/{caddyArticle.article.image}?width=100" alt="article-image"
                         class="article-image">
                </div>
                <div class="article-description">
                    <h3>
                        {caddyArticle.article.name}
                    </h3>
                    <h5> {caddyArticle.article.price / 100}€</h5>
                </div>
                <div class="quantity">
                    x{caddyArticle.quantity}
                </div>
                <div class="price">
                    {(caddyArticle.article.price / 100) * caddyArticle.quantity}€
                </div>
                <div class="manage">
                    <img src="/logo/delete.png" alt="supprimer"
                         on:click={()=>onDeleteCaddy(caddyArticle.article.id, caddyArticle.quantity)}>
                    <p on:click={()=>onRemoveCaddy(caddyArticle.article.id)}>-</p>
                    <p on:click={()=>onAddCaddy(caddyArticle.article.id)}>+</p>
                </div>
            </div>
        {/each}
    </div>
    <div class="right-side text-black">
        <div class="body">
            <h2>Total: {totalPrice / 100}€</h2>
            <div class="button" on:click={onOrder}>
                <img src="/logo/paypal.png" alt="paypal">
                <p>Payer avec paypal</p>
            </div>
        </div>
    </div>
</div>
<style lang="scss">
  .container {
    display: grid;
    grid-template-columns: 2fr 1fr;

    .left-side {
      background-color: white;
      margin: 0 15px;
      border-radius: 5px;
      padding: 15px;

      .title{
        min-height: 30px !important;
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
    }
    .right-side {
      .body {
        margin-top: 15px;
        background-color: white;
        text-align: center;
        border-radius: 5px;

        h2 {
          padding-top: 15px;
          margin: 0;
          padding-bottom: 15px;
        }

        .button {
          padding-top: 15px;
          padding-bottom: 15px;
          color: white;
          background-color: #0070BA;
          border-radius: 0 0 5px 5px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          width: 100%;

          img {
            width: 20px;
            height: 20px;
            filter: invert(1);
            margin-right: 5px;
          }

          p {
            margin: 0;
          }
        }

        .button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }
      }
    }
  }
</style>
