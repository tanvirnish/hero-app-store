import { IoMdArrowDropdown } from "react-icons/io";

const SortDropdown = ({ openDropdown, selectedSort, setOpenDropdown, handleSort }) => (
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
);

export default SortDropdown;
