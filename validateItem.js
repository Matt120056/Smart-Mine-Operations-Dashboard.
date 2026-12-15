/* ==========================================================
   validateItem.js (Final Submission, Part 2)
   Checks the data that arrives at the server.
   Returns the message for the FIRST problem it finds,
   or "" (an empty string) when everything is fine.
   Use the same rules and the same exact messages as the
   Add form in your Milestone 2 spec.
   ========================================================== */


function validateItem(body) {
  if (!body) {
    return "Enter a sensor ID, for example GAS-011.";
  }

  const sensorId = body.sensorId;
  const type = body.type;
  const location = body.location;
  const readingText = String(body.reading ?? "").trim();
  const description = body.description;

  if (typeof sensorId !== "string" || sensorId.trim() === "") {
    return "Enter a sensor ID, for example GAS-011.";
  }

  if (sensorId.trim().length > 10) {
    return "Keep the sensor ID to 10 characters or fewer.";
  }

  if (typeof type !== "string" || type === "") {
    return "Choose what the sensor measures from the Sensor type list.";
  }

  if (typeof location !== "string" || location === "") {
    return "Choose the zone where the sensor is installed.";
  }

  if (readingText === "") {
    return "Enter the current reading, for example 72.5.";
  }

  const reading = Number(readingText);

  if (Number.isNaN(reading)) {
    return "The reading must be a number, for example 72.5.";
  }

  if (reading < 0 || reading > 1000) {
    return "The reading must be between 0 and 1000.";
  }

  if (typeof description !== "string" || description.trim() === "") {
    return "Add a short field note describing where the sensor is and what it watches.";
  }

  return "";
}

module.exports = validateItem;
