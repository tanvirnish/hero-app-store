import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { IoMdArrowDropdown } from "react-icons/io";
import { useNavigate } from "react-router";
import Loader from "../../../Components/Loader/Loader";
import ErrorApp from "../../../Pages/ErrorApp/ErrorApp";
import InstalledAppCard from "./InstalledAppCard/InstalledAppCard";
import SortDropdown from "./SortDropdown/SortDropdown";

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
        const updatedApps = installedApps.filter((a) => a.id !== id);
        setInstalledApps(updatedApps);
        localStorage.setItem("installedApps", JSON.stringify(updatedApps));
        toast.error(`"${app.title}" has been uninstalled!`, {
            style: { color: '#097969', fontWeight: '600' },
            iconTheme: { primary: '#d00000', secondary: '#fff' },
        });
    };

    const handleGoBack = () => navigate("/apps");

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
                    <p className="font-semibold text-xl">{installedApps.length} Apps Found</p>
                    <SortDropdown
                        openDropdown={openDropdown}
                        selectedSort={selectedSort}
                        setOpenDropdown={setOpenDropdown}
                        handleSort={handleSort}
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center items-center min-h-[200px]">
                        <Loader />
                    </div>
                ) : installedApps.length === 0 ? (
                    <ErrorApp onGoBack={handleGoBack} />
                ) : (
                    installedApps.map((app) => (
                        <InstalledAppCard key={app.id} app={app} onUninstall={handleUninstall} />
                    ))
                )}

            </div>
        </div>
    );
};

export default InstalledApps;


