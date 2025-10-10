// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router";
// import useApps from "../../Hooks/useApps";
// import Loader from "../../Components/Loader/Loader";
// import downloadPng from '../../assets/icon-downloads.png';
// import starPng from '../../assets/icon-ratings.png';
// import reviewPng from '../../assets/icon-review.png';
// import { toast, Toaster } from "react-hot-toast";
// import ErrorApp from "../../Pages/ErrorApp/ErrorApp";

// const AppDetails = () => {
//     const { id } = useParams();
//     const { apps, loading, error } = useApps();
//     const [installed, setInstalled] = useState(false);
//     const [app, setApp] = useState(null);

//     useEffect(() => {
//         if (!apps || apps.length === 0) return;

//         const foundApp = apps.find(a => a.id.toString() === id);
//         setApp(foundApp);

//         if (foundApp) {
//             const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
//             const isInstalled = installedApps.some(a => a.id === foundApp.id);
//             setInstalled(isInstalled);
//         }
//     }, [apps, id]);

//     if (loading) return <Loader />;
//     if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;
//     if (!app) return <ErrorApp onGoBack={() => window.history.back()} />; // <-- Changed

//     const handleInstall = () => {
//         if (installed) return;
//         const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
//         installedApps.push(app);
//         localStorage.setItem("installedApps", JSON.stringify(installedApps));
//         setInstalled(true);
//         toast.success(`${app.title} installed successfully!`);
//     };

//     return (
//         <div className="max-w-[1200px] mx-auto">
//             <Toaster position="top-right" reverseOrder={false} />
//             <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-10 mb-20 px-4 sm:px-6 lg:px-10 ">
//                 <div className="flex justify-center lg:justify-start w-full lg:w-1/4 mb-4 lg:mb-0">
//                     <img
//                         className="h-[250px] sm:h-[300px] w-[250px] sm:w-[300px] shadow-lg rounded-lg object-cover"
//                         src={app.image}
//                         alt={app.title}
//                     />
//                 </div>

//                 <div className="flex-1 flex flex-col justify-start">
//                     <div className="border-b-2 border-gray-300 pb-2 mb-5 lg:mb-5">
//                         <h3 className="text-3xl sm:text-3xl font-bold mb-3">{app.title}</h3>
//                         <p className="text-gray-500 text-base sm:text-lg mt-1 mb-3">
//                             Developed by: <span className="text-purple-500">{app.companyName}</span>
//                         </p>
//                     </div>

//                     <div className="flex flex-col lg:flex-row justify-start gap-4 mb-6">
//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={downloadPng} alt="Downloads" />
//                             <p className="text-gray-500 text-sm sm:text-base">Downloads</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.downloads}</p>
//                         </div>

//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={starPng} alt="Ratings" />
//                             <p className="text-gray-500 text-sm sm:text-base">Average Ratings</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.ratingAvg}</p>
//                         </div>

//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={reviewPng} alt="Reviews" />
//                             <p className="text-gray-500 text-sm sm:text-base">Total Reviews</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.reviews}</p>
//                         </div>
//                     </div>

//                     <button
//                         onClick={handleInstall}
//                         disabled={installed}
//                         className={`px-6 py-3 font-semibold rounded-lg transition w-full md:w-[220px] ${installed ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#00d390] hover:opacity-90 text-white'}`}
//                     >
//                         {installed ? "Installed" : `Install Now (${app.size})`}
//                     </button>
//                 </div>
//             </div>

//             <div className="px-4 sm:px-6 lg:px-10 ">
//                 <h1 className="font-semibold text-2xl">Rating</h1>
//                 <div className="rechart "></div>
//             </div>
//         </div>
//     );
// };

// export default AppDetails;

// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router";
// import useApps from "../../Hooks/useApps";
// import Loader from "../../Components/Loader/Loader";
// import downloadPng from '../../assets/icon-downloads.png';
// import starPng from '../../assets/icon-ratings.png';
// import reviewPng from '../../assets/icon-review.png';
// import { toast, Toaster } from "react-hot-toast";
// import ErrorApp from "../../Pages/ErrorApp/ErrorApp";
// import {
//     BarChart,
//     Bar,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Tooltip,
//     ResponsiveContainer,
// } from "recharts";

