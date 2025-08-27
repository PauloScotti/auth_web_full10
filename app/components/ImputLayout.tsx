import type { HTMLInputTypeAttribute } from "react";

type Props = {
    type?: HTMLInputTypeAttribute;
    title: string;
    changeHandler: (value: string) => void;
    value: string;
};

export default function InputLayout({ type, title, changeHandler, value }: Props) {
    return (
        <div className="flex gap-2 flex-col w-full">
            <label htmlFor="inputField" className="text-white font-semibold">{title}:</label>
            <input id="inputField" type={type || "text"} value={value} className="bg-gray-800 text-white border border-gray-600 rounded p-2" onChange={(e) => changeHandler(e.target.value)} />
        </div>
    );
}