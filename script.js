function perguntar(){

    let pergunta =
    document.getElementById("pergunta").value.toLowerCase();


    let resposta =
    document.getElementById("resposta");


    if(pergunta.includes("fotossíntese")){

        resposta.innerHTML =
        "Fotossíntese é o processo onde as plantas usam luz do Sol, água e gás carbônico para produzir energia.";

    }

    else if(pergunta.includes("matemática")){

        resposta.innerHTML =
        "Matemática é a ciência que estuda números, cálculos e formas de resolver problemas.";

    }

    else if(pergunta.includes("história")){

        resposta.innerHTML =
        "História estuda acontecimentos do passado para entendermos a sociedade atual.";

    }

    else {

        resposta.innerHTML =
        "Ainda estou aprendendo. Tente perguntar sobre matemática, história ou fotossíntese, Ex: O que é fotossíntese?.";

    }

}