import { useEffect, useState } from "react";
import AuthLayout from "~/components/auth.layout";
import { updateUser } from "~/services/auth.service";
import { httpRequest } from "~/services/HttpApiService";
import type { User } from "~/types/user.type";

export default function EditUserPage({ params }: { params: { id: number } }) {
    const [user, setUser] = useState<User | null>(null);
    const [name, setName] = useState('');
    const [roles, setRoles] = useState<{ id: number; name: string }[]>([]);
    const [selectedRoles, setSelectedRoles] = useState<{ id: number; name: string }[]>([]);

    const [message, setMessage] = useState('');
    const [showMessage, setShowMessage] = useState(false);
    const [messageType, setMessageType] = useState<'error' | 'success'>('error');

    const getRoles = async () => {
        try {
            const data = await httpRequest('/roles', {
                method: 'GET'
            });
            setRoles(data);
        } catch (error) {
            console.error('Error fetching roles:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            try {
                await updateUser(user.id, name, selectedRoles);
                setMessage('Usuário atualizado com sucesso!');
                setMessageType('success');
            } catch (error) {
                console.error('Error updating user:', error);
                setMessage('Erro ao atualizar usuário.');
                setMessageType('error');
            }
            setShowMessage(true);
        }
    };

    const handleCancel = () => {
        window.location.href = '/users';
    };

    useEffect(() => {
        async function fetchUser() {
            try {
                const data = await httpRequest(`/users/${params.id}`, {
                    method: 'GET'
                });
                await getRoles();
                setUser(data);
                setName(data.name);
            } catch (error) {
                console.error('Error fetching user:', error);
            }
        }

        fetchUser();
    }, [params.id]);

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white">
            <div className="flex flex-col items-center gap-8 rounded-2xl w-full h-[627px] max-w-xl border-b border-r p-6 bg-gray-950">
                <h1 className="text-3xl font-bold">Editar Usuário</h1>
                <div className="w-full flex flex-col items-center gap-8">
                    <div className="flex gap-2 flex-col w-full">
                        <label className="text-white font-semibold" htmlFor="name">
                            Nome
                        </label>
                        <input
                            className="form-input bg-gray-800 text-white border border-gray-600 rounded p-2"
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 flex-col w-full">
                        <label className="text-white font-semibold" htmlFor="roles">
                            Permissões
                        </label>
                        <select
                            className="form-select bg-gray-800 text-white border border-gray-600 rounded p-2"
                            id="roles"
                            multiple
                            value={selectedRoles.map(role => String(role.id))}
                            onChange={(e) => {
                                const selectedOptions = Array.from(e.target.selectedOptions);
                                const roles = selectedOptions.map(option => ({
                                    id: Number(option.value),
                                    name: option.label
                                }));
                                setSelectedRoles(roles);
                            }}
                        >
                            {roles.map((role, index) => (
                                <option key={index} value={role.id}>
                                    {role.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex items-center justify-between mt-8 w-96">
                    <button
                        className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer w-1/2"
                        type="button"
                        onClick={handleSubmit}
                    >
                        Salvar
                    </button>
                    <button
                        className=" bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded cursor-pointer w-1/2 ml-4"
                        type="button"
                        onClick={handleCancel}
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
}
