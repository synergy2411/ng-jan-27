"use strict";
// GENERICS
Object.defineProperty(exports, "__esModule", { value: true });
async function safeFetch(url, options) {
    try {
        const response = await fetch(url, { ...options });
        if (!response.ok) {
            return {
                ok: false,
                errorMessage: response.statusText,
                status: response.status,
            };
        }
        const data = await response.json();
        return { ok: true, data: data, status: response.status };
    }
    catch (err) {
        return {
            ok: false,
            errorMessage: err instanceof Error ? err.message : "Unknown Network Error",
        };
    }
}
async function getPost(postId) {
    const result = await safeFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
    if (!result.ok) {
        console.log("Error Caught : ", result.errorMessage);
        return;
    }
    console.log("Post Title : ", result.data.title);
}
getPost(199);
async function createPost() {
    const result = await safeFetch(`https://jsonplaceholder.typicode.com/posts`, {
        method: "POST",
        body: JSON.stringify({ title: "New Post Title", body: "..." }),
    });
    if (!result.ok) {
        console.log("Create - Error Caught : ", result.errorMessage);
        return;
    }
    console.log("Create Post Title : ", result.data);
}
createPost();
// async function fetchPosts() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts", {method : "POST", body : JSON.stringify(post)});
//   const data = (await response.json()) as Post[];
//   console.log("Data : ", data.length);
// }
// fetchPosts();
//# sourceMappingURL=index.js.map