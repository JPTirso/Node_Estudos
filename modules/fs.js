const fs = require("fs");
const path = require("path");

//criar uma pasta
// fs.mkdir(path.join(__dirname, '/teste'),(error) => {
//     if (error){
//         return console.log("erro: ",error)
//     }
//     else{
//         console.log("Pasta criada com sucesso")
//     }
// })

//criar um arquivo
fs.writeFile(
  path.join(__dirname, "/teste", "teste.html"),
  "<h1> Hello world </h1>",
  (error) => {
    if (error) {
      return console.log("Erro: ", error);
    } else {
      console.log("Arquivo criado com sucesso");
      //adicionar a um arquivo
      fs.appendFile(
        path.join(__dirname, "/teste", "teste.html"),
        "\n<h1> Hello Node </h1>",
        (error) => {
          if (error) {
            return console.log("error:", error);
          } else {
            console.log("Arquivo modificado com sucesso");
            // ler arquivos
            fs.readFile(
              path.join(__dirname, "/teste", "teste.html"),
              "utf8",
              (error, data) => {
                if (error) {
                  console.log("erro: ", error);
                } else {
                  console.log("Data: ", data);
                }
              },
            );
          }
        },
      );
    }
  },
);
