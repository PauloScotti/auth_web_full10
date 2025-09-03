import { useState } from "react";
import AuthLayout from "~/components/auth.layout";
import { register } from "~/services/auth.service";

export default function LoginPage() {
    const [name, setName] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [showMessage, setShowMessage] = useState(false)

    const registerForm = {
        title: "Cadastro",
        fields: [
            {
                label: "Nome",
                type: "text",
                value: name,
                onChange: (value: string) => setName(value)
            },
            {
                label: "Usuário",
                type: "text",
                value: username,
                onChange: (value: string) => setUsername(value)
            },
            {
                label: "Senha",
                type: "password",
                value: password,
                onChange: (value: string) => setPassword(value)
            },
            {
                label: "Confirmar Senha",
                type: "password",
                value: confirmPassword,
                onChange: (value: string) => setConfirmPassword(value)
            },
        ],
    }

    async function signUp() {
        if (name === "" || name.length < 3) {
            setMessage('Por favor, preencha o campo Nome.')
            setShowMessage(true)
            return;
        } else if (username === "" || username.length < 3) {
            setMessage('Por favor, preencha o campo Usuário.')
            setShowMessage(true)
            return;
        } else if (password === "" || password.length < 6) {
            setMessage('A senha precisa ter pelo menos 6 caracteres.')
            setShowMessage(true)
            return;
        } else if (confirmPassword === "" || confirmPassword !== password) {
            setMessage('Por favor, as senhas não conferem.')
            setShowMessage(true)
            return;
        }

        try {
            await register(name, username, password);
            setMessage(`Usuário cadastrado com sucesso!\nNome: ${name}\nUsuário: ${username}`);
            setShowMessage(true)
        } catch (error) {
            setMessage(`Erro ao cadastrar usuário`);
            setShowMessage(true)
        }

        setTimeout(() => {
            setShowMessage(false)
        }, 3000)
    }

    return (
        <AuthLayout
            dataForm={registerForm}
            showMessage={showMessage}
            message={message}
            messageType='success'
            route="/"
            navigationMessage="Já possui uma conta? Acesse"
            title="Página de Cadastro"
            action={signUp}
            actionTitle="Cadastrar"
        />
    )
}