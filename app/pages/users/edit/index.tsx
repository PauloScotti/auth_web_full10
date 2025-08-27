import { useEffect, useState } from "react";
import AuthLayout from "~/components/auth.layout";
import { httpRequest } from "~/services/HttpApiService";
import type { User } from "~/types/user.type";

export default function EditUserPage({ params }: { params: { id: number } }) {
    const [user, setUser] = useState<User | null>(null);
    const [message, setMessage] = useState('');
    const [showMessage, setShowMessage] = useState(false);
    const [messageType, setMessageType] = useState<'error' | 'success'>('error');

    const handleInputChange = (field: keyof User, value: string) => {
        if (user) {
            setUser({ ...user, [field]: value });
        }
        console.table(user);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.table(user);
        if (user) {
            try {
                await httpRequest(`/users/${params.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(user),
                });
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
        setUser(null);
    };

    useEffect(() => {
        async function fetchUser() {
            try {
                const data = await httpRequest(`/users/${params.id}`, {
                    method: 'GET'
                });
                setUser(data);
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
        <AuthLayout
            dataForm={{
                fields: [
                    {
                        label: "Nome",
                        type: "text",
                        value: user.name,
                        onChange: (value: string) => handleInputChange("name", value)
                    },
                ],
            }}
            title="Editar Usuário"
            showMessage={showMessage}
            message={message}
            messageType={messageType}
            route="/users"
            navigationMessage="Voltar para lista de usuários"
            action={() => handleSubmit(new Event('submit') as unknown as React.FormEvent)}
            actionTitle="Salvar"
        />
    );
}
