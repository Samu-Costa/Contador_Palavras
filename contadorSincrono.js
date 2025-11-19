const fs = require('fs')

function lerArquivo(arquivotxt){
    try{
        const leitura = fs.readFileSync(arquivotxt,'utf-8');
        return leitura
    }catch(err){
        console.log(err);
        throw new Error("Não foi possível ler o arquivo");
    }
}

function contador_Palavras_Sincrono(texto){
    const regex = /[\p{L}0-9]+(?:[-_'][\p{L}0-9]+)*/gu;
    const arquivo = texto;
    const matches = arquivo.match(regex);
    const counter = matches.length
    if (counter === 0){
        console.log("O arquivo não contém nenhuma palavra!");
    }else{
        console.log(`Numéro de palavras: ${counter}`);
    }
}


const texto = lerArquivo('arquivo.txt');
contador_Palavras_Sincrono(texto);