// const AppDetails = () => {
//     const { id } = useParams();
//     const { apps, loading, error } = useApps();
//     const [installed, setInstalled] = useState(false);
//     const [app, setApp] = useState(null);

//     useEffect(() => {
//         if (!apps || apps.length === 0) return;

//         const foundApp = apps.find(a => a.id.toString() === id);
//         setApp(foundApp);

//         if (foundApp) {
//             const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
//             const isInstalled = installedApps.some(a => a.id === foundApp.id);
//             setInstalled(isInstalled);
//         }
//     }, [apps, id]);

//     if (loading) return <Loader />;
//     if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;
//     if (!app) return <ErrorApp onGoBack={() => window.history.back()} />;

//     const handleInstall = () => {
//         if (installed) return;
//         const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
//         installedApps.push(app);
//         localStorage.setItem("installedApps", JSON.stringify(installedApps));
//         setInstalled(true);
//         toast.success(`${app.title} installed successfully!`);
//     };

//     return (
//         <div className="max-w-[1200px] mx-auto">
//             <Toaster position="top-right" reverseOrder={false} />
//             <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-10 mb-20 px-4 sm:px-6 lg:px-10 ">
//                 <div className="flex justify-center lg:justify-start w-full lg:w-1/4 mb-4 lg:mb-0">
//                     <img
//                         className="h-[250px] sm:h-[300px] w-[250px] sm:w-[300px] shadow-lg rounded-lg object-cover"
//                         src={app.image}
//                         alt={app.title}
//                     />
//                 </div>

//                 <div className="flex-1 flex flex-col justify-start">
//                     <div className="border-b-2 border-gray-300 pb-2 mb-5 lg:mb-5">
//                         <h3 className="text-3xl sm:text-3xl font-bold mb-3">{app.title}</h3>
//                         <p className="text-gray-500 text-base sm:text-lg mt-1 mb-3">
//                             Developed by: <span className="text-purple-500">{app.companyName}</span>
//                         </p>
//                     </div>

//                     <div className="flex flex-col lg:flex-row justify-start gap-4 mb-6">
//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={downloadPng} alt="Downloads" />
//                             <p className="text-gray-500 text-sm sm:text-base">Downloads</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.downloads}</p>
//                         </div>

//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={starPng} alt="Ratings" />
//                             <p className="text-gray-500 text-sm sm:text-base">Average Ratings</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.ratingAvg}</p>
//                         </div>

//                         <div className="flex flex-col items-center gap-1">
//                             <img className="w-6 h-6" src={reviewPng} alt="Reviews" />
//                             <p className="text-gray-500 text-sm sm:text-base">Total Reviews</p>
//                             <p className="font-bold text-lg sm:text-3xl">{app.reviews}</p>
//                         </div>
//                     </div>

//                     <button
//                         onClick={handleInstall}
//                         disabled={installed}
//                         className={`px-6 py-3 font-semibold rounded-lg transition w-full md:w-[220px] ${installed ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#00d390] hover:opacity-90 text-white'}`}
//                     >
//                         {installed ? "Installed" : `Install Now (${app.size})`}
//                     </button>
//                 </div>
//             </div>

//             <div className="px-4 sm:px-6 lg:px-10 mb-10">
//                 <h1 className="font-semibold text-2xl mb-5">Ratings Breakdown</h1>
//                 <div className="h-[400px] w-full">
//                     <ResponsiveContainer width="100%" height="100%">
//                         <BarChart
//                             data={app.ratings}
//                             layout="vertical"
//                             margin={{ top: 20, right: 20, bottom: 20, left: 50 }}
//                         >
//                             <CartesianGrid stroke="#f5f5f5" vertical={false} horizontal={false} />
//                             <XAxis type="number" tickLine={false} axisLine={false} />
//                             <YAxis dataKey="name" type="category" reversed tickLine={false} axisLine={false} />
//                             <Tooltip contentStyle={{ display: 'none' }} />
//                             <Bar
//                                 dataKey="count"
//                                 fill="#FF8811"
//                                 barSize={30}
//                                 isAnimationActive={false}
//                                 cursor="default"
//                                 shape={(props) => <rect {...props} />} 
//                             />
//                         </BarChart>
//                     </ResponsiveContainer>





//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AppDetails;

