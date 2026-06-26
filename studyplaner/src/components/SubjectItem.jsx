function SubjectItem({
  item,
  deleteSubject,
  completeSubject,
}) {
  return (
    <li className="subject-item">
      <span
        style={{
          textDecoration: item.completed
            ? "line-through"
            : "none",
        }}
      >
        {item.name}
      </span>

      <div>
        <button
          onClick={() =>
            completeSubject(item.id)
          }
        >
          Complete
        </button>

        <button
          onClick={() =>
            deleteSubject(item.id)
          }
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default SubjectItem;