
const mongoose = require("mongoose");

const app = require("./src/app");

const PORT = process.env.PORT || 5000;

function connectToDb() {
    mongoose.connect("mongodb+srv://raviprajapati8545_db_user:ZFfSSUJ3sVAgXSl0@cluster0.fksepd3.mongodb.net/day-6")
        .then(() => {
            console.log("Database connected");
        })
        .catch(()=>{
            console.log("Database failed")
        })
}
connectToDb();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
