import { NavLink } from "react-router";
import InputLayout from "./ImputLayout";

type Props = {
    dataForm: {
        fields: Array<{
            type: string;
            label: string;
            value: string;
            values?: string[];
            onChange: (value: string) => void;
        }>;
    };
    title?: string;
    showMessage: boolean;
    message: string;
    route: string;
    navigationMessage: string;
    messageType: 'error' | 'success';
    action: () => void;
    actionTitle: string;
};

export default function AuthLayout({ dataForm, showMessage, message, messageType, route, navigationMessage, title, action, actionTitle }: Props) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white">
            <div className="flex flex-col items-center justify-between gap-8 rounded-2xl w-full h-[627px] max-w-xl border-b border-r p-6 bg-gray-950">
                <div className="text-2xl font-bold">{title}</div>
                <div className="w-full flex flex-col items-center gap-8">
                    {dataForm.fields.map((field, index) => (
                        <InputLayout
                            key={index}
                            type={field.type}
                            title={field.label}
                            value={field.value}
                            changeHandler={field.onChange}
                        />
                    ))}
                </div>
                <button
                    className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer w-1/2"
                    onClick={action}
                >
                    {actionTitle}
                </button>
                <NavLink to={route} className="text-blue-500 hover:underline">
                    {navigationMessage}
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
