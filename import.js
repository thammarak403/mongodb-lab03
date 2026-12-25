const text = v => (v === null || v === undefined || String(v).trim() === "") ? undefined : String(v).trim();
const keep = o => {
  const out = {};
  for (const k of Object.keys(o)) if (o[k] !== undefined) out[k] = o[k];
  return Object.keys(out).length ? out : undefined;
};
const list = v => (text(v) || "").split(",").map(s => s.trim()).filter(s => s);

const toDoc = r => {
  const doc = { _id: text(r.PLACE_ID) };
  doc.name = keep({ th: text(r.PLACE_NAME_TH), en: text(r.PLACE_NAME_EN) });
  doc.address = keep({
    detail: text(r.PLACE_ADDRESS), subdistrict: text(r.SUBDISTRICT_NAME_TH),
    district: text(r.DISTRICT_NAME_TH), province: text(r.PROVINCE_NAME_TH),
    region: text(r.REGION_NAME_TH), postcode: text(r.PLACE_POSTCODE)
  });
  doc.contact = keep({
    phone: text(r.PLACE_PHONE), email: text(r.PLACE_EMAIL),
    website: text(r.PLACE_WEBSITE), facebook: text(r.PLACE_FACEBOOK)
  });
  doc.star = keep({
    level: r.STAR_LEVEL === null ? undefined : r.STAR_LEVEL,
    type: text(r.STAR_TYPE_LABEL),
    start: r.STAR_DATE_START ? new Date(r.STAR_DATE_START) : undefined,
    end: r.STAR_DATE_END ? new Date(r.STAR_DATE_END) : undefined
  });
  const types = list(r.FOOD_TYPE_LABEL);
  if (types.length) doc.food_types = types;
  const loc = text(r.PLACE_LOCATION);
  if (loc && loc.indexOf(",") > 0) {
    const p = loc.split(",");
    doc.location = { lat: parseFloat(p[0]), lng: parseFloat(p[1]) };
  }
  const items = list(r.MICHELIN_DATA).map(part => {
    const i = part.indexOf(":");
    if (i < 0) return { year: parseInt(part) };
    const year = parseInt(part.slice(0, i));
    const award = part.slice(i + 1).trim();
    return award ? { year, award } : { year };
  });
  if (items.length) doc.michelin = items;
  return keep(doc);
};

const raw = require("fs").readFileSync("C:/Users/burir/restaurant.json", "utf8");
const docs = Object.values(JSON.parse(raw))[0].map(toDoc);
db.restaurants.drop();
print(Object.keys(db.restaurants.insertMany(docs).insertedIds).length);