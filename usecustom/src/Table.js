import { useEffect, useState } from "react";
import uitil from "./uitil.json";

function useTable() {
  const [rows, setRows] = useState([]);
  const [cards, setCards] = useState([]);

  const addRows = () => {
    setRows((prev) => {
      if (prev.length >= 10) return prev;

      return [...prev, { sno: prev.length + 1, name: "", pin: "" }];
    });
  };

  useEffect(() => {
    if (rows.length === 10 && rows.some((row) => row.name === "" || row.pin === "")) {
      setRows((prev) =>
        prev.map((row, index) => ({
          ...row,
          name: uitil[index]?.name ?? "",
          pin: uitil[index]?.pin ?? "",
        }))
      );
    }
  }, [rows]);

  const addCard = () => {
    setCards((prev) => {
      if (prev.length >= 2) return prev;

      const item = uitil[prev.length] ?? { name: "", pin: "", mobile: "" };

      return [
        ...prev,
        {
          id: prev.length + 1,
          name: item.name,
          pin: item.pin,
          mobile: item.mobile,
        },
      ];
    });
  };

  return {
    rows,
    cards,
    addRows,
    addCard,
  };
}

export default useTable;