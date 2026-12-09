import { api } from "./axios";
import type { Content } from "../interfaces/Content";

export async function createContent() {
    const { data } = await api.post("/Content/Create");
    return data;
}

export async function editContent(content: Content) {
    const { data } = await api.put(`/Content/Update/${content.postId}`);
    return data;
}

export async function deleteContent(content: Content) {
    const { data } = await api.delete(`/Content/Delete/${content.postId}`);
    return data;
}