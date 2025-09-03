import { useEffect, useState } from "react";
import type { User } from "~/types/user.type";
import InputLayout from "./ImputLayout";

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (userData: UserFormData) => Promise<void>;
    user?: User | null;
    mode: 'create' | 'edit';
}

interface UserFormData {
    name: string;
    username: string;
    password: string;
    confirmPassword?: string;
}

export default function UserModal({ isOpen, onClose, onSubmit, user, mode }: UserModalProps) {
    const [formData, setFormData] = useState<UserFormData>({
        name: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState('');
    const [showMessage, setShowMessage] = useState(false);
    const [messageType, setMessageType] = useState<'error' | 'success'>('error');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (user && mode === 'edit') {
            setFormData({
                name: user.name,
                username: user.username,
                password: '',
                confirmPassword: ''
            });
        } else {
            setFormData({
                name: '',
                username: '',
                password: '',
                confirmPassword: ''
            });
        }
        setMessage('');
        setShowMessage(false);
    }, [user, mode, isOpen]);

    const validateForm = (): boolean => {
        if (formData.name === "" || formData.name.length < 3) {
            showError('Por favor, preencha o campo Nome com pelo menos 3 caracteres.');
            return false;
        }

        if (mode === 'create') {
            if (formData.username === "" || formData.username.length < 3) {
                showError('Por favor, preencha o campo Usuário com pelo menos 3 caracteres.');
                return false;
            }

            if (formData.password === "" || formData.password.length < 6) {
                showError('A senha precisa ter pelo menos 6 caracteres.');
                return false;
            }

            if (formData.confirmPassword === "" || formData.confirmPassword !== formData.password) {
                showError('Por favor, as senhas não conferem.');
                return false;
            }
        }

        return true;
    };

    const showError = (errorMessage: string) => {
        setMessage(errorMessage);
        setMessageType('error');
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 3000);
    };

    const showSuccess = (successMessage: string) => {
        setMessage(successMessage);
        setMessageType('success');
        setShowMessage(true);
        setTimeout(() => {
            setShowMessage(false);
            onClose();
        }, 2000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        try {
            await onSubmit(formData);
            const successMessage = mode === 'create'
                ? `Usuário ${formData.name} cadastrado com sucesso!`
                : `Usuário ${formData.name} atualizado com sucesso!`;
            showSuccess(successMessage);
        } catch (error) {
            const errorMessage = mode === 'create'
                ? 'Erro ao cadastrar usuário'
                : 'Erro ao atualizar usuário';
            showError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        if (!isLoading) {
            onClose();
        }
    };

    if (!isOpen) return null;

    const title = mode === 'create' ? 'Cadastrar Usuário' : 'Editar Usuário';
    const submitText = mode === 'create' ? 'Cadastrar' : 'Salvar';

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-gray-950 border border-gray-600 rounded-2xl p-6 w-full max-w-xl mx-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">{title}</h2>
                    <button
                        onClick={handleClose}
                        disabled={isLoading}
                        className="text-gray-400 hover:text-white text-2xl"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <InputLayout
                        type="text"
                        title="Nome"
                        value={formData.name}
                        changeHandler={(value: string) => setFormData({ ...formData, name: value })}
                    />

                    {mode === 'create' && (
                        <>
                            <InputLayout
                                type="text"
                                title="Usuário"
                                value={formData.username}
                                changeHandler={(value: string) => setFormData({ ...formData, username: value })}
                            />
                            <InputLayout
                                type="password"
                                title="Senha"
                                value={formData.password}
                                changeHandler={(value: string) => setFormData({ ...formData, password: value })}
                            />
                            <InputLayout
                                type="password"
                                title="Confirmar Senha"
                                value={formData.confirmPassword || ''}
                                changeHandler={(value: string) => setFormData({ ...formData, confirmPassword: value })}
                            />
                        </>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={isLoading}
                            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50 flex items-center"
                        >
                            {isLoading && (
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            )}
                            {submitText}
                        </button>
                    </div>
                </form>

                {showMessage && (
                    <div className={`mt-4 p-3 rounded border text-center text-white ${messageType === 'error' ? 'bg-red-500 border-red-600' : 'bg-green-500 border-green-600'
                        }`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
}
