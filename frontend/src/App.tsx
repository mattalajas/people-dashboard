import { useEffect, useState } from "react";
import { DepartmentPage } from "./DepartmentPage";
import type { DepartmentView } from "./types";

type DepartmentsPayload = {
  departments: DepartmentView[];
};

export function App() {
  const [views, setViews] = useState<DepartmentView[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/department", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load the department");
        }
        return response.json() as Promise<DepartmentsPayload>;
      })
      .then((payload) => {
        if (!Array.isArray(payload.departments)) {
          throw new Error("Could not load the department");
        }
        setViews(payload.departments);
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") {
          return;
        }
        setError("Could not load the department");
      });
    return () => controller.abort();
  }, []);

  if (error) {
    return (
      <main className="page">
        <p role="alert">{error}</p>
      </main>
    );
  }
  if (!views) {
    return (
      <main className="page">
        <p>Loading the department…</p>
      </main>
    );
  }
  return <DepartmentPage views={views} />;
}
