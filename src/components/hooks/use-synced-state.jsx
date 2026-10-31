import { useState } from "react";

export function useSyncedState(source) {
  const [value, setValue] = useState(source);
  const [lastSource, setLastSource] = useState(source);

  if (lastSource !== source) {
    setLastSource(source);
    setValue(source);
  }

  return [value, setValue];
}
