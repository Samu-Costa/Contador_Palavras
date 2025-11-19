const fs = require('fs').promises;
async function lerArquivoAssincrono (arquivotxt){
    try{
       const leitura = await fs.readFile(arquivotxt,'utf-8');
       return leitura;
    }catch(err){
        console.log(err);
        throw new Error ("Não foi possível ler o arquivo!");   
    }
}

async function contador_Palavras_Assincrono (texto){
    const regex = /[\p{L}0-9]+(?:[-_'][\p{L}0-9]+)*/gu;
    const arquivo = await texto;
    const matches = arquivo.match(regex);
    const counter = matches.length
    if (counter === 0){
        console.log("O arquivo não contém nenhuma palavra!");
    }else{
        console.log(`Numéro de palavras: ${counter}`);
    }
}


const texto = lerArquivoAssincrono('arquivo.txt');
contador_Palavras_Assincrono(texto);
