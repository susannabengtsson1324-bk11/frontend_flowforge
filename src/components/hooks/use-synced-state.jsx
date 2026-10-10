import { useState } from "react";

// Local state that starts from `source` and resets whenever `source` changes.
export function useSyncedState(source) {
  const [value, setValue] = useState(source);
  const [lastSource, setLastSource] = useState(source);

  if (lastSource !== source) {
    setLastSource(source);
    setValue(source);
  }

  return [value, setValue];
}
