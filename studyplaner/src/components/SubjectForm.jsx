import { useRef, useEffect } from "react";

function SubjectForm({
  subject,
  setSubject,
  addSubject,
}) {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="subject-form">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter Subject"
        value={subject}
        onChange={(e) =>
          setSubject(e.target.value)
        }
      />

      <button onClick={addSubject}>
        Add Subject
      </button>
    </div>
  );
}

export default SubjectForm;