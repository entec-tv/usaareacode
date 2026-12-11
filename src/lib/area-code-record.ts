// Pure helpers for Firestore area-code records. Kept free of any Firebase SDK import
// so pages can use them without pulling Firestore into the initial bundle.

export type AreaCodeRecord = {
  id: string;
  code: string;
  city: string;
  state: string;
  country: string;
  timezone: string;
  carrier: string;
  isScam: boolean;
};

const STATE_NAME_TO_ABBR: Record<string, string> = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", "District of Columbia": "DC",
  Florida: "FL", Georgia: "GA", Hawaii: "HI", Idaho: "ID", Illinois: "IL",
  Indiana: "IN", Iowa: "IA", Kansas: "KS", Kentucky: "KY", Louisiana: "LA",
  Maine: "ME", Maryland: "MD", Massachusetts: "MA", Michigan: "MI", Minnesota: "MN",
  Mississippi: "MS", Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK", Oregon: "OR",
  Pennsylvania: "PA", "Rhode Island": "RI", "South Carolina": "SC", "South Dakota": "SD",
  Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT", Virginia: "VA",
  Washington: "WA", "West Virginia": "WV", Wisconsin: "WI", Wyoming: "WY",
  Alberta: "AB", "British Columbia": "BC", Manitoba: "MB", "New Brunswick": "NB",
  "Newfoundland and Labrador": "NL", "Northwest Territories": "NT", "Nova Scotia": "NS",
  Nunavut: "NU", Ontario: "ON", "Prince Edward Island": "PE", Quebec: "QC", Saskatchewan: "SK", Yukon: "YT",
};

export function adaptDbRecordToAreaCode(record: AreaCodeRecord) {
  const tzName = record.timezone || "America/New_York";
  const tzLabel = tzName.split("/").pop()?.replace("_", " ") ?? tzName;
  const cities = record.city ? record.city.split(",").map((c) => c.trim()).filter(Boolean) : [record.state];
  const trimmedState = (record.state || "").trim();
  const regionAbbr =
    trimmedState.length <= 3
      ? trimmedState.toUpperCase()
      : (STATE_NAME_TO_ABBR[trimmedState] ?? trimmedState.slice(0, 2).toUpperCase());

  return {
    code: record.code,
    region: regionAbbr,
    regionName: record.state,
    country: (record.country as any) || "US",
    timezone: tzName,
    tzLabel,
    cities,
    risk: Boolean(record.isScam),
    carrier: record.carrier || "Major NANP Carrier",
    overlays: [] as string[],
    mandatory10Digit: true,
  };
}
