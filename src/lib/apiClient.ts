export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
    const answer = await fetch(path,options);

    if(!answer.ok){
        throw new Error(`Request failed (${answer.status})`);
    }

    return (await answer.json()) as T;
}