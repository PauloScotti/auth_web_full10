const BASE_URL = 'http://localhost:3030';

export async function login(username: string, password: string) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        throw new Error('Login failed');
    }

    return response.json();
}

export async function register(name: string, username: string, password: string) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const response = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, username, password }),
    });

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    return response.json();
}

export async function updateUser(id: number, name: string, roles: { id: number; name: string }[]) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const response = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, roles }),
    });

    if (!response.ok) {
        throw new Error('Update failed');
    }

    return response.json();
}