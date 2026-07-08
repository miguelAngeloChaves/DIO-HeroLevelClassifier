// 1️⃣ Variáveis iniciais
let hero = ["Dio" , 1000, ""]

// 2️⃣ Estrutura de Decisão & Operadores
    if (hero[1]<= 1000) { //corrigindo erro logico no enuciado diz < 1000 = Ferro e >=1001 && <=2000 = Bronze 
        hero[2] = "Ferro";
    } else if (hero[1] >= 1001 && hero[1] <= 2000) {
        hero[2] = "Bronze";
    } else if (hero[1] >= 2001 && hero[1] <= 5000) {
        hero[2] = "Prata";
    } else if (hero[1] >= 5001 && hero[1] <= 7000) {
        hero[2] = "Ouro";
    } else if (hero[1] >= 7001 && hero[1] <= 8000) {
        hero[2] = "Platina";
    } else if (hero[1] >= 8001 && hero[1] <= 9000) {
        hero[2] = "Ascendente";
    } else if (hero[1] >= 9001 && hero[1] <= 10000) {
        hero[2] = "Imortal";
    } else {
        hero[2] = "Radiante"; // caso não tenha <= hero[1]=1000 essa condição vai execultar
    }

// 3️⃣ Saída exigida

console.log("O Herói de nome "+hero[0]+" está no nível de "+hero[2]);