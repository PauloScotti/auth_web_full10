export async function httpRequest(url: string, options: RequestInit) {
    const BASE_URL = 'http://localhost:3030';
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.token) {
        url = `${BASE_URL}${url}`;
        options.headers = {
            ...options.headers,
            'Authorization': `Bearer ${user.token}`
        };
    }

    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error('HTTP request failed');
    }

    return response.json();
}