import Button from "./button";
const SeminarSection = () => {
    return (
        <section className="bg-gray-50 min-h-screen flex items-center">
            
            <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">

                {/* TEXT */}
                <div className="order-2 md:order-1">
                    <h1 className="text-4xl font-bold text-red-900 mb-4">
                        IT Seminar
                    </h1>
                    
                    <h2 className="text-2xl font-semibold text-red-900 mb-4">
                        "Human-AI Integration: Merancang Arsitektur Kolaboratif, Bukan Kompetitif"
                    </h2>

                    <p>
                        Seminar nasional yang membahas strategi dan arsitektur teknologi untuk menciptakan sistem di mana manusia dan AI bekerja 
                        sebagai mitra yang sinergis. Yang bertujuan mengubah paradigma dari persaingan menjadi kolaborasi.
                    </p>

                    <div className="flex gap-3 mt-4">
                        <Button label="Info Selengkapnya" variant="primary" />
                        <Button label="Hubungi Panitia" variant="outline" />
                    </div>
                </div>

                {/* IMAGE */}
                <div className="flex justify-center order-1 md:order-2">
                    <img 
                        src="https://www.invofest-harkatnegeri.com/assets/Maskot-Hero.png" 
                        alt="Invofest Logo" 
                        className="w-full max-w-md" 
                    />
                </div>

            </div>
        </section>
    );
};

export default SeminarSection;