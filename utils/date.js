const DISPLAY_DATE_PATTERN = /^(\d{2})-(\d{2})-(\d{4})$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const BIRTH_DATE_MESSAGE =
  "Tug'ilgan sana DD-MM-YYYY formatida bo'lishi kerak (masalan: 19-08-2011)";

function pad(value) {
  return String(value).padStart(2, "0");
}

function formatDate(date) {
  return `${pad(date.getUTCDate())}-${pad(date.getUTCMonth() + 1)}-${date.getUTCFullYear()}`;
}

function buildDate(year, month, day) {
  const date = new Date(Date.UTC(year, month - 1, day));
  const isValid =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;

  return isValid ? formatDate(date) : null;
}

// Keeps birth_date as a string and returns it in DD-MM-YYYY format.
// ISO strings (YYYY-MM-DD) and Date objects are converted too.
function normalizeBirthDate(value) {
  if (value === undefined || value === null || value === "") return value;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : formatDate(value);
  }

  if (typeof value !== "string") return null;

  const trimmed = value.trim();

  const isoMatch = ISO_DATE_PATTERN.exec(trimmed);
  if (isoMatch) {
    return buildDate(Number(isoMatch[1]), Number(isoMatch[2]), Number(isoMatch[3]));
  }

  const displayMatch = DISPLAY_DATE_PATTERN.exec(trimmed);
  if (displayMatch) {
    return buildDate(Number(displayMatch[3]), Number(displayMatch[2]), Number(displayMatch[1]));
  }

  return null;
}

module.exports = {
  normalizeBirthDate,
  BIRTH_DATE_MESSAGE,
  DISPLAY_DATE_PATTERN,
};
