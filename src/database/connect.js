const mongoose = require("mongoose")

const connectToDataBase = async() => {
    await mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.pdbbnp8.mongodb.net/database?`)
    .then(()=>{console.log("Conexão feita com sucesso")})
    .catch((error)=>{console.log(error)})
}

module.exports = connectToDataBase