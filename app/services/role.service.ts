import type { Role } from "~/types/role.type";
import { httpRequest } from "./HttpApiService";

const BASE_URL = 'http://localhost:3030';

export const createRole = async (name: string, description: string) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const response = await fetch(`${BASE_URL}/roles`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, description }),
    });

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    return response.json();
};

export const getRoles = async (): Promise<Role[]> => {
    try {
        const response = await httpRequest('/roles', {
            method: 'GET'
        });
        return response;
    } catch (error) {
        console.error('Error fetching roles:', error);
        throw error;
    }
};

export const updateRole = async (roleId: number, name: string, description: string) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const response = await fetch(`${BASE_URL}/roles/${roleId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, description }),
    });

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    return response.json();
};

export const deleteRole = async (roleId: number) => {
    try {
        const response = await httpRequest(`/roles/${roleId}`, {
            method: 'DELETE'
        });
        return response;
    } catch (error) {
        console.error('Error deleting role:', error);
        throw error;
    }
};
