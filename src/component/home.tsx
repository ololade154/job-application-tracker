import { Plus, Trash2 } from "lucide-react";
import { cardData } from "../data/cardData";
import JobApplicationsTable from "./table";
import { useState } from "react";
import { AddApplicationModal } from "../modal/addApplicationModal";

export const Home = () => {
  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => {
    return setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  return (
    <div className="py-10 px-8 space-y-8">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <div className=" space-y-1">
          <h1 className="font-semibold text-[26px]">Job Application Tracker</h1>
          <p className="text-[17px] text-gray-400 font-normal">
            Keep tracker of your job applications,interviews, and opportunities
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-3 border border-gray-400 rounded-md py-1.5 px-4">
            <Trash2 size={16} />
            Delete (0)
          </button>
          <button
            className="flex items-center gap-3 bg-black text-white py-1.5 px-3 rounded-md "
            onClick={() => handleOpenModal()}
          >
            <Plus size={16} />
            Add Application
          </button>
        </div>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-5 gap-6">
        {cardData.map((data) => {
          const colorClass =
            data.type === "Total Applications"
              ? "text-black font-bold"
              : data.type === "Applied"
                ? "text-blue-500"
                : data.type === "Interviews"
                  ? "text-[#8B4513]"
                  : data.type === "Offers"
                    ? "text-green-500"
                    : "text-red-500";
          return (
            <div className=" border border-gray-200 px-3 py-4 rounded-lg ">
              <h1 className={`${colorClass} font-bold text-[26px]`}>
                {data.value}
              </h1>
              <p className="text-gray-400">{data.type}</p>
            </div>
          );
        })}
      </div>
      <JobApplicationsTable />
      <AddApplicationModal isOpen={openModal} onClose={handleCloseModal} />
    </div>
  );
};
