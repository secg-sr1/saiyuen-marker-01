// Temporary diagnostics sink for the camera-refine preview: logs what the
// page reports so it can be read from the deployment's runtime logs.
module.exports = (req, res) => {
  const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || null);
  console.log("ARTEL " + String(body).slice(0, 3500));
  res.status(204).end();
};
