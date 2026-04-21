import React from "react";

interface BioProps {
    label: string;
    nama:string;
    register: any;
    error?: string;
}

const Bio: React.FC<BioProps> = ({
    label,
    nama,
    register,
    error,
}) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={label}>{label}</label>
            <textarea
                    {...register(nama)}
                    placeholder="Masukkan Bio"
                    className="border border-gray-200 p-2 rounded-2xl"
                />
                {error && <p className="text-red-800 text-sm">{error}</p>}
        </div>
    );
};

export default Bio;