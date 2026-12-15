/* ==========================================================
   validateItem.js (Final Submission, Part 2)
   Checks the data that arrives at the server.
   Returns the message for the FIRST problem it finds,
   or "" (an empty string) when everything is fine.
   Use the same rules and the same exact messages as the
   Add form in your Milestone 2 spec.
   ========================================================== */

function validateItem(body) {
  // 1. If there is no body at all, stop with your first message.
  //    (hint: body can be undefined)

  // 2. Rule for field 1 (text): is it a string? Is it empty after trim()?

  // 3. Rule for field 2 (a number): the browser sent a real number,
  //    so use Number.isInteger() directly. Check the range.

  // 4. Rule for field 3 (a choice): is it a string? Is it empty?

  return "";
}

module.exports = validateItem;
