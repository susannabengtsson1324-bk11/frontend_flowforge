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
import { HelpLink } from "./ui/form.jsx";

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
    close: "Close",
    working: "Getting location...",
    error: "We couldn't use your location.",
    code: "Error code",
    message: "Message",
    unsupported: "Your browser does not support location.",
    lookupFailed: "We found you, but couldn't work out your country.",
    why: "Why do we ask for this information?",
    whyText:
      "Your country decides the language and currency. We send a rounded position, about 1 km, to a lookup service. You can change both later in the sidebar.",
    // GeolocationPositionError codes
    codes: {
      1: "Location is blocked for this page. Click the icon to the left of the web address, allow location, and try again.",
      2: "Your computer could not find your location. Check that location services are on in Windows or macOS settings.",
      3: "Getting your location took too long.",
    },
  },
  sv: {
    title: "Använda din plats?",
    description:
      "Vi kan använda din plats en gång för att ställa in språk och valuta åt dig. Den sparas inte.",
    share: "Dela min plats",
    skip: "Nej tack",
    close: "Stäng",
    working: "Hämtar plats...",
    error: "Vi kunde inte använda din plats.",
    code: "Felkod",
    message: "Meddelande",
    unsupported: "Din webbläsare stöder inte platstjänster.",
    lookupFailed: "Vi hittade dig, men kunde inte avgöra ditt land.",
    why: "Varför frågar vi efter det här?",
    whyText:
      "Ditt land avgör språk och valuta. Vi skickar en avrundad position, cirka 1 km, till en uppslagstjänst. Du kan ändra båda senare i sidomenyn.",
    codes: {
      1: "Plats är blockerad för sidan. Klicka på ikonen till vänster om webbadressen, tillåt plats och försök igen.",
      2: "Datorn kunde inte hitta din plats. Kontrollera att platstjänster är på i Windows eller macOS.",
      3: "Det tog för lång tid att hämta din plats.",
    },
  },
};

export default function LocationDialog({
  open,
  onOpenChange,
  language = "en",
  onApply,
}) {
  const t = TEXT[language] || TEXT.en;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setLoading(false);
    }
  }, [open]);

  async function handleShare() {
    setError(null);

    if (!isGeolocationSupported()) {
      setError({ message: t.unsupported });
      return;
    }

    setLoading(true);
    try {
      const position = await getPosition();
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

        <HelpLink question={t.why}>{t.whyText}</HelpLink>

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

        <DialogFooter className="location-dialog__actions">
          <button
            type="button"
            className="auth-submit"
            onClick={() => onOpenChange(false)}
          >
            {t.skip}
          </button>
          <button
            type="button"
            className="auth-submit"
            onClick={handleShare}
            autoFocus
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
              t.share
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
