<script lang="ts">
    import NavLink from '../lib/component/nav-link.component.svelte';
    import {logout} from "../lib/front-service/auth.front-service";
    import {SimpleUserModel} from "../lib/model/user/simple-user.model";
    import {clickOutside} from "../lib/event/clickOutside";
    import {UserRoleEnum} from "../lib/enum/user-role.enum";
    import {getStores} from "$app/stores";
    import {getRandomMinecraftPseudo} from "../lib/utils/random-head.util";
    import {onMount} from "svelte";

    const { session } = getStores();

    export let user: SimpleUserModel|undefined = $session;
    onMount(() => {
        session.subscribe((newSession) => {
            if (newSession){
                const profilePicture = localStorage.getItem('ProfilePicture');
                if (!profilePicture){
                    newSession.randomHead = getRandomMinecraftPseudo();
                    localStorage.setItem('ProfilePicture', newSession.randomHead);
                }
            }
            user = newSession
        });
    })
    export const onLogout = async () => {
        await fetch('/api/user/logout', {method: 'POST', credentials: 'same-origin'});
        logout(session);
    }
    export const onOpenProfileDropdown = () => {
        document.getElementById("profilDropdown").classList.toggle("show");
    }
    export const onCloseProfileDropdown = () => {
        const profilDropdownClass = document.getElementById('profilDropdown').classList;
        if (profilDropdownClass.contains('show')) {
            profilDropdownClass.remove('show');
        }
    }
</script>
<div class="header" id="head">
    <div class="left-side">
        <a href="/">
            <img src="/logo/HiroTeamTextLogo.png" alt="HiroTeam text logo">
        </a>
    </div>
    <div class="right-side">
        {#if user}
            <div class="button profil-button">
                <img src="/image/magic-wand.png" alt="baguette-magique" width="45px">
                <p>Hey <span style="text-decoration: underline">{user.username}</span></p>
            </div>
            <button class="button connection" on:click={onOpenProfileDropdown} use:clickOutside
                    on:click_outside={onCloseProfileDropdown}>
                <img src="https://minotar.net/avatar/{user.randomHead}/45.png" alt="profilHead" class="profilHead">
                <p>Profil</p>
                <div id="profilDropdown" class="profil-dropdown">
                    <div class="profil-dropdown-in">
                        <a href="/utilisateur/profil" class="text-black">Mon profil</a>
                        <a href="/boutique/panier" class="text-black">Mon panier</a>
                        <a href="/utilisateur/mes-achats" class="text-black">Mes achats</a>


                        {#if user.role !== UserRoleEnum.CLIENT}
                            <a href="/utilisateur/espace-vendeur" class="text-black">Espace vendeur</a>
                        {/if}
                        <hr>
                        <a on:click={onLogout} href="#profilDropdown" class="text-black logout">
                            <img src="/image/turn-off.png" alt="déconnexion" width="45px">
                            <p>Deconnexion</p>
                        </a>
                    </div>

                </div>
            </button>
        {:else}
            <a href="/utilisateur/inscription" class="button">
                Inscription
            </a>
            <a href="/utilisateur/connexion" class="button connection">
                Connexion
            </a>
        {/if}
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
                <NavLink href="https://github.com/HiroshimaTeam">Nos plugins</NavLink>
            </li>
           <!-- <li>
                <NavLink href="/contact">Contact</NavLink>
            </li>-->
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
    height: 60px;
    border-bottom: solid 1px black;
    display: flex;

    .left-side {
      margin-top: 8px;
      margin-left: 30px;

      a {
        height: 100%;
      }
      img{
        object-fit: cover;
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
        font-family: "InterBold";
      }

      .button:hover {
        box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.62);
      }

      .profil-button {
        cursor: default;
        box-shadow: unset !important;
      }
      .profilHead {
        margin-right: 15px;
        border: solid 7px white;
        background-color: #5c0009;
        outline: black 1px solid;

      }

      .profil-dropdown {
        background-color: white;
        display: none;
        position: absolute;
        top: 0;
        right: 0;
        width: 140%;
        margin: 60px 0 0 0;
        z-index: 11;
        border: black solid 1px;
        box-shadow: 5px 5px 15px 5px rgba(0, 0, 0, 0.4);
        .profil-dropdown-in {
          position: relative;
          display: flex;
          flex-direction: column;
          hr {
            border-bottom: solid 1px black;
            width: 100%;
            margin: 0;
          }

          .text-black {
            padding: 5px;
            text-decoration: none;
          }

          .text-black:hover {
            text-decoration: underline;
          }

          .logout {
            background-color: #B31C23;
            color: white;
            padding-bottom: 0;
            height: 100%;
            img {
              margin-top: -2px;
            }

            p {
              margin-top: -5px;
              padding: 0;
              margin-bottom: 3px;
            }
          }
        }
      }


      .connection {
        border-left: none;
        position: relative;
      }

      .logout {
        align-items: end;
        background-color: unset;
        border: unset;
        box-shadow: unset !important;
        padding-bottom: 5px;

        img {
          margin-bottom: -14px;
        }
      }

      .logout:hover {
        text-decoration: underline;
      }
    }
  }

  .nav-bar {
    height: 45px;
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
          font-family: "InterBold";
        }
      }
    }

    .right-side {
      margin-right: 30px;

      form {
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

      input:focus {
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
