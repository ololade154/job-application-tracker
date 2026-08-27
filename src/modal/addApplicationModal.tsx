import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { X } from "lucide-react";
import { Input } from "../component/input";

import { useState } from "react";
import { Select } from "../component/select";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddApplicationModal = ({
  isOpen,
  onClose,
}: AddTransactionModalProps) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const handleSave = () => {
    setDescription("");
    setAmount("");
    setCategory("");
    setDate("");
    setType("");
    onClose();
  };
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/50 flex w-screen items-center justify-center p-4">
        <DialogPanel className="max-w-lg w-full space-y-3 rounded-2xl bg-white p-8 shadow-xl">
          <div className="flex items-centre justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Add New Transaction
            </DialogTitle>
            <X size={16} className="text-gray-900" onClick={onClose} />
          </div>
          <Description className="text-sm text-gray-500">
            Entre the details of your transaction below
          </Description>
          <div className="space-y-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
              <Input
                id="company name"
                label="Company name *"
                type="text"
                placeholder="e.g,TechCorp Inc"
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
              <Input
                id="position title"
                label="Position Title"
                type="text"
                placeholder="Senior frontEnd Developer"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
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
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              />
              <Input
                id="location"
                label="Location"
                type="text"
                placeholder="San Fransico"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
              <Input
                id="date"
                label="Date"
                type="Date"
                placeholder="08/23/2026"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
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
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              />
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
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              />
            </div>
            <Input
              id="date"
              label="Date"
              type="Date"
              placeholder="08/23/2026"
              required
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          <div className="flex gap-3  pt-2 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors  border border-gray-300"
            >
              Close
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-black  text-white transition-colors"
            >
              Add Application
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
