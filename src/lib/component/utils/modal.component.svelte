<script>
    import {isShowModal} from "../../../store";
    import {clickOutside} from "../../event/clickOutside";
    export const toggleModal = () => {
        isShowModal.set(!$isShowModal);
    }
</script>

{#if $isShowModal}

    <div class='modal'>
        <div class='content' use:clickOutside on:click_outside={toggleModal}>
            <slot />
        </div>
    </div>
{/if}

<style>
    @font-face {
        font-family: "SyperMercadoOne";
        src: url("../../../../static/font/SupermercadoOne-Regular.ttf");
    }
    @font-face {
        font-family: "SourceSansPro";
        src: url("../../../../static/font/SourceSansPro-Regular.ttf");
    }
    .modal {
        background-color: rgba(0, 0, 0, 0.2);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 100;
    }
</style>
