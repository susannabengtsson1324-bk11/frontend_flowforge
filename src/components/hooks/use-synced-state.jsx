import { useState } from "react";

/* Local, editable copy of a value the parent owns.
   Starts as `source` and resets to it whenever `source` changes,
   for example a text field's draft that follows the saved value.

   The reset happens during render, not in useEffect, as the React docs
   recommend: the component never shows one frame with the old value.

   Compared by identity: pass a number, a string or a stable object.
   An object or array recreated on every parent render resets the copy every time. */
export function useSyncedState(source) {
  const [value, setValue] = useState(source);
  const [lastSource, setLastSource] = useState(source);

  // Object.is instead of !==, because NaN !== NaN is always true.
  // With !==, a NaN source would reset on every render and React would stop
  // with "Too many re-renders".
  if (!Object.is(lastSource, source)) {
    setLastSource(source);
    setValue(source);
  }

  return [value, setValue];
}
