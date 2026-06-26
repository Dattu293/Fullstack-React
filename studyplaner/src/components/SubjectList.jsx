import SubjectItem from "./SubjectItem";

function SubjectList({
  subjects,
  deleteSubject,
  completeSubject,
}) {
  return (
    <ul className="subject-list">
      {subjects.map((item) => (
        <SubjectItem
          key={item.id}
          item={item}
          deleteSubject={deleteSubject}
          completeSubject={completeSubject}
        />
      ))}
    </ul>
  );
}

export default SubjectList;