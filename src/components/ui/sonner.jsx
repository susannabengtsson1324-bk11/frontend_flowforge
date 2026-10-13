import { Toaster as Sonner } from "sonner";

function Toaster({ theme = "dark", ...props }) {
  return (
    <Sonner
      theme={theme}
      className="toaster"
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast: "toast",
          description: "toast__description",
          actionButton: "toast__action",
          cancelButton: "toast__cancel",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
