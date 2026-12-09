import { createAuthClient } from "better-auth/react"
import { API_URL } from "./config"
export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: API_URL,
    fetchOptions: {
        credentials: "include"
    }
})