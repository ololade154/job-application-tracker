import { Plus, Trash2 } from "lucide-react";

import JobApplicationsTable from "./table";
import { useApplication } from "../context";

export const Home = () => {
  const { openModal } = useApplication();
  const { applicationStats, deletedCount } = useApplication();

  return (
    <div className="py-10 px-8 space-y-8">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <div className="space-y-1">
          <h1 className="font-semibold text-[26px]">Job Application Tracker</h1>
          <p className="text-[17px] text-gray-400 font-normal">
            Keep tracker of your job applications, interviews, and opportunities
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-3 border border-gray-400 rounded-md py-1.5 px-4">
            <Trash2 size={16} />
            Delete ({deletedCount})
          </button>
          <button
            className="flex items-center gap-3 bg-black text-white py-1.5 px-3 rounded-md"
            onClick={() => openModal()}
          >
            <Plus size={16} />
            Add Application
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {applicationStats.map((data) => {
          const colorClass =
            data.status === "Total Applications"
              ? "text-black font-bold"
              : data.status === "Applied"
                ? "text-blue-500"
                : data.status === "Interviews"
                  ? "text-[#8B4513]"
                  : data.status === "Offers"
                    ? "text-green-500"
                    : "text-red-500";
          return (
            <div
              key={data.status}
              className="border border-gray-200 px-3 py-4 rounded-lg"
            >
              <h1 className={`${colorClass} font-bold text-[26px]`}>
                {data.value}
              </h1>
              <p className="text-gray-400">{data.status}</p>
            </div>
          );
        })}
      </div>
      <JobApplicationsTable />
    </div>
  );
};
