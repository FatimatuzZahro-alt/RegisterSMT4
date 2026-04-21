const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-6x1 mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-red-900">
                INVOFEST
            </h1>

            <ul className="flex gap-8 text-gray-700 font-medium">
                <li className="hover:text-red-900 cursor-pointer transition-colors">
                    Beranda
                </li>
                <li className="hover:text-red-900 cursor-pointer transition-colors">
                    Competition
                </li>
                <li className="hover:text-red-900 cursor-pointer transition-colors">
                    Seminar
                </li>
                <li className="hover:text-red-900 cursor-pointer transition-colors">
                    Workshop
                </li>
                <li className="hover:text-red-900 cursor-pointer transition-colors">
                    Talkshow
                </li>
            </ul>
            </div> 
        </nav>   
    );
};

export default Navbar;