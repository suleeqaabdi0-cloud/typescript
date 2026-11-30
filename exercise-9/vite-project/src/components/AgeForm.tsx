import { useState } from "react";
import type { FormEvent } from "react";

interface AgeFormProps {
  onSubmit: (age: number) => void;
}

function AgeForm({ onSubmit }: AgeFormProps) {
  const [age, setAge] = useState<number>(0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (age < 18) {
      alert("You must be 18 or older!");
      return;
    }

    onSubmit(age);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-white p-6 shadow-lg"
    >
      <h2 className="mb-5 text-xl font-bold text-green-600">
        Age Form
      </h2>

      <input
        type="number"
        value={age === 0 ? "" : age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Enter your age"
        required
        className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        Submit Age
      </button>
    </form>
  );
}

export default AgeForm;