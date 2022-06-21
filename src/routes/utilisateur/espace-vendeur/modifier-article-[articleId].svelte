<script lang="ts" context="module">
    import type {Load} from "@sveltejs/kit";
    import {RedirectResponse} from "../../../lib/response/redirect.response";

    export const load: Load = async ({params, fetch, session}) => {
        const {articleId} = params;
        const res = await fetch('/api/shop/article/ ' + articleId);
        const json = await res.json();
        if (json.status !== 200) {
            return new RedirectResponse(302, 'Found', './mes-articles');
        }
        const body = json.body;
        if (session.id !== body.userId) {
            return new RedirectResponse(302, 'Found', './mes-articles');
        }
        return {
            props: {
                article: body,
                articleId: +articleId
            }
        };
    }
</script>
<script lang="ts">
    import {onMount} from "svelte";
    import {categoriesWritable, emitCategories, emitUserArticles} from "../../../lib/front-service/shop.front-service";
    import {formToObject} from "../../../lib/utils/form.util";
    import {encode} from "base64-arraybuffer";
    import {isValidForm} from "../../../lib/utils/dto-validation.util";
    import {UpdateArticleDto} from "../../../lib/dto/update-article.dto";
    import {goto} from '$app/navigation';

    export let originalArticle;
    export let article;
    export let articleId;

    let categories = [];
    let imageInput;
    let image;
    let placeholder;
    let noQuantity = true;

    let isImageModified = false;

    let fileInput;
    let fileText = "Fichier de l'article";

    const onUpdateArticle = async (e) => {
        const formData = new FormData(e.target);
        const data = formToObject(formData);
        if (noQuantity) {
            data.quantity = -1;
        }
        const select = document.getElementById('categoryId');
        const value = select.options[select.selectedIndex].value;
        data.categoryId = +value;
        if (data.price) {
            data.price = +data.price * 100;
        }
        if (data.quantity && !noQuantity) {
            data.quantity = +data.quantity;
        }
        for (const [key, value] of Object.entries(data)) {
            if (originalArticle[key] === value) {
                delete data[key];
            }
        }
        if (data.image.name === '') {
            delete data.image;
        } else {
            data.imageName = data.image.name;
            data.image = encode(await data.image.arrayBuffer());
        }
        if (data.file.name === '') {
            delete data.file;
        } else {
            data.fileName = data.file.name;
            data.file = encode(await data.file.arrayBuffer());
        }
        if (Object.keys(data).length === 0) return;
        let errors = await isValidForm(new UpdateArticleDto(data));
        errors.splice(errors.indexOf('id'))
        if (errors.length !== 0) {
            for (const id of errors) {
                document.getElementById(id).classList.add('shake', 'border-red');
                setTimeout(() => {
                    document.getElementById(id).classList.remove('shake');
                }, 350)
            }
            return;
        }
        data.id = articleId;
        const submit = await fetch('/api/shop/seller/article', {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
        if (submit.status === 200) {
            await emitUserArticles(0);
            goto('./mes-articles');
        }
    }
    onMount(() => {
        if (article.quantity > -1) {
            noQuantity = false
        }
        fileText = article.file;
        originalArticle = {...article};
        document.getElementById('fileLabel').classList.add('text-black');
        categoriesWritable.subscribe((newCategories) => categories = newCategories);
        emitCategories();
    })

    const onAdd = (type: 'image' | 'file') => {
        switch (type) {
            case "image":
                var file = imageInput.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.addEventListener("load", function () {
                        image.setAttribute("src", reader.result);
                    });
                    reader.readAsDataURL(file);

                    return;
                }
                break;
            case "file":
                var file = fileInput.files[0];
                if (file) {
                    fileText = file.name;
                    document.getElementById('fileLabel').classList.add('text-black')
                }
                break;
        }
    }
    export const onDelete = async () => {
        const submit = await fetch('/api/shop/seller/article/delete/' + articleId, {
            method: 'DELETE',
        });
        if (submit.status === 200) {
            await emitUserArticles(0);
            goto('./mes-articles');
        }
    }
</script>

<div class="container text-black">
    <div class="header">
        <h3>Modifier un article</h3>
        <h5 on:click={onDelete}>[x] Supprimer</h5>
    </div>
    <hr>
    <form on:submit|preventDefault={onUpdateArticle}>
        <div class="container-body">
            <ul class="form-control file-control image">
                <div>
                    <input type="file" id="image" name="image" class="form-control-item" bind:this={imageInput}
                           on:change={()=>onAdd('image')} title="" accept="image/png, image/gif, image/jpeg">
                    <img bind:this={image} src="/cdn/public/image/article/{article.image}?width=250" alt="Aperçu"/>
                </div>
            </ul>
            <ul class="form-control">
                <label for="name" class="form-control-item">Nom de l'article</label>
                <input type="text" id="name" name="name" class="form-control-item" value={article.name}>
            </ul>
            <ul class="form-control">
                <label for="description" class="form-control-item">Description</label>
                <textarea id="description" name="description" class="form-control-item"
                          value={article.description}></textarea>
            </ul>
            <ul class="form-control">
                <label for="price" class="form-control-item">Prix</label>
                <input type="number" step="0.01" id="price" name="price" class="form-control-item"
                       value={article.price/100}>
            </ul>
            {#if !noQuantity}
                <ul class="form-control">
                    <label for="quantity" class="form-control-item">Quantitité</label>
                    <input type="number" id="quantity" name="quantity" class="form-control-item"
                           value={article.quantity}>
                </ul>
            {/if}
            <ul class="form-control-checkbox">
                <input type="checkbox" id="noQuantity" bind:checked={noQuantity}>
                <label for="noQuantity">Pas de quantité (infini)</label>
            </ul>
            <ul class="form-control">
                <label for="categoryId" class="form-control-item">Categorie</label>
                <select id="categoryId">
                    {#each categories as category}
                        <option value="{category.id}"
                                selected={article.categoryId === category.id && 'selected'}>{category.name}</option>
                    {/each}
                </select>
            </ul>
            <div class="file-container">
                <ul class="form-control file-control file" id="fileContainer">
                    <label for="file" class="form-control-item" id="fileLabel">{fileText}</label>
                    <input type="file" id="file" name="file" class="form-control-item"
                           bind:this={fileInput} on:change={() => onAdd('file')}
                    >
                </ul>
                <div class="download-button">
                    <img src="/logo/download.svg" alt="download" width="60px">
                </div>
            </div>
        </div>
        <br>
        <hr>
        <div class="container-footer">
            <button type="submit" class="button add-button normal-font">Modifier</button>
        </div>
    </form>
</div>

<style lang="scss">
  .container {
    margin: 0 100px;
    background-color: white;
    padding: 15px;
    .header {
      h3 {
        margin: 0;
      }
      h5{
        margin: 0;
        color: red;
        cursor: pointer;
        font-size: 14px;
      }
      h5:hover{
        text-decoration: underline;
      }
    }

    form {
      textarea {
        font-family: 'SourceSansPro';
      }

      .container-body {
        margin-right: auto;
        margin-left: auto;
        width: 80%;

        .file-control {
          padding: 0;
          overflow: hidden;
        }

        .form-control:not(.file-control) {
          padding: 0;
          display: flex;
          flex-direction: column;

          input, textarea, select, {
            height: 30px;
            border-radius: 5px;
            border: solid 1px maroon;
            padding: 5px 10px;

          }

          textarea {
            height: 50px;
          }

          input:focus {
            outline: none !important;
          }

        }

        .form-control-checkbox {
          margin-top: -5px;
          padding-left: 0;
          padding-right: 0;
          display: flex;
          align-items: center;
        }
      }

      .file {
        width: 300px;
        min-height: 30px;
        border: 2px solid #ddd;
        margin-top: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: #ccc;
        max-height: 100px;
        position: relative;

        input {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          cursor: pointer !important;
        }

        input[type='file'] {
          opacity: 0;
        }
      }

      .image {
        margin-top: -20px;
      }

      .file-container {
        display: flex;

        .download-button {
          margin-top: 5px;
          margin-left: 20px;
          cursor: pointer;
          transition: 100ms;
        }

        .download-button:hover {
          transform: scale(1.05);
        }
      }

      .file-control {
        div {
          width: 60%;
          border: 2px solid #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: #ccc;
          height: 150px;
          position: relative;
          margin-top: 35px;
          margin-right: auto;
          margin-left: auto;

          input {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            cursor: pointer !important;
          }

          input[type='file'] {
            opacity: 0;
          }
        }

        img {
          max-height: 150px;
          width: 100%;
          object-fit: cover;
        }
      }

      .container-footer {
        display: flex;
        justify-content: end;
        margin-bottom: 15px;

        .button {
          margin-right: 15px;
          width: 150px;
          height: 50px;
          border: 1px solid black;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          font-size: 16px;
        }

        .button:hover {
          box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
        }

        .add-button {
          background-color: #b31c23;
        }
      }
    }
  }
</style>
