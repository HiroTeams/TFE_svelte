<script lang="ts">
    import SubNav from '$lib/component/sub-navbar.component.svelte';
    export let categories = [
        {name: 'Plugin'},
        {name: 'Map'},
        {name: 'Texture'}
    ];
</script>
<SubNav title="Boutique"/>
<div class="container-out normal-font">
    <div class="container-in">
        <div class="container-header">
            <div class="left-side text-light">


            </div>
            <div class="right-side text-white">
                <p>15 articles</p>
                <div class="caddy-button button-shadow">
                    <img src="/image/shopping.svg" alt="panier" width="25px"> <p>Panier</p>
                </div>
            </div>
        </div>

        <div class="container-body">
            <div class="category-navbar">
               <ul>
                   {#each categories as category}
                    <li>{category.name}</li>
                   {/each}
               </ul>
            </div>
            <div class="content-item-box">

            </div>
        </div>
    </div>
</div>

<style lang="scss">
    .container-out{
      height: 80vh;
      background-color: #5c0009;
      display: flex;
      justify-content: center;
      .container-in{
        width: 80%;
        margin: 0;
      }
      .container-header{
        width: 100%;
        display: flex;
        justify-content: space-between;
        height: 75px;
        border-bottom: white solid 2px;
        .right-side{
          display: flex !important;
          height: 100%;
          align-items: end;
          p{
            margin-right: 5px;
            margin-bottom: 13px;
          }
          .caddy-button{
            display: flex;
            background-color: #B31C23;
            border-radius: 5px;
            padding-right: 15px;
            padding-left: 15px;
            margin-bottom: 3px;
            cursor: pointer;
            img{
              filter: invert(1);
            }
            p{
                margin: 10px;
            }
          }

        }
      }
      .container-body{
        display: flex;
        width: 100%;
        margin-top: 25px;
      }
      .category-navbar{
        width: 25%;
        ul{
          list-style-type: none;
          margin: 0;
          padding: 0;
          width: 100%;
          li{
            border: black 1px solid;
            padding-top: 10px;
            padding-bottom: 10px;
            text-align: center;
            background-color: white;
          }
        }
      }
      .content-item-box{
        width: 75%;
      }
    }
</style>
