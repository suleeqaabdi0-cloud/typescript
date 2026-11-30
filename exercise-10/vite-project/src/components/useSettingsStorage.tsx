import { useState } from "react";

interface Settings {
  language: string;
  notifications: boolean;
}

function useSettingsStorage(key: string, initialValue: Settings) {
  const [settings, setSettings] = useState<Settings>(() => {
    const storedValue = localStorage.getItem(key);

    if (storedValue !== null) {
      return JSON.parse(storedValue) as Settings;
    }

    return initialValue;
  });

  const updateSettings = (val: Settings) => {
    setSettings(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  return [settings, updateSettings] as const;
}

export default useSettingsStorage;