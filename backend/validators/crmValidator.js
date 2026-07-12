const ALLOWED_STATUS = [
  "GOOD_LEAD_FOLLOW_UP",
  "DID_NOT_CONNECT",
  "BAD_LEAD",
  "SALE_DONE",
];

const ALLOWED_SOURCES = [
  "leads_on_demand",
  "meridian_tower",
  "eden_park",
  "varah_swamy",
  "sarjapur_plots",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanValue(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function validateRecord(record) {
  const cleaned = {
    created_at: cleanValue(record.created_at),
    name: cleanValue(record.name),
    email: cleanValue(record.email),
    country_code: cleanValue(record.country_code),
    mobile_without_country_code: cleanValue(record.mobile_without_country_code),
    company: cleanValue(record.company),
    city: cleanValue(record.city),
    state: cleanValue(record.state),
    country: cleanValue(record.country),
    lead_owner: cleanValue(record.lead_owner),
    crm_status: cleanValue(record.crm_status),
    crm_note: cleanValue(record.crm_note),
    data_source: cleanValue(record.data_source),
    possession_time: cleanValue(record.possession_time),
    description: cleanValue(record.description),
  };

  // Validate email
  if (
    cleaned.email &&
    !EMAIL_REGEX.test(cleaned.email)
  ) {
    cleaned.email = "";
  }

  // Validate CRM Status
  if (
    !ALLOWED_STATUS.includes(cleaned.crm_status)
  ) {
    cleaned.crm_status = "GOOD_LEAD_FOLLOW_UP";
  }

  // Validate Data Source
  if (
    !ALLOWED_SOURCES.includes(cleaned.data_source)
  ) {
    cleaned.data_source = "";
  }

  // Validate Date
  if (
    cleaned.created_at &&
    isNaN(new Date(cleaned.created_at).getTime())
  ) {
    cleaned.created_at = "";
  }

  // Clean Mobile Number
  cleaned.mobile_without_country_code =
    cleaned.mobile_without_country_code.replace(/\D/g, "");

  // Skip records without email AND mobile
  if (
    cleaned.email === "" &&
    cleaned.mobile_without_country_code === ""
  ) {
    return null;
  }

  return cleaned;
}

function validateRecords(records) {
  const validRecords = [];

  for (const record of records) {
    const validated = validateRecord(record);

    if (validated) {
      validRecords.push(validated);
    }
  }

  return validRecords;
}

module.exports = {
  validateRecords,
};