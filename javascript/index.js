// javascript/index.js
const query = "SELECT * FROM users WHERE id = " + req.query.id;
db.execute(query);
