import { useState } from "react";

function useNumberStorage(key: string, initialValue: number) {
  const [number, setNumber] = useState<number>(() => {
    const storedValue = localStorage.getItem(key);

    if (storedValue !== null) {
      return Number(storedValue);
    }

    return initialValue;
  });

  const updateNumber = (val: number) => {
    setNumber(val);
    localStorage.setItem(key, String(val));
  };

  return [number, updateNumber] as const;
}

export default useNumberStorage;