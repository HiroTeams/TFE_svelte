<script lang="ts">
    import Modal from '$lib/component/utils/modal.component.svelte';
    import {isShowModal} from "../../../../store";
    import {categoriesWritable, emitUserArticles} from "../../../front-service/shop.front-service";
    import {isValidForm} from "../../../utils/dto-validation.util";
    import {AddArticleDto} from "../../../dto/add-article.dto";
    import {encode} from "base64-arraybuffer";

    export const toggleModal = () => {
        isShowModal.set(!$isShowModal);
    }
    let errorsMessages: Array<string> = [];
    let categories: Category[] = [];
    let imageInput;
    let image;
    let placeholder;
    let showImage = false;
    let noQuantity = true;

    let fileInput;
    let fileText = "Fichier de l'article";

    const onOpenModal = async () => {
        showImage = false;
        fileText = "Fichier de l'article";
    }
    categoriesWritable.subscribe((allCategories) => categories = allCategories);
    isShowModal.subscribe((value) => value && onOpenModal());


    export function onAdd(type: 'image' | 'file') {
        switch (type) {
            case "image":
                var file = imageInput.files[0];
                if (file) {
                    showImage = true;

                    const reader = new FileReader();
                    reader.addEventListener("load", function () {
                        image.setAttribute("src", reader.result);
                    });
                    reader.readAsDataURL(file);

                    return;
                }
                showImage = false;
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

    const onAddArticle = async (e) => {
        errorsMessages = [];
        const formData = new FormData(e.target);
        const data = {};
        for (let field of formData) {
            const [key, value] = field;
            data[key] = value;
            document.getElementById(key).classList.remove('border-red');
        }
        if (noQuantity){
            data.quantity = -1;
        }
        const select = document.getElementById('categoryId');
        const value = select.options[select.selectedIndex].value;
        data.categoryId = +value;
        if (data.price) {
            data.price = +data.price;
        }
        if (data.quantity && !noQuantity) {
            data.quantity = +data.quantity;
        }
        if (data.image.name === '') {
            delete data.image;
        } else {
            data.imageName = data.image.name;
            data.image = encode(await data.image.arrayBuffer());
        }
        console.log(data)
        let errors = await isValidForm(new AddArticleDto(data));
        errors.splice(errors.indexOf('fileName'))
        if (data.file.name === '') {
            errors.push('fileContainer')
        }
        if (errors.length !== 0) {
            for (const id of errors) {
                document.getElementById(id).classList.add('shake', 'border-red');
                setTimeout(() => {
                    document.getElementById(id).classList.remove('shake');
                }, 350)
            }
            return;
        }
        data.price = data.price * 100;
        data.fileName = data.file.name;
        data.file = encode(await data.file.arrayBuffer());
        const submit = await fetch('/api/shop/seller/article', {
            method: 'post',
            body: JSON.stringify(data)
        });
        if (submit.status === 201) {
            await emitUserArticles();
            toggleModal();
        }
    }
</script>

<Modal>
    <div class="container">
        <div class="container-header">
            <h2>Ajouter un article</h2>
        </div>
        <hr>
        <form on:submit|preventDefault={onAddArticle}>
            <div class="container-body">
                <ul class="form-control file-control image">
                    <div>
                        <input type="file" id="image" name="image" class="form-control-item" bind:this={imageInput}
                               on:change={()=>onAdd('image')} title="" accept="image/png, image/gif, image/jpeg">
                        {#if showImage}
                            <img bind:this={image} src="" alt="Aperçu"/>
                        {:else}
                            <span bind:this={placeholder}>
                                Ajouter une image (optionnel)
                            </span>
                        {/if}
                    </div>
                </ul>
                <ul class="form-control">
                    <label for="name" class="form-control-item">Nom de l'article</label>
                    <input type="text" id="name" name="name" class="form-control-item">
                </ul>
                <ul class="form-control">
                    <label for="description" class="form-control-item">Description</label>
                    <textarea id="description" name="description" class="form-control-item"></textarea>
                </ul>
                <ul class="form-control">
                    <label for="price" class="form-control-item">Prix</label>
                    <input type="number" step="0.01" id="price" name="price" class="form-control-item">
                </ul>
                {#if !noQuantity}
                    <ul class="form-control">
                        <label for="quantity" class="form-control-item">Quantitité</label>
                        <input type="number" id="quantity" name="quantity" class="form-control-item">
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
                            <option value="{category.id}">{category.name}</option>
                        {/each}
                    </select>
                </ul>
                <ul class="form-control file-control file" id="fileContainer">
                    <label for="file" class="form-control-item" id="fileLabel">{fileText}</label>
                    <input type="file" id="file" name="file" class="form-control-item"
                           bind:this={fileInput} on:change={() => onAdd('file')}
                    >
                </ul>
            </div>
            <br>
            <hr>
            <div class="container-footer">
                <div on:click={toggleModal} class="button return-button normal-font">Retour</div>
                <button type="submit" class="button add-button normal-font">Ajouter</button>
            </div>
        </form>
    </div>
</Modal>

<style lang="scss">

  h2 {
    font-family: 'SuperMercadoOne';
  }

  label {
    font-family: 'SourceSansPro';
  }

  .container {
    width: 40vw;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.4);

    hr {
      margin-top: -15px;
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

    .file-control {
      div {
        width: 80%;
        border: 2px solid #ddd;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: #ccc;
        height: 100px;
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
        max-height: 100px;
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

      .return-button {
        background-color: red;
      }

      .add-button {
        background-color: green;
      }
    }
  }
</style>
