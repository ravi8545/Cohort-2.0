const app = require("./src/app");
const PORT = 3000;
const connectToDb = require("./src/config/database");

connectToDb();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
