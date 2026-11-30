import EmailForm from "./components/EmailForm";
import AgeForm from "./components/AgeForm";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <div>
      <h1>React TypeScript Exercises</h1>

      {/* Email Form */}
      <EmailForm
        onSubmit={(email) => {
          console.log("Email:", email);
          alert(`Email: ${email}`);
        }}
      />

      <hr />

      {/* Age Form */}
      <AgeForm
        onSubmit={(age) => {
          console.log("Age:", age);
          alert(`Age: ${age}`);
        }}
      />

      <hr />

      {/* Contact Form */}
      <ContactForm
        onSubmit={(data) => {
          console.log("Contact Data:", data);
          alert(`Name: ${data.name}\nEmail: ${data.email}`);
        }}
      />
    </div>
  );
}

export default App;