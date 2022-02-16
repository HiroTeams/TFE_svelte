<script lang="ts">
    import {onMount} from "svelte";
    import {ArticleEntity} from "../../database/entities/article.entity";

    export let articles: Array<ArticleEntity> = [];
    onMount(async () => {
        const res = await fetch('/api/shop/seller/article', {credentials: "same-origin"})
        const json = await res.json();
        articles = json.body;
    });
</script>

<div class="container">
    {#each articles as article}
        <div class="item-box text-black">
            <h3>{article.name}</h3>
            <h5>{article.price / 100}€ - Quantité {article.quantity}</h5>
            <p>
                Categorie: {article.category.name} <br>
                {article.description}
            </p>
        </div>
    {/each}
</div>

<style lang="scss">
  .container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;

    .item-box {
      background-color: white;
      margin-left: 15px;
      border-radius: 5px;
    }
  }
</style>
