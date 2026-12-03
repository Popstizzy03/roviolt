import { env } from 'cloudflare:workers';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { getDb } from '#lib/server/db/index.ts';

export const createAuth = (platformEnv?: Cloudflare.Env) => {
	const runtimeEnv = platformEnv ?? env;

	return betterAuth({
		baseURL: runtimeEnv.ORIGIN,
		secret: runtimeEnv.BETTER_AUTH_SECRET,
		emailAndPassword: { enabled: true },
		socialProviders: {
			github: {
				clientId: runtimeEnv.GITHUB_CLIENT_ID,
				clientSecret: runtimeEnv.GITHUB_CLIENT_SECRET
			}
		},
		database: drizzleAdapter(getDb(runtimeEnv.headrovioltdb), { provider: 'sqlite' })
	});
};

// Used by `pnpm run auth:schema` CLI only
export const auth = createAuth();
