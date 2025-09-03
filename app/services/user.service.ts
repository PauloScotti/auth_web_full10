import type { User } from "~/types/user.type";
import { httpRequest } from "./HttpApiService";

export const getUsers = async (): Promise<User[]> => {
    const data = await httpRequest('/users', { method: 'GET' });
    return data;
};

export const getUserById = async (id: number): Promise<User | null> => {
    try {
        const data = await httpRequest(`/users/${id}`, { method: 'GET' });
        return data;
    } catch (error) {
        console.error('Error fetching user by id:', error);
        return null;
    }
};

export const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
    const data = await httpRequest('/users', {
        method: 'POST',
        body: JSON.stringify(userData)
    });
    return data;
};

export const updateUser = async (id: number, userData: Partial<Omit<User, 'id'>>): Promise<User> => {
    const data = await httpRequest(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(userData)
    });
    return data;
};

export const deleteUser = async (id: number): Promise<void> => {
    await httpRequest(`/users/${id}`, { method: 'DELETE' });
};
