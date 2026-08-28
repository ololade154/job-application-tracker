import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { X } from "lucide-react";
import { Input } from "../component/input";

import { useEffect, useState } from "react";
import { Select } from "../component/select";
import { useApplication } from "../context";

export const AddApplicationModal = () => {
  const {
    addApplication,
    updateApplication,
    closeModal,
    isOpenModal,
    editingApplication,
  } = useApplication();

  const [companyName, setCompanyName] = useState("");
  const [positionTitle, setPositionTitle] = useState("");
  const [jobCategory, setJobCategory] = useState("");
  const [location, setLocation] = useState("");
  const [applicationDate, setApplicationDate] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [applicationMethod, setApplicationMethod] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [interviewDate, setInterviewDate] = useState("");

  // Prefill the form when editing, reset it when adding
  useEffect(() => {
    if (editingApplication) {
      setCompanyName(editingApplication.companyName);
      setPositionTitle(editingApplication.positionTitle);
      setJobCategory(editingApplication.jobCategory);
      setLocation(editingApplication.location);
      setApplicationDate(editingApplication.applicationDate);
      setStatus(editingApplication.status);
      setPriority(editingApplication.priority);
      setApplicationMethod(editingApplication.applicationMethod);
      setSalaryRange(editingApplication.salaryRange);
      setInterviewDate(editingApplication.interviewDate);
    } else {
      setCompanyName("");
      setPositionTitle("");
      setJobCategory("");
      setLocation("");
      setApplicationDate("");
      setStatus("");
      setPriority("");
      setApplicationMethod("");
      setSalaryRange("");
      setInterviewDate("");
    }
  }, [editingApplication]);

  const handleSubmit = () => {
    const payload = {
      companyName,
      positionTitle,
      jobCategory,
      location,
      applicationDate,
      status,
      priority,
      applicationMethod,
      salaryRange,
      interviewDate,
    };

    if (editingApplication) {
      updateApplication(editingApplication.id, payload);
    } else {
      addApplication(payload);
    }
    closeModal();
    setCompanyName("");
    setPositionTitle("");
    setJobCategory("");
    setLocation("");
    setApplicationDate("");
    setStatus("");
    setPriority("");
    setApplicationMethod("");
    setSalaryRange("");
    setInterviewDate("");
  };

  return (
    <Dialog open={isOpenModal} onClose={closeModal} className="relative z-50">
      <div className="fixed inset-0 bg-black/50 flex w-screen items-center justify-center p-4">
        <DialogPanel className="max-w-lg w-full space-y-3 rounded-2xl bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {editingApplication
                ? "Edit Job Application"
                : "Add New Job Application"}
            </DialogTitle>
            <X size={16} className="text-gray-900" onClick={closeModal} />
          </div>
          <Description className="text-sm text-gray-500">
            {editingApplication
              ? "Update the details of this job application."
              : "Track a new job application with relevant details."}
          </Description>
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <Input
                id="company name"
                label="Company name *"
                type="text"
                placeholder="e.g,TechCorp Inc"
                required
                value={companyName}
                onChange={(event) => setCompanyName(event.target.value)}
              />
              <Input
                id="position title"
                label="Position Title"
                type="text"
                placeholder="Senior frontEnd Developer"
                required
                value={positionTitle}
                onChange={(event) => setPositionTitle(event.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <Select
                id="job category"
                label="Job Category"
                placeholder="Select a category"
                options={[
                  { label: "Technology", value: "Technology" },
                  { label: "Engineering", value: "Engineering" },
                  { label: "Product", value: "Product" },
                  { label: "Design", value: "Design" },
                  { label: "Marketing", value: "Marketing" },
                  { label: "Sales", value: "Sales" },
                  { label: "Finance", value: "Finance" },
                  { label: "Operations", value: "Operations" },
                ]}
                required
                value={jobCategory}
                onChange={(event) => setJobCategory(event.target.value)}
              />
              <Input
                id="location"
                label="Location"
                type="text"
                placeholder="San Fransico"
                required
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
              <Input
                id="date"
                label="Application Date"
                type="date"
                placeholder="August 28,2026"
                required
                value={applicationDate}
                onChange={(event) => setApplicationDate(event.target.value)}
              />
              <Select
                id="status"
                label="Status"
                placeholder="Select a category"
                options={[
                  { label: "Applied", value: "Applied" },
                  {
                    label: "Interview Scheduled",
                    value: "Interview Scheduled",
                  },
                  { label: "Interviewed", value: "Interviewed" },
                  { label: "Offer", value: "Offer" },
                  { label: "Rejected", value: "Rejected" },
                  { label: "Withdrawn", value: "Withdrawn" },
                ]}
                required
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              />
              <Select
                id="priority"
                label="Priority"
                placeholder="Select a priority"
                options={[
                  { label: "High", value: "High" },
                  { label: "Medium", value: "Medium" },
                  { label: "Low", value: "Low" },
                ]}
                required
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <Select
                id="application method"
                label="Application Method"
                placeholder="Select Method"
                options={[
                  { label: "Company website", value: "Company website" },
                  { label: "Linkedin", value: "Linkedin" },
                  { label: "Job Board", value: "Job Board" },
                  { label: "Recuiter", value: "Recuiter" },
                  { label: "Referral", value: "Referral" },
                  { label: "Other", value: "Other" },
                ]}
                required
                value={applicationMethod}
                onChange={(event) => setApplicationMethod(event.target.value)}
              />
              <Input
                id="salary range"
                label="Salary Range"
                type="text"
                placeholder="$80,000 - $120,000"
                required
                value={salaryRange}
                onChange={(event) => setSalaryRange(event.target.value)}
              />
            </div>

            <Input
              id="interview date"
              label="Interview Date (if Scheduled)"
              type="date"
              placeholder="Select date"
              required
              value={interviewDate}
              onChange={(event) => setInterviewDate(event.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2 justify-end">
            <button
              onClick={closeModal}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors border border-gray-300"
            >
              Close
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-black text-white transition-colors"
            >
              {editingApplication ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
