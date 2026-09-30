export function exportCSV(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => {
          let value = String(cell ?? "");

          // Reduce CSV formula-injection risk for untrusted text cells.
          if (typeof cell === "string" && /^\s*[=+\-@]/.test(value)) {
            value = `'${value}`;
          }

          return `"${value.replace(/"/g, '""')}"`;
        })
        .join(","),
    )
    .join("\r\n");

  triggerDownload(
    new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    filename,
  );
}

export function exportJSON(filename, payload) {
  const json = JSON.stringify(payload, null, 2);

  triggerDownload(
    new Blob([json], { type: "application/json;charset=utf-8;" }),
    filename,
  );
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}