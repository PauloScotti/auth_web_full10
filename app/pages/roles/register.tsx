import { useState } from "react";
import AuthLayout from "~/components/auth.layout";
import { createRole } from "~/services/role.service";

export default function RegisterRolePage() {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const registerForm = {
        title: "Cadastro de Cargos",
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
                onChange: (value: string) => setDescription(value),
            }
        ]
    };

    async function handleSubmit() {
        console.log('Submitting role registration...');
        console.log('Name:', name);
        console.log('Description:', description);
        const response = await createRole(name, description);

        if (response.ok) {
            console.log('Role registered successfully');
        } else {
            console.error('Error registering role');
        }
    }

    return (
        <AuthLayout
            action={handleSubmit}
            dataForm={registerForm}
            showMessage={false}
            message=""
            messageType="success"
            route="/roles"
            navigationMessage="Voltar para lista de cargos"
            title="Cadastro de Cargos"
            actionTitle="Cadastrar Cargo"
        />
    );
}
