export function notFound(req, res) {
  res.status(404).json({ detail: "Not found" });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ detail: "File too large (max 25 MB)." });
  }
  if (err?.message === "Only PDF files are allowed") {
    return res.status(400).json({ detail: err.message });
  }

  const status = Number.isInteger(err?.status) ? err.status : 500;
  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ detail: "An unexpected server error occurred." });
  }
  return res.status(status).json({
    detail: err.publicMessage || err.message || "Request failed.",
  });
}
