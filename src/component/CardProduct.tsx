import type { ReactNode } from "react";
//deskripsikan interfacenya dulu
interface cardProductProps {
  children: ReactNode; // ReactNode memungkinkan isi berupa teks, HTML, atau komponen lain
  className?: string;
}

export const Card = ({ children, className = "" }: cardProductProps) => {
  return (
    <div
      className={`cursor-pointer bg-white shadow-md rounded overflow-hidden border border-gray-300 border-r-6 border-r-red-900 p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;