import { useState } from "react";
import { useReducer } from "react";
import { useEffect } from "react";
import { useMemo } from "react";
import { useCallback } from "react";

import Navbar from "../components/Navbar";
import SubjectForm from "../components/SubjectForm";
import SubjectList from "../components/SubjectList";
import Statistics from "../components/Statistics";

import { subjectReducer } from "../reducer/subjectReducer";

function Dashboard() {
  const [subject, setSubject] = useState("");

  const [subjects, dispatch] = useReducer(
    subjectReducer,
    [],
    () =>
      JSON.parse(localStorage.getItem("subjects")) ||
      []
  );

  useEffect(() => {
    localStorage.setItem(
      "subjects",
      JSON.stringify(subjects)
    );
  }, [subjects]);

  const addSubject = useCallback(() => {
    if (!subject.trim()) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        name: subject,
        completed: false,
      },
    });

    setSubject("");
  }, [subject]);

  const deleteSubject = useCallback((id) => {
    dispatch({
      type: "DELETE",
      payload: id,
    });
  }, []);

  const completeSubject = useCallback((id) => {
    dispatch({
      type: "COMPLETE",
      payload: id,
    });
  }, []);

  const stats = useMemo(() => {
    const total = subjects.length;

    const completed = subjects.filter(
      (item) => item.completed
    ).length;

    const pending = total - completed;

    return {
      total,
      completed,
      pending,
    };
  }, [subjects]);

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>Study Planner Dashboard</h1>

        <SubjectForm
          subject={subject}
          setSubject={setSubject}
          addSubject={addSubject}
        />

        <Statistics
          total={stats.total}
          completed={stats.completed}
          pending={stats.pending}
        />

        <SubjectList
          subjects={subjects}
          deleteSubject={deleteSubject}
          completeSubject={completeSubject}
        />

      </div>
    </>
  );
}

export default Dashboard;