import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import useApps from "../../Hooks/useApps";
import Loader from "../../Components/Loader/Loader";
import downloadPng from '../../assets/icon-downloads.png';
import starPng from '../../assets/icon-ratings.png';
import reviewPng from '../../assets/icon-review.png';
import { toast, Toaster } from "react-hot-toast";
import ErrorApp from "../../Pages/ErrorApp/ErrorApp";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const AppDetails = () => {
    const { id } = useParams();
    const { apps, loading, error } = useApps();
    const [installed, setInstalled] = useState(false);
    const [app, setApp] = useState(null);

    useEffect(() => {
        if (!apps || apps.length === 0) return;
        const foundApp = apps.find(a => a.id.toString() === id);
        setApp(foundApp);

        if (foundApp) {
            const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
            const isInstalled = installedApps.some(a => a.id === foundApp.id);
            setInstalled(isInstalled);
        }
    }, [apps, id]);

    if (loading) return <Loader />;
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;
    if (!app) return <ErrorApp onGoBack={() => window.history.back()} />;

    const handleInstall = () => {
        if (installed) return;
        const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
        installedApps.push(app);
        localStorage.setItem("installedApps", JSON.stringify(installedApps));
        setInstalled(true);
        toast.success(`${app.title} installed successfully!`);
    };

    return (
        <div className="max-w-[1200px] mx-auto">
            <Toaster position="top-right" reverseOrder={false} />
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mt-10 mb-20 px-4 sm:px-6 lg:px-10">
                <div className="flex justify-center lg:justify-start w-full lg:w-1/4 mb-4 lg:mb-0">
                    <img
                        className="h-[250px] sm:h-[300px] w-[250px] sm:w-[300px] shadow-lg rounded-lg object-cover"
                        src={app.image}
                        alt={app.title}
                    />
                </div>

                <div className="flex-1 flex flex-col justify-start">
                    <div className="border-b-2 border-gray-300 pb-2 mb-5 lg:mb-5">
                        <h3 className="text-3xl sm:text-3xl font-bold mb-3">{app.title}</h3>
                        <p className="text-gray-500 text-base sm:text-lg mt-1 mb-3">
                            Developed by: <span className="text-purple-500">{app.companyName}</span>
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row justify-start gap-4 mb-6">
                        <div className="flex flex-col items-center gap-1">
                            <img className="w-6 h-6" src={downloadPng} alt="Downloads" />
                            <p className="text-gray-500 text-sm sm:text-base">Downloads</p>
                            <p className="font-bold text-lg sm:text-3xl">{app.downloads}</p>
                        </div>

                        <div className="flex flex-col items-center gap-1">
                            <img className="w-6 h-6" src={starPng} alt="Ratings" />
                            <p className="text-gray-500 text-sm sm:text-base">Average Ratings</p>
                            <p className="font-bold text-lg sm:text-3xl">{app.ratingAvg}</p>
                        </div>

                        <div className="flex flex-col items-center gap-1">
                            <img className="w-6 h-6" src={reviewPng} alt="Reviews" />
                            <p className="text-gray-500 text-sm sm:text-base">Total Reviews</p>
                            <p className="font-bold text-lg sm:text-3xl">{app.reviews}</p>
                        </div>
                    </div>

                    <button
                        onClick={handleInstall}
                        disabled={installed}
                        className={`px-6 py-3 font-semibold rounded-lg transition w-full md:w-[220px] ${installed ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#00d390] hover:opacity-90 text-white'}`}
                    >
                        {installed ? "Installed" : `Install Now (${app.size})`}
                    </button>
                </div>
            </div>

            <div className="px-4 sm:px-6 lg:px-10 mb-10">
                <h1 className="font-semibold text-2xl mb-5">Ratings</h1>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={app.ratings}
                            layout="vertical"
                            margin={{ top: 20, right: 20, bottom: 20, left: 50 }}
                        >
                            <CartesianGrid stroke="#f5f5f5" vertical={false} horizontal={false} />
                            <XAxis type="number" tickLine={false} axisLine={false} />
                            <YAxis dataKey="name" type="category" reversed tickLine={false} axisLine={false} />
                            <Bar
                                dataKey="count"
                                fill="#FF8811"
                                barSize={30}
                                isAnimationActive={false}
                                cursor="default"
                                shape={(props) => <rect {...props} />}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;
