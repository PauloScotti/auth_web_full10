import type { User } from "~/types/user.type";
import { httpRequest } from "./HttpApiService";

export async function UserService() {
    const getUsers = async (): Promise<User[]> => {
        const data = await httpRequest('/users', { method: 'GET' });
        return data;
    };

    const getUserById = async (id: number): Promise<User | null> => {
        const data = await httpRequest(`/users/${id}`, { method: 'GET' });
        return data;
    };

    const createUser = async (user: User): Promise<User> => {
        const data = await httpRequest('/users', {
            method: 'POST',
            body: JSON.stringify(user)
        });
        return data;
    };

    const updateUser = async (id: number, user: User): Promise<User> => {
        const data = await httpRequest(`/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(user)
        });
        return data;
    };

    const deleteUser = async (id: number): Promise<void> => {
        await httpRequest(`/users/${id}`, { method: 'DELETE' });
    };

    return {
        getUsers,
        getUserById,
        createUser,
        updateUser,
        deleteUser
    };
}
