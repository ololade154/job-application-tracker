import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { cardProps } from "../data/cardData";

// 1. Types
export interface IApplicationProps {
  id: string;
  companyName: string;
  positionTitle: string;
  jobCategory: string;
  location: string;
  applicationDate: string;
  status: string;
  priority: string;
  applicationMethod: string;
  salaryRange: string;
  interviewDate: string;
}

interface ApplicationContextType {
  applications: IApplicationProps[];
  addApplication: (application: Omit<IApplicationProps, "id">) => void;
  updateApplication: (id: string, update: Partial<IApplicationProps>) => void;
  deleteApplication: (id: string) => void;
  openModal: (application?: IApplicationProps) => void;
  closeModal: () => void;
  isOpenModal: boolean;
  editingApplication: IApplicationProps | null;
  applicationStats: cardProps[];
  deletedCount: number;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(
  undefined,
);
export const StateProvider = ({ children }: { children: ReactNode }) => {
  const [applications, setApplications] = useState<IApplicationProps[]>(() => {
    const storedApplications = localStorage.getItem("applications");
    if (!storedApplications) return [];
    const parsed = JSON.parse(storedApplications) as IApplicationProps[];
    return parsed.map((application) => ({
      ...application,
      id: crypto.randomUUID(),
    }));
  });
  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [editingApplication, setEditingApplication] =
    useState<IApplicationProps | null>(null);

  const addApplication = (application: Omit<IApplicationProps, "id">) => {
    setApplications((prev) => {
      return [...prev, { ...application, id: crypto.randomUUID() }];
    });
  };

  const updateApplication = (
    id: string,
    update: Partial<IApplicationProps>,
  ) => {
    setApplications((prev) => {
      return prev.map((item) =>
        item.id === id ? { ...item, ...update } : item,
      );
    });
  };
  const [deletedCount, setDeletedCount] = useState<number>(() => {
    const stored = localStorage.getItem("deletedCount");
    return stored ? Number(stored) : 0;
  });

  useEffect(() => {
    localStorage.setItem("deletedCount", String(deletedCount));
  }, [deletedCount]);

  const deleteApplication = (id: string) => {
    setApplications((prev) => {
      return prev.filter((item) => item.id !== id);
    });
    setDeletedCount(deletedCount + 1);
  };

  const openModal = (application?: IApplicationProps) => {
    setEditingApplication(application ?? null);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setEditingApplication(null);
  };

  const applicationStats = useMemo<cardProps[]>(() => {
    return [
      { status: "Total Applications", value: applications.length },
      {
        status: "Applied",
        value: applications.filter((item) => item.status === "Applied").length,
      },
      {
        status: "Interviews",
        value: applications.filter((item) => item.status === "Interviews")
          .length,
      },
      {
        status: "Offers",
        value: applications.filter((item) => item.status === "Offers").length,
      },
      {
        status: "Rejected",
        value: applications.filter((item) => item.status === "Rejected").length,
      },
    ];
  }, [applications]);
  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        openModal,
        closeModal,
        isOpenModal,
        editingApplication,
        applicationStats,
        deletedCount,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

// 3. Hook
export function useApplication() {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error("useApplication must be used within a StateProvider");
  }
  return context;
}
