import { api } from "./axios"
import type { User } from "../interfaces/User";

export async function login(user: Partial<User>) {
    const { data } = await api.post("/auth/login", user);
    return data;
}

export const getCsrfToken = async () => {
    await api.get("/auth/csrf");
};