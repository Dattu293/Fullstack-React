import {useState,useReducer,useRef,useEffect,useMemo,useCallback } from "react";
import {subjectReducer } from "../reducers/SubjectReducer";
function Dashboard() {
 const inputRef =useRef();
const [subject,setSubject] =useState("");
 const [subjects,dispatch]=useReducer(subjectReducer,[],() => JSON.parse(localStorage.getItem("subjects"
                    )
                )

                ||

                []

        );

    useEffect(() => {

        inputRef.current.focus();

    }, []);

    useEffect(() => {

        localStorage.setItem(

            "subjects",

            JSON.stringify(
                subjects
            )

        );

    }, [subjects]);

    const addSubject =
        useCallback(() => {

            if (!subject.trim())
                return;

            dispatch({

                type:
                    "ADD",

                payload:
                    subject

            });

            setSubject("");

            inputRef.current.focus();

        },

            [subject]);

    const deleteSubject =
        useCallback((id) => {

            dispatch({

                type:
                    "DELETE",

                payload:
                    id

            });

        }, []);

    const completeSubject =
        useCallback((id) => {

            dispatch({

                type:
                    "COMPLETE",

                payload:
                    id

            });

        }, []);

    const stats =
        useMemo(() => {

            const total =
                subjects.length;

            const completed =
                subjects.filter(

                    (sub) =>
                        sub.completed

                ).length;

            return {

                total,

                completed,

                pending:
                    total - completed

            };

        }, [subjects]);

    return (

        <div
            className="dashboard"
        >

            <h2>
                Study Planner
            </h2>

            <input

                ref={inputRef}

                value={subject}

                placeholder=
                "Enter Subject"

                onChange=
                {
                    (e) =>

                        setSubject(
                            e.target.value
                        )

                }

            />

            <button
                onClick={
                    addSubject
                }
            >

                Add

            </button>

            <div
                className=
                "stats"
            >

                <h3>
                    Statistics
                </h3>

                <p>
                    Total:
                    {stats.total}
                </p>

                <p>
                    Completed:
                    {stats.completed}
                </p>

                <p>
                    Pending:
                    {stats.pending}
                </p>

            </div>

            {

                subjects.map(
                    (item) => (

                        <div

                            key=
                            {item.id}

                            className=
                            "card"
                        >

                           <span>
{item.name}

{
item.completed &&
" ✅"
}

</span>

                            <button

                                onClick=
                                {

                                    () =>

                                        completeSubject(
                                            item.id
                                        )

                                }

                            >

                                Done

                            </button>

                            <button

                                onClick=
                                {

                                    () =>

                                        deleteSubject(
                                            item.id
                                        )

                                }

                            >

                                Delete

                            </button>

                        </div>

                    )

                )

            }

        </div>

    );

}

export default Dashboard;