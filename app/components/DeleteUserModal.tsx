import type { User } from "~/types/user.type";

export default function DeleteUserModal({ user, onConfirm, onCancel }: { user: User | null; onConfirm: () => void; onCancel: () => void; }) {
    if (!user) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-4 rounded shadow-md text-black">
                <h3 className="text-lg font-semibold mb-4">Confirmar Exclusão</h3>
                <p>Tem certeza que deseja excluir o usuário {user.name}?</p>
                <div className="mt-4 flex justify-end">
                    <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mr-2" onClick={onConfirm}>
                        Confirmar
                    </button>
                    <button className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 rounded" onClick={onCancel}>
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
}
