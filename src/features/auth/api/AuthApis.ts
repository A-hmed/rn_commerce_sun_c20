import {apiClient} from "@/core/ApiClient.ts";
import {AuthResponse} from "@/features/auth/models/AuthResponse.ts";
import {tokenStorage} from "@/core/TokenStorage.ts";

export async function login(email: string, password: string): Promise<void> {
    let response = await apiClient.post<AuthResponse>("v1/auth/signin", {email, password})
    if (response.data.token) {
       await tokenStorage.save(response.data.token);
    }
    return;
}