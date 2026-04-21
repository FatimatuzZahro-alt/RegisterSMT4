import React from "react";

interface Option {
    label: string;
    value: string;
}

interface SelectEventProps {
    label: string;
    nama: string;
    options: Option[];
    register: any;
    error?: string;
}

const SelectEvent: React.FC<SelectEventProps> = ({
    label,
    nama,
    options,
    register,
    error,
}) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={label}>{label}</label>
                <select type="text" 
                    {...register(nama)}
                    placeholder={label}
                    className="border border-gray-200 p-2 rounded-2xl">
                    <option value="">Pilih Event</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                
                {error && <p className="text-red-800 text-sm">{error}</p>}
        </div>
    );
}

export default SelectEvent;