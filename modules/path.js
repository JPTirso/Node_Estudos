const path = require('path')

// nome do aruivo atual
console.log(path.basename(__filename))

//nome do diretorio atual
console.log(path.dirname(__filename))

// extensão do arquivo
console.log(path.extname(__filename))

//criar objetos path
console.log(path.parse(__filename))

// juntar camnhos de arquivos
console.log(path.join(__dirname, 'teste','teste.html'))