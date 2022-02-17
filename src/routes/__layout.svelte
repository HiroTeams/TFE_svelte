<script lang="ts">
    import Header from '$lib/component/header.component.svelte';
    import Footer from '$lib/component/footer.component.svelte';
</script>
<Header/>
<slot/>
<Footer/>

<style lang="scss">
  :global(.shake) {
    animation: shake 0.5s;
    animation-iteration-count: infinite;
  }

  @keyframes shake {
    0% {
      transform: translate(1px, 1px);
    }
    10% {
      transform: translate(-1px, -2px);
    }
    20% {
      transform: translate(-3px, 0px);
    }
    30% {
      transform: translate(3px, 2px);
    }
    40% {
      transform: translate(1px, -1px);
    }
    50% {
      transform: translate(-1px, 2px);
    }
    60% {
      transform: translate(-3px, 1px);
    }
    70% {
      transform: translate(3px, 1px);
    }
    80% {
      transform: translate(-1px, -1px);
    }
    90% {
      transform: translate(1px, 2px);
    }
    100% {
      transform: translate(1px, -2px);
    }
  }

  @keyframes -global-translateDown {
    0% {
      transform: translateY(-75px);
    }
    100% {
      transform: translateY(0);
    }
  }

  :global(.bold) {
    font-weight: bold;
  }

  :global(.border-red) {
    border: red solid 1px !important;
  }

  :global(.text-white) {
    color: white;
  }

  :global(.text-black) {
    color: black;
  }

  :global(.text-light) {
    color: #f8f9fa;
  }

  :global(.title-font) {
    font-family: "SuperMercadoOne";
  }

  :global(.normal-font) {
    font-family: "SourceSansPro";
  }

  :global(.button-shadow:hover) {
    box-shadow: 2px 2px 5px 0px rgba(0, 0, 0, 0.2);
  }

  :global(.show) {
    display: block !important;
  }
</style>
