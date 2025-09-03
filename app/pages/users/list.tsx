import { useEffect, useState } from "react";
import DeleteUserModal from "~/components/DeleteUserModal";
import { httpRequest } from "~/services/HttpApiService";
import type { User } from "~/types/user.type";

export default function ListUserPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const handleDeleteUser = (user: User) => {
        setUserToDelete(user);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (userToDelete) {
            deleteUser(userToDelete.id);
        }
        setIsDeleteModalOpen(false);
    };

    const handleCancelDelete = () => {
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
    };

    const handleDeleteModalClose = () => {
        setIsDeleteModalOpen(false);
        setUserToDelete(null);
    };

    const updateUser = (id: number) => {
        const user = users.find(user => user.id === id);
        if (user) {
            // Redirect to the edit page with the user ID
            window.location.href = `/users/edit/${id}`;
        }
    }

    const deleteUser = (id: number) => {
        const user = users.find(user => user.id === id);
        if (user) {
            // Show confirmation modal
            httpRequest(`/users/${id}`, {
                method: 'DELETE'
            }).then(() => {
                setUsers(users.filter(user => user.id !== id));
                handleDeleteModalClose();
            }).catch(error => {
                console.error('Error deleting user:', error);
            });
        }
    }

    useEffect(() => {
        async function fetchUsers() {
            try {
                const data = await httpRequest('/users', {
                    method: 'GET'
                });
                setUsers(data);
                console.log(users);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        }

        fetchUsers();
    }, []);

    return (
        <div className="grid grid-rows-[15%_1fr_15%] mx-32 py-4 text-white  min-h-screen">
            <header className="h-9 text-center text-2xl font-bold">
                <h3>Listagem de Usuários</h3>
            </header>

            <main className="flex flex-col w-full items-center">
                <nav className="mb-4">
                    <ul className="flex text-1 space-x-4">
                        <li>
                            <a href="/users" className="hover:underline">Usuários</a>
                        </li>
                        <li>
                            <a href="/roles" className="hover:underline">Cargos</a>
                        </li>
                    </ul>
                </nav>
                <section className="flex flex-col gap-4">
                    <div className="flex justify-end mb-4">
                        <button className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer" onClick={() => window.location.href = '/register'}>
                            Adicionar Usuário
                        </button>
                    </div>
                    <table className="min-w-full bg-white border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">ID</th>
                                <th className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">Nome</th>
                                <th className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">Usuário</th>
                                <th className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">Permissão</th>
                                <th className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user: any) => (
                                <tr key={user.id}>
                                    <td className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">{user.id}</td>
                                    <td className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">{user.name}</td>
                                    <td className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">{user.username}</td>
                                    <td className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">{user.roles && user.roles.length > 0 ? user.roles.map((role: any) => role.name).join(', ') : 'N/A'}</td>
                                    <td className="py-2 px-4 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 text-center">
                                        {/* svg de edição lápis e exclusão lixeira */}
                                        <button className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold cursor-pointer p-1 mr-1 rounded" onClick={() => updateUser(user.id)}>
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                            </svg>

                                        </button>
                                        <button className="bg-red-500 hover:bg-red-700 text-white font-bold cursor-pointer p-1 rounded" onClick={() => handleDeleteUser(user)}>
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                            </svg>

                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
                {isDeleteModalOpen && (
                    <DeleteUserModal
                        user={userToDelete}
                        onConfirm={handleConfirmDelete}
                        onCancel={handleCancelDelete}
                    />
                )}
            </main>

            <footer className="text-center absolute bottom-4 left-0 right-0">
                <p>© {new Date().getFullYear()} Minha Aplicação. Todos os direitos reservados.</p>
            </footer>
        </div>
    )
}