import useNumberStorage from "./components/useNumberStorage";
import useSettingsStorage from "./components/useSettingsStorage";
import useLocalStorage from "./components/useLocalStorage";

interface Settings {
  language: string;
  notifications: boolean;
}

function App() {
  // Exercise 1: Number Storage
  const [number, setNumber] = useNumberStorage("myNumber", 0);

  // Exercise 2: Settings Storage
  const [settings, setSettings] = useSettingsStorage("mySettings", {
    language: "Somali",
    notifications: true,
  });

  // Exercise 3: Generic Local Storage
  const [name, setName] = useLocalStorage<string>("myName", "");

  const [genericSettings, setGenericSettings] = useLocalStorage<Settings>(
    "genericSettings",
    {
      language: "English",
      notifications: false,
    }
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-center text-3xl font-bold text-slate-800">
          Custom Hooks Exercises
        </h1>

        {/* Exercise 1 */}
        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold text-blue-600">
            1. useNumberStorage
          </h2>

          <p className="mb-4 text-3xl font-bold">{number}</p>

          <div className="flex gap-3">
            <button
              onClick={() => setNumber(number - 1)}
              className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
            >
              - Decrease
            </button>

            <button
              onClick={() => setNumber(number + 1)}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              + Increase
            </button>
          </div>
        </section>

        {/* Exercise 2 */}
        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold text-green-600">
            2. useSettingsStorage
          </h2>

          <label className="mb-3 block font-medium">Language</label>

          <select
            value={settings.language}
            onChange={(e) =>
              setSettings({
                ...settings,
                language: e.target.value,
              })
            }
            className="mb-4 w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="Somali">Somali</option>
            <option value="English">English</option>
            <option value="Arabic">Arabic</option>
          </select>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  notifications: e.target.checked,
                })
              }
              className="h-5 w-5"
            />

            <span>Enable Notifications</span>
          </label>

          <div className="mt-4 rounded-lg bg-slate-50 p-3">
            <p>Language: {settings.language}</p>
            <p>
              Notifications: {settings.notifications ? "On" : "Off"}
            </p>
          </div>
        </section>

        {/* Exercise 3 */}
        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold text-purple-600">
            3. useLocalStorage Generic
          </h2>

          <label className="mb-2 block font-medium">Your Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mb-4 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
          />

          <p className="mb-5">
            Saved name: <span className="font-bold">{name}</span>
          </p>

          <h3 className="mb-3 font-semibold">Generic Settings</h3>

          <select
            value={genericSettings.language}
            onChange={(e) =>
              setGenericSettings({
                ...genericSettings,
                language: e.target.value,
              })
            }
            className="mb-4 w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="English">English</option>
            <option value="Somali">Somali</option>
            <option value="Arabic">Arabic</option>
          </select>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={genericSettings.notifications}
              onChange={(e) =>
                setGenericSettings({
                  ...genericSettings,
                  notifications: e.target.checked,
                })
              }
              className="h-5 w-5"
            />

            <span>Generic Notifications</span>
          </label>
        </section>
      </div>
    </div>
  );
}

export default App;