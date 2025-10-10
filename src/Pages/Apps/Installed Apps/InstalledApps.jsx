import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { IoMdArrowDropdown } from "react-icons/io";
import { useNavigate } from "react-router";
import downloadPng from "../../../assets/icon-downloads.png";
import starPng from "../../../assets/icon-ratings.png";
import Loader from "../../../Components/Loader/Loader";
import ErrorApp from "../../../Pages/ErrorApp/ErrorApp";

const InstalledApps = () => {
    const [installedApps, setInstalledApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openDropdown, setOpenDropdown] = useState(false);
    const [selectedSort, setSelectedSort] = useState("Sort By Downloads");
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            const apps = JSON.parse(localStorage.getItem("installedApps")) || [];
            setInstalledApps(apps);
            setLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    const handleUninstall = (id, app) => {
        const updatedApps = installedApps.filter((app) => app.id !== id);
        setInstalledApps(updatedApps);
        localStorage.setItem("installedApps", JSON.stringify(updatedApps));
        toast.error(`"${app.title}" has been uninstalled!`, {
            style: {
                color: '#097969',
                fontWeight: '600',
            },
            iconTheme: {
                primary: '#d00000',
                secondary: '#fff',
            },
        });

    };

    const handleGoBack = () => {
        navigate("/apps");
    };

    const handleSort = (type, label) => {
        let sortedApps = [...installedApps];
        if (type === "highToLow") {
            sortedApps.sort((a, b) => parseInt(b.downloads) - parseInt(a.downloads));
        } else if (type === "lowToHigh") {
            sortedApps.sort((a, b) => parseInt(a.downloads) - parseInt(b.downloads));
        }
        setInstalledApps(sortedApps);
        setSelectedSort(label);
        setOpenDropdown(false);
    };

    return (
        <div className="max-w-[1200px] mx-auto px-4">
            <Toaster position="top-right" />
            <h2 className="text-3xl font-bold text-center mt-8">Your Installed Apps</h2>
            <p className="text-gray-600 text-center mt-3">
                Explore All Trending Apps on the Market developed by us
            </p>

            <div className="mt-10">
                <div className="flex justify-between items-center mb-5 relative">
                    <p className="font-semibold text-xl">
                        {installedApps.length} Apps Found
                    </p>

                    <div className="relative">
                        <button
                            onClick={() => setOpenDropdown(!openDropdown)}
                            className="btn bg-[#e2dcdcce] border-2 border-gray-300 m-1 text-gray-700 flex items-center"
                        >
                            {selectedSort}
                            <span className="text-2xl">
                                <IoMdArrowDropdown />
                            </span>
                        </button>

                        {openDropdown && (
                            <ul className="absolute right-0 bg-[#e2dcdcce] rounded-box z-10 w-40 p-2 shadow-md">
                                <li>
                                    <button
                                        onClick={() => handleSort("highToLow", "High to Low")}
                                        className="w-full text-left px-2 py-1 hover:bg-gray-400 rounded-md"
                                    >
                                        High to Low
                                    </button>
                                </li>
                                <li>
                                    <button
                                        onClick={() => handleSort("lowToHigh", "Low to High")}
                                        className="w-full text-left px-2 py-1 hover:bg-gray-400 rounded-md"
                                    >
                                        Low to High
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center min-h-[200px]">
                        <Loader />
                    </div>
                ) : installedApps.length === 0 ? (
                    <ErrorApp onGoBack={handleGoBack} />
                ) : (
                    installedApps.map((app) => (
                        <div
                            key={app.id}
                            className="bg-white shadow-md rounded-md mt-5 p-3 flex justify-between items-center w-full"
                        >
                            <div className="flex gap-3 items-center">
                                <img
                                    className="w-14 h-14 rounded-md"
                                    src={app.image}
                                    alt={app.title}
                                />
                                <div>
                                    <p className="font-semibold text-lg">{app.title}</p>
                                    <div className="flex gap-2 text-gray-500 mt-1">
                                        <p className="flex gap-1 items-center text-green-600 font-bold">
                                            <img
                                                className="w-4 h-4"
                                                src={downloadPng}
                                                alt=""
                                            />
                                            {app.downloads}
                                        </p>
                                        <p className="flex gap-1 items-center text-[#ff8811] font-bold">
                                            <img
                                                className="w-4 h-4"
                                                src={starPng}
                                                alt=""
                                            />
                                            {app.ratingAvg}
                                        </p>
                                        <p>{app.size} MB</p>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => handleUninstall(app.id, app)}
                                className="btn bg-[#00d390] text-white"
                            >
                                Uninstall
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default InstalledApps;






