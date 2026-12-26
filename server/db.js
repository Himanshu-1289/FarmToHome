const Database = require("better-sqlite3");
const db = new Database(process.env.DB_PATH || "farmdirect.sqlite");
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('customer','farmer','delivery')),phone TEXT DEFAULT '',address TEXT DEFAULT '',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY AUTOINCREMENT,farmer_id INTEGER NOT NULL REFERENCES users(id),name TEXT NOT NULL,category TEXT NOT NULL,description TEXT DEFAULT '',price REAL NOT NULL,unit TEXT NOT NULL DEFAULT 'kg',stock REAL NOT NULL,location TEXT DEFAULT '',image_url TEXT DEFAULT '',status TEXT NOT NULL DEFAULT 'pending',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY AUTOINCREMENT,customer_id INTEGER NOT NULL REFERENCES users(id),delivery_partner_id INTEGER REFERENCES users(id),delivery_address TEXT NOT NULL,payment_method TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'placed',subtotal REAL NOT NULL,delivery_fee REAL NOT NULL,total REAL NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS order_items(id INTEGER PRIMARY KEY AUTOINCREMENT,order_id INTEGER NOT NULL REFERENCES orders(id),product_id INTEGER NOT NULL REFERENCES products(id),product_name TEXT NOT NULL,quantity REAL NOT NULL,unit_price REAL NOT NULL,farmer_id INTEGER NOT NULL REFERENCES users(id));
`);
const count = db.prepare("SELECT COUNT(*) n FROM products").get().n;
if(!count){
 const password = require("bcryptjs").hashSync("demo123",10);
 const farmer = db.prepare("INSERT OR IGNORE INTO users(name,email,password_hash,role,phone,address) VALUES(?,?,?,?,?,?)");
 farmer.run("Ravi Kumar","farmer@farmdirect.demo",password,"farmer","9000000001","Hosur, Tamil Nadu");
 farmer.run("Meera Farm","meera@farmdirect.demo",password,"farmer","9000000002","Bangalore, Karnataka");
 const f1=db.prepare("SELECT id FROM users WHERE email=?").get("farmer@farmdirect.demo").id;
 const f2=db.prepare("SELECT id FROM users WHERE email=?").get("meera@farmdirect.demo").id;
 const ins=db.prepare("INSERT INTO products(farmer_id,name,category,description,price,unit,stock,location,image_url,status) VALUES(?,?,?,?,?,?,?,?,?,?)");
 const samples=[
 [f1,"Fresh Tomatoes","Vegetables","Naturally ripened farm tomatoes",32,"kg",80,"Hosur","https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800","approved"],
 [f1,"Red Onions","Vegetables","Freshly harvested onions",28,"kg",100,"Hosur","https://images.unsplash.com/photo-1508747703725-719777637510?w=800","approved"],
 [f2,"Organic Spinach","Leafy Greens","Tender green spinach leaves",20,"bunch",45,"Bangalore","https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800","approved"],
 [f2,"Fresh Carrots","Vegetables","Crunchy farm carrots",40,"kg",65,"Bangalore","https://images.unsplash.com/photo-1445282768818-728615cc910a?w=800","approved"],
 [f2,"Fresh Apples","Fruits","Crisp seasonal apples",120,"kg",30,"Bangalore","https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800","approved"],
 [f1,"Sweet Bananas","Fruits","Naturally ripened bananas",45,"dozen",40,"Hosur","https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800","approved"]
 ];
 samples.forEach(x=>ins.run(...x));
}
module.exports=db;
