import { useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./UI/dialog.jsx";
import { ToggleGroup, ToggleGroupItem } from "./UI/togglegroup.jsx";
import {
  GEO_ERROR_MESSAGE,
  countryFromCoords,
  getPosition,
  isGeolocationSupported,
  localeForCountry,
} from "../lib/geoLocale.js";

export const GEO_ANSWERED_KEY = "flowforge.geoAnswered";

const TEXT = {
  en: {
    title: "Use your location?",
    description:
      "We can use your location once to set the language and currency for you. It is not stored.",
    share: "Share my location",
    skip: "No thanks",
    confirm: "Confirm",
    working: "Getting location...",
    code: "Error code",
    message: "Message",
    lookupFailed: "We found you, but couldn't work out your country.",
  },
  sv: {
    title: "Använda din plats?",
    description:
      "Vi kan använda din plats en gång för att ställa in språk och valuta åt dig. Den sparas inte.",
    share: "Dela min plats",
    skip: "Nej tack",
    confirm: "Bekräfta",
    working: "Hämtar plats...",
    code: "Felkod",
    message: "Meddelande",
    lookupFailed: "Vi hittade dig, men kunde inte avgöra ditt land.",
  },
};

/**
 * Props
 *  open, onOpenChange  - controlled dialog state
 *  language            - current app language ("en" | "sv") for the dialog text
 *  onApply({language, currency, timestamp}) - call your existing setters here
 */
export default function LocationDialog({ open, onOpenChange, language = "en", onApply }) {
  const t = TEXT[language] || TEXT.en;
  const [choice, setChoice] = useState("share");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function markAnswered() {
    try {
      localStorage.setItem(GEO_ANSWERED_KEY, "1");
    } catch {
      /* storage can be blocked; ignore */
    }
  }

  async function handleConfirm() {
    setError(null);
    markAnswered();

    if (choice !== "share") {
      onOpenChange(false);
      return;
    }

    if (!isGeolocationSupported()) {
      setError({ message: GEO_ERROR_MESSAGE });
      return;
    }

    setLoading(true);
    try {
      const position = await getPosition();
      // timestamp lives on position, lat/lng on position.coords
      const { latitude, longitude } = position.coords;
      const country = await countryFromCoords(latitude, longitude);

      if (!country) {
        setError({ message: t.lookupFailed });
        return;
      }

      onApply?.({
        ...localeForCountry(country),
        timestamp: position.timestamp, // ms since epoch, for the calendar
      });
      onOpenChange(false);
    } catch (caught) {
      // GeolocationPositionError: code 1 denied, 2 unavailable, 3 timeout
      setError({ code: caught?.code, message: caught?.message });
    } finally {
      setLoading(false);
    }
  }

  function handleOpenChange(next) {
    if (!next) markAnswered(); // closing with X counts as an answer
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            <MapPin size={18} aria-hidden="true" /> {t.title}
          </DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <ToggleGroup
          type="single"
          value={choice}
          onValueChange={setChoice}
          aria-label={t.title}
        >
          <ToggleGroupItem value="share">{t.share}</ToggleGroupItem>
          <ToggleGroupItem value="skip">{t.skip}</ToggleGroupItem>
        </ToggleGroup>

        {error && (
          <p className="auth-error" role="alert">
            {GEO_ERROR_MESSAGE}
            {error.code !== undefined && (
              <>
                <br />
                {t.code}: {error.code}
              </>
            )}
            {error.message && (
              <>
                <br />
                {t.message}: {error.message}
              </>
            )}
          </p>
        )}

        <DialogFooter>
          <button
            type="button"
            className="auth-submit"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="auth-spinner" /> {t.working}
              </>
            ) : (
              t.confirm
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}