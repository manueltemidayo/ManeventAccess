export type SelectOptionData = { value: string; label: string };

export const countries: SelectOptionData[] = [
  { value: "NG", label: "Nigeria" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "IN", label: "India" },
  { value: "KE", label: "Kenya" },
  { value: "ZA", label: "South Africa" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "OTHER", label: "Other" },
];

export const timeZones: SelectOptionData[] = [
  { value: "UTC", label: "UTC" },
  { value: "Africa/Lagos", label: "West Africa Time (WAT)" },
  { value: "Africa/Nairobi", label: "East Africa Time (EAT)" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Kolkata", label: "India Standard Time (IST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
];

export const currencies: SelectOptionData[] = [
  { value: "USD", label: "USD — US Dollar" },
  { value: "EUR", label: "EUR — Euro" },
  { value: "GBP", label: "GBP — British Pound" },
  { value: "NGN", label: "NGN — Nigerian Naira" },
  { value: "KES", label: "KES — Kenyan Shilling" },
  { value: "ZAR", label: "ZAR — South African Rand" },
];

export const organizationTypes: SelectOptionData[] = [
  { value: "Business", label: "Business" },
  { value: "Event Company", label: "Event Company" },
  { value: "Educational Institution", label: "Educational Institution" },
  { value: "Church / Religious Organization", label: "Church / Religious Organization" },
  { value: "Recreation Facility", label: "Recreation Facility" },
  { value: "Other", label: "Other" },
];

export const eventOrganizationTypes: SelectOptionData[] = [
  { value: "Event Organizer", label: "Event Organizer" },
  { value: "Event Management Company", label: "Event Management Company" },
  { value: "Venue", label: "Venue" },
  { value: "Entertainment Brand", label: "Entertainment Brand" },
  { value: "Other", label: "Other" },
];

export const institutionTypes: SelectOptionData[] = [
  { value: "Primary School", label: "Primary School" },
  { value: "Secondary School", label: "Secondary School" },
  { value: "University", label: "University" },
  { value: "College", label: "College" },
  { value: "Other", label: "Other" },
];

export const churchTypes: SelectOptionData[] = [
  { value: "Local Church", label: "Local Church" },
  { value: "Multi-Campus Church", label: "Multi-Campus Church" },
  { value: "Ministry", label: "Ministry" },
  { value: "Religious Non-Profit", label: "Religious Non-Profit" },
  { value: "Other", label: "Other" },
];

export const facilityTypes: SelectOptionData[] = [
  { value: "Amusement Park", label: "Amusement Park" },
  { value: "Recreation Centre", label: "Recreation Centre" },
  { value: "Tourist Attraction", label: "Tourist Attraction" },
  { value: "Leisure Facility", label: "Leisure Facility" },
  { value: "Other", label: "Other" },
];
