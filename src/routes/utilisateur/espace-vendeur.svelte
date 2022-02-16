<script lang="ts" context="module">
    import {RedirectResponse} from "../../lib/response/redirect.response";
    import {UserRoleEnum} from "../../lib/enum/user-role.enum";

    export const load = ({session}) => {
        if (!session) {
            return new RedirectResponse(302, 'Found', '/');
        }
        // @ts-ignore
        if (session.role === UserRoleEnum.CLIENT) {
            return new RedirectResponse(302, 'Found', '/');
        }
        return new RedirectResponse(302, 'Found', '/utilisateur/espace-vendeur/mes-articles');
    }
</script>
