import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import Loader from "../../Components/Loader/Loader";
import SingleCard from "../../Components/SingleCard/SingleCard";
import useApps from "../../Hooks/useApps";
import ErrorApp from "../../Pages/ErrorApp/ErrorApp";

const Apps = () => {
    const { apps, loading, error } = useApps();
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredApps, setFilteredApps] = useState([]);
    const [showLoader, setShowLoader] = useState(false);

    useEffect(() => {
        if (!apps || apps.length === 0) return;

        setShowLoader(true);

        const delay = setTimeout(() => {
            const filtered = apps.filter((app) =>
                app.title.toLowerCase().startsWith(searchTerm.toLowerCase())
            );
            setFilteredApps(filtered);
            setShowLoader(false);
        }, 500);

        return () => clearTimeout(delay);
    }, [searchTerm, apps]);

    if (loading) return <Loader />;
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    const dataToShow = searchTerm ? filteredApps : apps;

    return (
        <div className="mt-10 px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold my-5 text-center">
                Our All Applications
            </h2>
            <p className="text-gray-500 my-3 text-center text-sm sm:text-base max-w-[600px] mx-auto">
                Explore all apps on the market developed by us. We code for millions.
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-center max-w-[1200px] mx-auto gap-4 mt-6">
                <h4 className="font-semibold text-gray-600 text-center sm:text-left">
                    ({dataToShow.length}) Apps Found
                </h4>

                <div className="relative w-full sm:w-[280px]">
                    {searchTerm === "" && (
                        <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    )}
                    <input
                        type="text"
                        placeholder="Search apps..."
                        className="border border-gray-300 rounded-md p-2 pl-10 w-full focus:ring-2 focus:ring-[#c3afd8b7] outline-none transition-all duration-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="mt-10 min-h-[300px] flex justify-center items-center">
                {showLoader ? (
                    <Loader />
                ) : dataToShow.length === 0 ? (
                    <ErrorApp onGoBack={() => setSearchTerm("")} />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center max-w-[1200px] mx-auto w-full">
                        {dataToShow.map((app) => (
                            <SingleCard key={app.id} SingleCardData={app} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Apps;



