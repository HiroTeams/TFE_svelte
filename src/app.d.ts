/// <reference types="@sveltejs/kit" />

// See https://kit.svelte.dev/docs#typescript
// for information about these interfaces
import type {SimpleUserModel} from "$lib/model/user/simple-user.model";

declare namespace App {
	interface Locals extends SimpleUserModel{
		id: string;
		email: string;
		username: string;
		role: string;
		randomHead?: string;
	}

	interface Platform {}

	interface Session extends SimpleUserModel {
		id: string;
		email: string;
		username: string;
		role: string;
    }

	interface Stuff {}
}
