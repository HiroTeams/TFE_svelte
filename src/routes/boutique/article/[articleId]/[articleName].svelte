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
    export let errorsMessages = [];

    const {session} = getStores();

    const onAddCaddy = async () => {
        if (!$session){
            goto('/utilisateur/connexion')
            return;
        }
        errorsMessages = [];
        successAddCaddy = false;
        const res = await fetch('/api/user/caddy', {
            method: 'post',
            body: JSON.stringify({
                articleId: article.id
            })
        });
        const json = await res.json();
        if (res.status === 200){
            await emitCaddy();
            successAddCaddy = true;
            article.inCaddyQuantity++;
        } else {
            successAddCaddy = false;
            errorsMessages = json.message;
            console.log(errorsMessages)
        }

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
            {#if article.quantity > -1}<h5>Quantité {article.quantity - article.inCaddyQuantity}</h5>{/if}
            <div class="button" on:click={onAddCaddy}>
                Ajouter au panier
            </div>
        </div>
        {#if successAddCaddy}
            <div class="success-text">
                <p>
                    Vous avez bien ajouté cette article
                </p>
            </div>
        {/if}
        {#if errorsMessages.length !== 0}
            <div class="errorContainer text-white">
                <p>
                    {#each errorsMessages as error}
                        {error} <br>
                    {/each}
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
          padding-bottom: 5px;
        }
        h5{
          margin: 0;
          padding-bottom: 10px;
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
      .errorContainer {

        background-color: red;
        border-radius: 5px;
        padding-bottom: 20px;
        padding-top: 20px;
        margin-top: -5px;
        z-index: 0;
        animation: translateDown 0.5s;

        p {
          padding-right: 25px;
          padding-left: 25px;
          margin: 0;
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
