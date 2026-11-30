import { useState } from "react";
import type { FormEvent } from "react";

interface ContactFormData {
  name: string;
  email: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
}

function ContactForm({ onSubmit }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-white p-6 shadow-lg"
    >
      <h2 className="mb-5 text-xl font-bold text-purple-600">
        Contact Form
      </h2>

      <input
        type="text"
        value={formData.name}
        onChange={(e) =>
          setFormData({ ...formData, name: e.target.value })
        }
        placeholder="Enter your name"
        required
        className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />

      <input
        type="email"
        value={formData.email}
        onChange={(e) =>
          setFormData({ ...formData, email: e.target.value })
        }
        placeholder="Enter your email"
        required
        className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-700"
      >
        Submit Contact
      </button>
    </form>
  );
}

export default ContactForm;