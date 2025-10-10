import downloadPng from "../../../../assets/icon-downloads.png";
import starPng from "../../../../assets/icon-ratings.png";

const InstalledAppCard = ({ app, onUninstall }) => (
    <div className="bg-white shadow-md rounded-md mt-5 p-3 flex justify-between items-center w-full">
        <div className="flex gap-3 items-center">
            <img className="w-14 h-14 rounded-md" src={app.image} alt={app.title} />
            <div>
                <p className="font-semibold text-lg">{app.title}</p>
                <div className="flex gap-2 text-gray-500 mt-1">
                    <p className="flex gap-1 items-center text-green-600 font-bold">
                        <img className="w-4 h-4" src={downloadPng} alt="" />
                        {app.downloads}
                    </p>
                    <p className="flex gap-1 items-center text-[#ff8811] font-bold">
                        <img className="w-4 h-4" src={starPng} alt="" />
                        {app.ratingAvg}
                    </p>
                    <p>{app.size}</p>
                </div>
            </div>
        </div>
        <button
            onClick={() => onUninstall(app.id, app)}
            className="btn bg-[#00d390] text-white"
        >
            Uninstall
        </button>
    </div>
);

export default InstalledAppCard;

