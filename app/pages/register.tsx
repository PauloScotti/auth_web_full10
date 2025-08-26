import { useState } from "react";
import { NavLink } from "react-router";
import { register } from "~/services/auth.service";

export default function LoginPage() {
    const [name, setName] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [showMessage, setShowMessage] = useState(false)

    async function signUp() {
        console.log('Tentativa de cadastro:')
        console.log(`Nome: ${name}, Usuário: ${username}, Senha: ${password}`)
        if (name === "" || name.length < 3) {
            console.log('Por favor, preencha o campo Nome.')
            setMessage('Por favor, preencha o campo Nome.')
            setShowMessage(true)
        } else if (username === "" || username.length < 3) {
            setMessage('Por favor, preencha o campo Usuário.')
            setShowMessage(true)
        } else if (password === "" || password.length < 6) {
            console.log(password.length)
            setMessage('A senha precisa ter pelo menos 6 caracteres.')
            setShowMessage(true)
        } else if (confirmPassword === "" || confirmPassword !== password) {
            setMessage('Por favor, as senhas não conferem.')
            setShowMessage(true)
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
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white">
            <div className="flex flex-col items-center justify-center gap-8 rounded-2xl w-full h-full max-w-xl border-b border-r p-6 bg-gray-950">
                <div className="text-2xl font-bold">Página de Cadastro</div>
                <div className="flex gap-2 flex-col w-full">
                    <label htmlFor="name">Nome:</label>
                    <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="text" id="name" onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="flex gap-2 flex-col w-full">
                    <label htmlFor="username">Usuário:</label>
                    <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="text" id="username" onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="flex gap-2 flex-col w-full">
                    <label htmlFor="password">Senha:</label>
                    <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="password" id="password" onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="flex gap-2 flex-col w-full">
                    <label htmlFor="confirm-password">Confirmar Senha:</label>
                    <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="password" id="confirm-password" onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer w-30" onClick={signUp}>
                    Entrar
                </button>
                <NavLink to="/" className="text-blue-500 hover:underline">
                    Já possui uma conta? Faça login
                </NavLink>
            </div>
            {showMessage && (
                <div className="absolute top-4 right-4 p-4 rounded-2xl border text-center bg-green-500 text-white border-gray-600">
                    {message}
                </div>
            )}
        </div>
    )
}