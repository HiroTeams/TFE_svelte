<script lang="ts" context="module">
    export const load = () => {

    }
</script>
<script lang="ts">
    import NavLink from './nav-link.component.svelte';
</script>
<div class="header">
    <div class="left-side">
        <a href="/">
            <img src="/logo/HiroTeamTextLogo.png" alt="HiroTeam text logo">
        </a>
    </div>
    <div class="right-side">
        <a href="/utilisateur/inscription" class="button">
            Inscription
        </a>
        <a href="/utilisateur/connexion" class="button connection">
            Connexion
        </a>
    </div>
</div>
<div class="nav-bar">
    <div class="left-side">
        <ul>
            <li>
                <NavLink href="/">Accueil</NavLink>
            </li>
            <li>
                <NavLink href="/boutique">Boutique</NavLink>
            </li>
            <li>
                <NavLink href="/nos-plugins">Nos plugins</NavLink>
            </li>
            <li>
                <NavLink href="/contact">Contact</NavLink>
            </li>
        </ul>
    </div>
    <div class="right-side">
        <form>
            <input type="text" placeholder="Recherche">
            <button class="button">
                <img src="/logo/search.png" alt="recherche">
            </button>
        </form>

    </div>
</div>
<style lang="scss">
  .header {
    background-color: #B31C23;
    height: 75px;
    border-bottom: solid 1px black;
    display: flex;

    .left-side {
      margin-top: 8px;
      margin-left: 30px;

      a {
        height: 100%;
      }

      img:hover {
        cursor: pointer;
        transition: 1s;
        transform: scale(1.05);
      }
    }

    .right-side {
      margin: 0;
      display: flex;
      justify-content: flex-end;
      width: 100%;

      .button {
        text-decoration: none;
        color: white;
        background-color: rgba(92, 0, 9, 0.5);
        border: solid 1px black;
        align-items: center;
        text-align: center;
        font-size: 25px;
        padding-left: 30px;
        padding-right: 30px;
        cursor: pointer;
        display: flex;
        font-family: "SyperMercadoOne";
      }

      .button:hover {
        box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.62)
      }

      .connection {
        border-left: none;
      }
    }
  }

  .nav-bar {
    height: 50px;
    border-bottom: solid 1px black;
    display: flex;
    justify-content: space-between;
    margin: 0;

    .left-side {
      margin-top: auto;
      margin-bottom: auto;
      height: 100%;

      ul {
        display: flex;
        list-style-type: none;
        margin: 0 0 0 34px;
        padding: 0;
        height: 100%;

        li {
          margin-top: auto;
          margin-bottom: auto;
          margin-right: 15px;
          font-family: "SyperMercadoOne";
        }
      }
    }

    .right-side {
      margin-right: 30px;
      form{
        width: 100%;
        height: 100%;
        display: flex;
        border-right: solid 1px black;
        border-left: solid 1px black;
        padding-left: 15px;
      }
      input {
        padding: 0;
        border: unset;
        height: 100%;
        border-radius: 0;
        font-size: 16px;
        width: 100%;
        transition: 1s;
      }
      input:focus{
        padding-right: 300px;
        outline: none !important;
      }

      .button {
        background-color: #B31C23;
        border-radius: 0;
        display: flex;
        align-items: center;
        border: unset;
        border-right: solid 1px black;;
        border-left: black solid 2px;
        img {
          margin-left: 5px;
        }
      }
    }
  }
</style>
