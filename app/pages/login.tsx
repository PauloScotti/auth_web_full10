import { useState } from "react"
import { NavLink, useNavigate } from "react-router"
import { login } from "~/services/auth.service"

export default function LoginPage() {
    const [message, setMessage] = useState('')
    const [showMessage, setShowMessage] = useState(false)
    const [messageType, setMessageType] = useState('error')

    const navigate = useNavigate()

    let username = ''
    let password = ''

    async function signIn() {
        const response = await login(username, password)
        if (response) {
            setMessage('Login realizado com sucesso!')
            setShowMessage(true)
            setMessageType('success')
            setTimeout(() => {
                navigate('users')
            }, 2000)
        } else {
            setMessage('Login/senha inválido(a)!')
            setMessageType('error')
            setShowMessage(true)
        }

        setTimeout(() => {
            setShowMessage(false)
        }, 3000)
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white">
            <div className="flex flex-col items-center justify-between gap-8 rounded-2xl w-full h-[527px] max-w-xl border-b border-r p-6 bg-gray-950">
                <div className="text-2xl font-bold">Página de Acesso</div>
                <div className="w-full flex flex-col items-center gap-8">
                    <div className="flex gap-2 flex-col w-full">
                        <label htmlFor="text">Usuário:</label>
                        <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="text" id="text" onChange={(e) => username = e.target.value} />
                    </div>
                    <div className="flex gap-2 flex-col w-full">
                        <label htmlFor="password">Senha:</label>
                        <input className="bg-gray-800 text-white border border-gray-600 rounded p-2" type="password" id="password" onChange={(e) => password = e.target.value} />
                    </div>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer w-30" onClick={signIn}>
                        Entrar
                    </button>
                </div>
                <NavLink to="/register" className="text-blue-500 hover:underline">
                    Não possui uma conta? Cadastre-se
                </NavLink>
            </div>
            {showMessage && (
                <div className={`absolute top-4 right-4 p-4 rounded-2xl border text-center text-white border-gray-600 ${messageType === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
                    {message}
                </div>
            )}
        </div>
    )
}