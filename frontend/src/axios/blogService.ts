import { api } from "./axios";
import type { Content } from "../interfaces/Content";

export async function createContent(content: Content) {
    const { data } = await api.post("/content/create", content);
    return data;
}

export async function editContent(content: Content) {
    const { data } = await api.put(`/content/update/${content.postId}`);
    return data;
}

export async function deleteContent(content: Content) {
    const { data } = await api.delete(`/content/delete/${content.postId}`);
    return data;
}

export async function getContent() {
    const { data } = await api.get("/content/all");
    return data;
}