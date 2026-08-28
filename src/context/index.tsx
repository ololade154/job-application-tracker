import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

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

  const deleteApplication = (id: string) => {
    setApplications((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  // Called with an application -> edit mode. Called with nothing -> add mode.
  const openModal = (application?: IApplicationProps) => {
    setEditingApplication(application ?? null);
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    setEditingApplication(null);
  };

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
