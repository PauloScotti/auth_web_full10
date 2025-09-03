import { useState } from "react"
import { useNavigate } from "react-router"
import AuthLayout from "~/components/auth.layout"
import { login } from "~/services/auth.service"

export default function LoginPage() {
    const [message, setMessage] = useState('')
    const [showMessage, setShowMessage] = useState(false)
    const [messageType, setMessageType] = useState<'error' | 'success'>('error')
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })

    const loginForm = {
        title: "Login",
        fields: [
            {
                label: "Usuário",
                type: "text",
                value: formData.username,
                onChange: (value: string) => setFormData({ ...formData, username: value })
            },
            {
                label: "Senha",
                type: "password",
                value: formData.password,
                onChange: (value: string) => setFormData({ ...formData, password: value })
            }
        ],
    }

    const navigate = useNavigate()

    async function signIn() {
        const response = await login(formData.username, formData.password)
        if (response) {
            setMessage('Login realizado com sucesso!')
            localStorage.setItem('user', JSON.stringify(response))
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
        <AuthLayout
            dataForm={loginForm}
            showMessage={showMessage}
            message={message}
            messageType={messageType}
            route="/users"
            navigationMessage="Acesse a lista de usuários"
            title="Página de Acesso"
            action={signIn}
            actionTitle="Entrar"
        />
    )
}