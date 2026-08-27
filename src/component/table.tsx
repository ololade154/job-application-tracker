import { useEffect, useRef, useState } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import {
  Search,
  Filter,
  ChevronDown,
  MapPin,
  DollarSign,
  Calendar,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

// ---------- Types ----------

type Status = "Interview Scheduled" | "Applied" | "Rejected" | "Offer";
type Priority = "High" | "Medium" | "Low";

interface JobApplication {
  id: string;
  company: string;
  position: string;
  category: string;
  status: Status;
  priority: Priority;
  appliedDate: string; // ISO date
  interviewDate: string | null; // ISO date or null
  location: string;
  salary: string;
}

// ---------- Sample data (swap for your real data source) ----------

const data: JobApplication[] = [
  {
    id: "1",
    company: "shokemi",
    position: "senior frontend developer",
    category: "Technology",
    status: "Interview Scheduled",
    priority: "High",
    appliedDate: "2026-08-27",
    interviewDate: null,
    location: "lagos, nigeria",
    salary: "2000000",
  },
  {
    id: "2",
    company: "TechCorp Inc.",
    position: "Senior Frontend Developer",
    category: "Technology",
    status: "Interview Scheduled",
    priority: "High",
    appliedDate: "2024-01-15",
    interviewDate: "2024-01-25",
    location: "San Francisco, CA",
    salary: "$90,000 - $120,000",
  },
  {
    id: "3",
    company: "StartupXYZ",
    position: "Product Manager",
    category: "Product",
    status: "Applied",
    priority: "Medium",
    appliedDate: "2024-01-18",
    interviewDate: null,
    location: "New York, NY",
    salary: "$100,000 - $130,000",
  },
  {
    id: "4",
    company: "Global Enterprise",
    position: "UX Designer",
    category: "Design",
    status: "Rejected",
    priority: "Low",
    appliedDate: "2024-01-12",
    interviewDate: null,
    location: "Remote",
    salary: "$85,000 - $105,000",
  },
];

// ---------- Style maps ----------

const statusStyles: Record<Status, string> = {
  "Interview Scheduled": "bg-amber-50 text-amber-800 border-amber-200",
  Applied: "bg-blue-50 text-blue-700 border-blue-200",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200",
  Offer: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const priorityStyles: Record<Priority, string> = {
  High: "bg-rose-50 text-rose-700 border-rose-200",
  Medium: "bg-amber-50 text-amber-800 border-amber-200",
  Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const statuses: Status[] = [
  "Interview Scheduled",
  "Applied",
  "Rejected",
  "Offer",
];
const priorities: Priority[] = ["High", "Medium", "Low"];

// ---------- Helpers ----------

function formatApplied(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round(
    (startOfDay(now) - startOfDay(date)) / (1000 * 60 * 60 * 24),
  );

  const formatted = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  let relative: string;
  if (diffDays === 0) relative = "Today";
  else if (diffDays === 1) relative = "Yesterday";
  else if (diffDays > 1) relative = `${diffDays} days ago`;
  else relative = "Upcoming";

  return { formatted, relative };
}

function formatInterview(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ---------- Row action dropdown ----------

interface RowActionsMenuProps {
  onEdit: () => void;
  onDelete: () => void;
}

const RowActionsMenu = ({ onEdit, onDelete }: RowActionsMenuProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        aria-label="Row actions"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <MoreHorizontal size={18} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-1 w-36 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            <Pencil size={14} className="text-gray-400" />
            Edit
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

// ---------- Column definitions ----------

const columnHelper = createColumnHelper<JobApplication>();

const columns = [
  columnHelper.accessor((row) => `${row.company} ${row.position}`, {
    id: "companyPosition",
    header: "Company & Position",
    cell: ({ row }) => (
      <div>
        <div className="font-semibold text-gray-900">
          {row.original.company}
        </div>
        <div className="text-gray-500">{row.original.position}</div>
      </div>
    ),
  }),
  columnHelper.accessor("category", {
    header: "Category",
    cell: (info) => (
      <span className="inline-flex items-center rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    filterFn: "equals",
    cell: (info) => (
      <span
        className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${
          statusStyles[info.getValue()]
        }`}
      >
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    filterFn: "equals",
    cell: (info) => (
      <span
        className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${
          priorityStyles[info.getValue()]
        }`}
      >
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("appliedDate", {
    header: "Applied",
    cell: (info) => {
      const { formatted, relative } = formatApplied(info.getValue());
      return (
        <div>
          <div className="text-gray-900">{formatted}</div>
          <div className="text-sm text-gray-400">{relative}</div>
        </div>
      );
    },
  }),
  columnHelper.accessor("interviewDate", {
    header: "Interview",
    cell: (info) => {
      const value = info.getValue();
      if (!value) {
        return <span className="text-gray-400">Not scheduled</span>;
      }
      return (
        <div className="flex items-center gap-1.5 text-gray-900">
          <Calendar size={15} className="text-gray-400" />
          {formatInterview(value)}
        </div>
      );
    },
  }),
  columnHelper.display({
    id: "details",
    header: "Details",
    cell: ({ row }) => (
      <div className="space-y-1 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <MapPin size={14} className="text-gray-400" />
          {row.original.location}
        </div>
        <div className="flex items-center gap-1.5">
          <DollarSign size={14} className="text-gray-400" />
          {row.original.salary}
        </div>
      </div>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <RowActionsMenu
        onEdit={() => console.log("Edit", row.original)}
        onDelete={() => console.log("Delete", row.original)}
      />
    ),
  }),
];

// ---------- Component ----------

export const JobApplicationsTable = () => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, columnFilters },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    globalFilterFn: (row, _columnId, filterValue) => {
      const search = String(filterValue).toLowerCase();
      const { company, position, category } = row.original;
      return (
        company.toLowerCase().includes(search) ||
        position.toLowerCase().includes(search) ||
        category.toLowerCase().includes(search)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const statusValue =
    (table.getColumn("status")?.getFilterValue() as string) ?? "";
  const priorityValue =
    (table.getColumn("priority")?.getFilterValue() as string) ?? "";

  return (
    <div className="w-full">
      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search companies, positions, or categories..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>

        <div className="relative">
          <Filter
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            value={statusValue}
            onChange={(e) =>
              table
                .getColumn("status")
                ?.setFilterValue(e.target.value || undefined)
            }
            className="appearance-none rounded-lg border border-gray-200 py-2.5 pl-9 pr-9 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <option value="">All Statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>

        <div className="relative">
          <select
            value={priorityValue}
            onChange={(e) =>
              table
                .getColumn("priority")
                ?.setFilterValue(e.target.value || undefined)
            }
            className="appearance-none rounded-lg border border-gray-200 py-2.5 pl-4 pr-9 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <option value="">All Priorities</option>
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-gray-100">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 font-semibold text-gray-900"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-4 align-top">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-gray-400"
                >
                  No applications match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobApplicationsTable;
