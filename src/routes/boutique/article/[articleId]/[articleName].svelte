<script lang="ts" context="module">
    export const load = async ({params, fetch}) => {
        const articleId = params.articleId;
        const res = await fetch(`/api/shop/article/${articleId}`);
        const json = await res.json();
        return {
            props: {
                article: json.body
            }
        }
    }
</script>

<script>
    import {emitCaddy} from "$lib/front-service/shop.front-service";
    import {getStores} from "$app/stores";
    import {goto} from "$app/navigation";

    export let article;
    let successAddCaddy = false;

    const {session} = getStores();

    const onAddCaddy = async () => {
        if (!$session){
            goto('/utilisateur/connexion')
            return;
        }
        successAddCaddy = false;
        await fetch('/api/user/caddy', {
            method: 'post',
            body: JSON.stringify({
                articleId: article.id
            })
        });
        await emitCaddy();
        successAddCaddy = true;
    }
</script>

<div class="container text-black">
    <div class="left-side">
        <div class="header">
            <img src="/cdn/public/image/article/{article.image}" alt="article-image">
        </div>
        <div class="body">
            <h2>{article.name}</h2>
            <h4><u>Autheur</u>: {article.user.username}</h4>
            <p>{article.description}</p>
        </div>
    </div>
    <div class="right-side">
        <div class="body">
            <h2>{article.price / 100}€</h2>
            <div class="button" on:click={onAddCaddy}>
                Ajouter au panier
            </div>
        </div>
        {#if successAddCaddy}
            <div class="success-text">
                <p>
                    Vous avez bien ajouter cette article
                </p>
            </div>
        {/if}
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

      h2, h4 {
        margin: 0;
      }

      img {
        border-radius: 5px 5px 0 0;
        object-fit: cover;
        width: 100%;
        max-height: 450px;
      }

      .body {
        margin: 15px;
      }
    }

    .right-side {
      display: flex;
      flex-direction: column;

      .body {
        margin-top: 15px;
        background-color: white;
        text-align: center;
        border-radius: 5px;
        z-index: 10 !important;

        h2 {
          padding-top: 15px;
          margin: 0;
          padding-bottom: 15px;
        }

        .button {
          padding-top: 15px;
          padding-bottom: 15px;
          color: white;
          background-color: #B31C23;
          border-radius: 0 0 5px 5px;
          cursor: pointer;
        }

        .button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }
      }

      .success-text {
        background-color: green;
        border-radius: 5px;
        padding-bottom: 10px;
        padding-top: 10px;
        margin-top: -5px;
        animation: translateDown 0.5s;
        color: white;

        p {
          padding-right: 25px;
          padding-left: 25px;
          margin: 0;
        }
      }
    }
  }
</style>