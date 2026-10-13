import { useEffect, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog.jsx";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";
// NOTE: rename geoLocale.js -> geo-locale.js
import {
  countryFromCoords,
  getPosition,
  isGeolocationSupported,
  localeForCountry,
} from "../lib/geo-locale.js";

const TEXT = {
  en: {
    title: "Use your location?",
    description:
      "We can use your location once to set the language and currency for you. It is not stored.",
    share: "Share my location",
    skip: "No thanks",
    confirm: "Confirm",
    close: "Close",
    working: "Getting location...",
    error: "We couldn't use your location.",
    code: "Error code",
    message: "Message",
    unsupported: "Your browser does not support location.",
    lookupFailed: "We found you, but couldn't work out your country.",
    // GeolocationPositionError codes
    codes: {
      1: "Location access was denied.",
      2: "Your location is unavailable.",
      3: "Getting your location took too long.",
    },
  },
  sv: {
    title: "Använda din plats?",
    description:
      "Vi kan använda din plats en gång för att ställa in språk och valuta åt dig. Den sparas inte.",
    share: "Dela min plats",
    skip: "Nej tack",
    confirm: "Bekräfta",
    close: "Stäng",
    working: "Hämtar plats...",
    error: "Vi kunde inte använda din plats.",
    code: "Felkod",
    message: "Meddelande",
    unsupported: "Din webbläsare stöder inte platstjänster.",
    lookupFailed: "Vi hittade dig, men kunde inte avgöra ditt land.",
    codes: {
      1: "Åtkomst till platsen nekades.",
      2: "Din plats är inte tillgänglig.",
      3: "Det tog för lång tid att hämta din plats.",
    },
  },
};

/**
 * Props
 *  open, onOpenChange  - controlled dialog state
 *  language            - current app language ("en" | "sv") for the dialog text
 *  onApply({language, currency, timestamp}) - call your existing setters here
 */
export default function LocationDialog({
  open,
  onOpenChange,
  language = "en",
  onApply,
}) {
  const t = TEXT[language] || TEXT.en;
  const [choice, setChoice] = useState("share");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // The dialog is shown at every sign-in, so start fresh each time it opens.
  useEffect(() => {
    if (open) {
      setChoice("share");
      setError(null);
      setLoading(false);
    }
  }, [open]);

  async function handleConfirm() {
    setError(null);

    if (choice !== "share") {
      onOpenChange(false);
      return;
    }

    if (!isGeolocationSupported()) {
      setError({ message: t.unsupported });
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
      // GeolocationPositionError: code 1 denied, 2 unavailable, 3 timeout.
      // The browser's own message is English, so use ours when we have one.
      setError({
        code: caught?.code,
        message: t.codes[caught?.code] ?? caught?.message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="sm" closeLabel={t.close}>
        <DialogHeader>
          <DialogTitle>
            <MapPin size={18} aria-hidden="true" /> {t.title}
          </DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <ToggleGroup
          type="single"
          value={choice}
          // Radix sends "" when the active item is clicked again; ignore it
          // so one option always stays selected.
          onValueChange={(value) => value && setChoice(value)}
          aria-label={t.title}
        >
          <ToggleGroupItem value="share">{t.share}</ToggleGroupItem>
          <ToggleGroupItem value="skip">{t.skip}</ToggleGroupItem>
        </ToggleGroup>

        {error && (
          <p className="auth-error" role="alert">
            {t.error}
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
            aria-busy={loading}
          >
            {loading ? (
              <>
                <Loader2
                  size={16}
                  className="auth-spinner"
                  aria-hidden="true"
                />{" "}
                {t.working}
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
