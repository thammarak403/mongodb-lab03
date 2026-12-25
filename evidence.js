const chk = (t) => print("[จุดตรวจ] " + t + " -> " + db.restaurants.countDocuments({ lab: "L03" }) + " / " + db.restaurants.countDocuments({}));
const R = db.restaurants;
print("ชื่อ-รหัสนักศึกษา: ______________  เวลารัน: " + new Date().toISOString());

printjson(R.deleteMany({ lab: "L03" }));
chk("เริ่มต้น (ควร 0 / 13035)");

print("== 2.1 insertOne ==");
printjson(R.insertOne({ _id: "L03-01", name: { th: "ครัวข้าวหอม" }, food_types: ["Thai Food"], address: { district: "สันทราย", province: "เชียงใหม่", region: "ภาคเหนือ", postcode: "50290" }, seats: 40, michelin: [ { year: 2024, award: "Selected" }, { year: 2023, award: "Bib Gourmand" } ], lab: "L03" }));
print("== 2.2 insertMany ==");
printjson(R.insertMany([
 { _id: "L03-02", name: { th: "ก๋วยเตี๋ยวเรือป้าน้อย" }, food_types: ["Thai Food","Noodle"], address: { province: "เชียงใหม่", region: "ภาคเหนือ" }, seats: 24, lab: "L03" },
 { _id: "L03-03", name: { th: "คาเฟ่กลางทุ่ง" }, food_types: ["Coffee Shop","Desserts"], address: { province: "เชียงใหม่", region: "ภาคเหนือ" }, seats: 30, lab: "L03" },
 { _id: "L03-04", name: { th: "ซีฟู้ดบ้านเล" }, food_types: ["Seafood"], address: { province: "ภูเก็ต", region: "ภาคใต้" }, seats: 60, lab: "L03" },
 { _id: "L03-05", name: { th: "ซากุระ" }, food_types: ["Japanese"], address: { province: "กรุงเทพมหานคร", region: "ภาคกลาง" }, seats: 50, lab: "L03" },
 { _id: "L03-06", name: { th: "ส้มตำแซ่บนัว" }, food_types: ["Thai-Isan"], address: { province: "ขอนแก่น", region: "ภาคตะวันออกเฉียงเหนือ" }, seats: 20, lab: "L03" },
 { _id: "L03-07", name: { th: "พาสต้าลุงโจ" }, food_types: ["Italian"], address: { province: "ชลบุรี", region: "ภาคตะวันออก" }, seats: 36, lab: "L03" }
]));
chk("หลัง 2.2 (ควร 7 / 13042)");

print("== 2.3 รหัสซ้ำ (ต้องขึ้น E11000) ==");
try { R.insertOne({ _id: "L03-01", name: { th: "ทดสอบ" } }) } catch (e) { print(e.message) }
chk("หลัง 2.3 (ควร 7 / 13042)");

print("== 2.4 แบบจุด (ควร 20) กับ $elemMatch (ควร 19) ==");
print(R.countDocuments({ "michelin.year": 2024, "michelin.award": "Bib Gourmand" }));
print(R.countDocuments({ michelin: { $elemMatch: { year: 2024, award: "Bib Gourmand" } } }));

print("== 3.1 $set รอบ 1 (modified 1) รอบ 2 (modified 0) ==");
printjson(R.updateOne({ _id: "L03-01" }, { $set: { seats: 45 } }));
printjson(R.updateOne({ _id: "L03-01" }, { $set: { seats: 45 } }));
print("== 3.2 $inc และ $unset (แล้วนับไม่มี seats ควร 1) ==");
printjson(R.updateOne({ _id: "L03-02" }, { $inc: { seats: 5 } }));
printjson(R.updateOne({ _id: "L03-07" }, { $unset: { seats: "" } }));
print(R.countDocuments({ lab: "L03", seats: { $exists: false } }));
print("== 3.3 $addToSet รอบ 1 (modified 1) รอบ 2 (modified 0) ==");
printjson(R.updateOne({ _id: "L03-03" }, { $addToSet: { food_types: "Bakery" } }));
printjson(R.updateOne({ _id: "L03-03" }, { $addToSet: { food_types: "Bakery" } }));
print("== 3.4 updateMany (7/7 แล้ว 3/3) ==");
printjson(R.updateMany({ lab: "L03" }, { $set: { source: "practice" } }));
print(R.countDocuments({ lab: "L03", "address.region": "ภาคเหนือ" }));
printjson(R.updateMany({ lab: "L03", "address.region": "ภาคเหนือ" }, { $set: { zone: "N" } }));
print("== 3.5 upsert (upsertedCount 1) ==");
printjson(R.updateOne({ _id: "L03-08", lab: "L03" }, { $set: { name: { th: "ร้านใหม่จาก upsert" }, seats: 12 } }, { upsert: true }));
chk("หลัง 3.5 (ควร 8 / 13043)");

print("== 4.1 ตรวจก่อนลบ แล้วลบ ==");
printjson(R.find({ _id: "L03-08" }).toArray());
printjson(R.deleteOne({ _id: "L03-08" }));
chk("หลัง 4.1 (ควร 7 / 13042)");
print("== 4.2 นับแล้วลบทั้งหมด ==");
print(R.countDocuments({ lab: "L03" }));
printjson(R.deleteMany({ lab: "L03" }));
chk("หลัง 4.2 (ควร 0 / 13035)");

print("== ข้อ 11 (แก้เป็นของตัวเอง) ==");
printjson(R.insertOne({ _id: "L03-01", lab: "L03", name: { th: "ร้านของน้ำ" }, food_types: ["Thai Food"], address: address: { province: "บุรีรัมย์", region: "ภาคตะวันออกเฉียงเหนือ" }
printjson(R.findOne({ _id: "L03-01" }));
print("== ข้อ 12 ==");
printjson(R.insertMany([ { _id: "L03-02", lab: "L03", seats: 30, food_types: [] }, { _id: "L03-03", lab: "L03", seats: 40, food_types: [] } ]));
chk("หลังข้อ 12 (ควร 3 / 13038)");
print("== ข้อ 13 ==");
printjson(R.updateOne({ _id: "L03-02", lab: "L03" }, { $set: { "address.province": "ระยอง" }, $inc: { seats: 4 } }));
print("== ข้อ 14 (modified 3 แล้ว 0) ==");
printjson(R.updateMany({ lab: "L03" }, { $addToSet: { food_types: "Coffee Shop" } }));
printjson(R.updateMany({ lab: "L03" }, { $addToSet: { food_types: "Coffee Shop" } }));
print("== ข้อ 15 ==");
print(R.countDocuments({ lab: "L03" }));
printjson(R.find({ lab: "L03" }).toArray());
printjson(R.deleteMany({ lab: "L03" }));
chk("หลังข้อ 15 (ควร 0 / 13035)");