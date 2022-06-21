<script lang="ts" context="module">
    export const router = false;
    export const load = ({params}) => {
        return {
            props: {
                categoryId: params.categoryId,
                page: params.page
            }
        }
    }
</script>

<script lang="ts">
    import {onMount} from "svelte";
    import {articlesWritable, emitArticles} from "$lib/front-service/shop.front-service";

    export let categoryId: number;
    export let page: number;
    let articles = [];
    onMount(() => {
        articlesWritable.subscribe((allArticles) => {
            articles = allArticles;
        });
        emitArticles(page, categoryId);
    });
</script>

<div class="container">
    {#each articles as article}
        <a href="/boutique/article/{article.id}/{article.name}" class="item-box text-black">
            <div class="image-container">
                <img src="/cdn/public/image/article/{article.image}?width=250" alt="article-image"
                     class="article-image">
            </div>
            <div class="item-content">
                <h3>{article.name}</h3>
                <h4><u>Autheur</u>: {article.user.username}</h4>
                <hr>
                <p class="article-info">
                    {article.price / 100}€
                    {#if article.quantity > -1}- Quantité {article.quantity - article.inCaddyQuantity}{/if} <br>
                </p>
                <p class="article-description">
                    {article.description}
                </p>
            </div>
        </a>
    {/each}
    <!-- <div>
         <p>=</p>
         <p>=</p>
     </div>!-->
</div>

<style lang="scss">
  .container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    margin-top: -15px;

    .item-box:hover {
      transform: scale(1.01);
      box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.62);
      outline: #B31C23 3px solid;
    }

    .item-box {
      transition: 100ms;
      margin: 15px;
      position: relative;
      background-color: white;
      border-radius: 5px 5px 5px 5px;
      text-decoration: unset;

      .image-container {
        position: absolute;
        margin: 0;
        width: 100%;
        display: flex;
        justify-content: center;
        z-index: 0;

        .article-image {
          background-color: rgb(0, 0, 0);
          border-radius: 5px 5px 0 0;
          width: 100%;
          max-height: 150px;
          object-fit: cover;
        }
      }

      .item-content {
        position: relative;
        z-index: 1;
        margin-top: 130px;
        border-radius: 0 0 5px 5px;
        background-color: white;
        padding: 5px;

        h3 {
          margin: 0;
          padding-top: 5px;
        }

        h4 {
          margin: 0;
        }

        hr {
          border-top: solid black 1px;
        }

        .article-info {
          margin: 0;
        }

        .article-description {
          color: #434343;
          margin-top: 5px;
          margin-bottom: 5px;
          display: -webkit-box;
          max-width: 1fr;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }
    }
  }
</style>
