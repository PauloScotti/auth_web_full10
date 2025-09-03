import { useEffect, useState } from "react";
import AuthLayout from "~/components/auth.layout";
import { httpRequest } from "~/services/HttpApiService";
import { updateRole } from "~/services/role.service";
import type { Role } from "~/types/role.type";

export default function EditRolePage({ params }: { params: { id: number } }) {
    const [role, setRole] = useState<Role | null>(null);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [message, setMessage] = useState('');
    const [showMessage, setShowMessage] = useState(false);
    const [messageType, setMessageType] = useState<'error' | 'success'>('error');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (role) {
            try {
                await updateRole(role.id, name, description);
                setMessage('Cargo atualizado com sucesso!');
                setMessageType('success');
            } catch (error) {
                console.error('Error updating role:', error);
                setMessage('Erro ao atualizar cargo.');
                setMessageType('error');
            }
            setShowMessage(true);
        }
    };

    const handleCancel = () => {
        setRole(null);
    };

    useEffect(() => {
        async function fetchRole() {
            try {
                const data = await httpRequest(`/roles/${params.id}`, {
                    method: 'GET'
                });
                setRole(data);
                setName(data.name);
                setDescription(data.description);
            } catch (error) {
                console.error('Error fetching role:', error);
            }
        }

        fetchRole();
    }, [params.id]);

    if (!role) {
        return <div>Loading...</div>;
    }

    return (
        <AuthLayout
            dataForm={{
                fields: [
                    {
                        label: "Nome",
                        type: "text",
                        value: name,
                        onChange: (value: string) => setName(value)
                    },
                    {
                        label: "Descrição",
                        type: "text",
                        value: description,
                        onChange: (value: string) => setDescription(value)
                    }
                ],
            }}
            title="Editar Cargo"
            showMessage={showMessage}
            message={message}
            messageType={messageType}
            route="/roles"
            navigationMessage="Voltar para lista de cargos"
            action={() => handleSubmit(new Event('submit') as unknown as React.FormEvent)}
            actionTitle="Salvar"
        />
    );
}
