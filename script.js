document.addEventListener("DOMContentLoaded", () => {
    //CARREGAMENTO DOS CARDS    
    const cardArray = [
        {
            name: "ana1",
            img: "images/ana.png"
        },
    
        {
            name: "ana1",
            img: "images/ana.png"
        },

        {
            name: "ana2",
            img: "images/ana2.png"
        },

        {
            name: "ana2",
            img: "images/ana2.png"
        },

        {
            name: "ana3",
            img: "images/ana3.png"
        },

        {
            name: "ana3",
            img: "images/ana3.png"
        },

        {
            name: "ana4",
            img: "images/ana4.png"
        },

         {
            name: "ana4",
            img: "images/ana4.png"
        },

        {
            name: "ana5",
            img: "images/ana5.png"
        },

        {
            name: "ana5",
            img: "images/ana5.png"
        },

        {
            name: "ana6",
            img: "images/ana6.png"
        },

        {
            name: "ana6",
            img: "images/ana6.png"
        },

        {
            name: "ana7",
            img: "images/ana7.png"
        },

        {
            name: "ana7",
            img: "images/ana7.png"
        },

        {
            name: "ana8",
            img: "images/ana8.png"
        },

        {
            name: "ana8",
            img: "images/ana8.png"
        },

        {
            name: "ana9",
            img: "images/ana9.png"
        },

        {
            name: "ana9",
            img: "images/ana9.png"
        },

        {
            name: "ana10",
            img: "images/ana10.png"
        },

        {
            name: "ana10",
            img: "images/ana10.png"
        },

        {
            name: "ana11",
            img: "images/ana11.png"
        },

        {
            name: "ana11",
            img: "images/ana11.png"
        },

        {
            name: "ana12",
            img: "images/ana12.png"
        },

        {
            name: "ana12",
            img: "images/ana12.png"
        },

        {
            name: "ana13",
            img: "images/ana13.png"
        },

        {
            name: "ana13",
            img: "images/ana13.png"
        },

        {
            name: "ana14",
            img: "images/ana14.png"
        },

        {
            name: "ana14",
            img: "images/ana14.png"
        },

        {
            name: "ana15",
            img: "images/ana15.png"
        },

        {
            name: "ana15",
            img: "images/ana15.png"
        },

        {
            name: "ana16",
            img: "images/ana16.png"
        },

        {
            name: "ana16",
            img: "images/ana16.png"
        },

        {
            name: "ana17",
            img: "images/ana17.png"
        },

        {
            name: "ana17",
            img: "images/ana17.png"
        },

        {
            name: "ana18",
            img: "images/ana18.png"
        },

        {
            name: "ana18",
            img: "images/ana18.png"
        },

        {
            name: "ana19",
            img: "images/ana19.png"
        },

        {
            name: "ana19",
            img: "images/ana19.png"
        },

        {
            name: "ana20",
            img: "images/ana20.png"
        },

        {
            name: "ana20",
            img: "images/ana20.png"
        },

        {
            name: "ana21",
            img: "images/ana21.png"
        },

        {
            name: "ana21",
            img: "images/ana21.png"
        },

        {
            name: "ana22",
            img: "images/ana22.png"
        },

        {
            name: "ana22",
            img: "images/ana22.png"
        },

        {
            name: "ana23",
            img: "images/ana23.png"
        },

        {
            name: "ana23",
            img: "images/ana23.png"
        },

        {
            name: "ana24",
            img: "images/ana24.png"
        },

        {
            name: "ana24",
            img: "images/ana24.png"
        },

        {
            name: "ana25",
            img: "images/ana25.png"
        },

        {
            name: "ana25",
            img: "images/ana25.png"
        },

        {
            name: "ana26",
            img: "images/ana26.png"
        },

        {
            name: "ana26",
            img: "images/ana26.png"
        },

        {
            name: "ana27",
            img: "images/ana27.png"
        },

        {
            name: "ana27",
            img: "images/ana27.png"
        }

        
    ]

    cardArray.sort(() => 0.5 - Math.random());

    const grid = document.querySelector(".grid");


    const resultDisplay = document.querySelector("#result");
    var cardsChosen = [];
    var cardsChosenId = [];
    var pares = [];


    //Criando a tela 
    function createBoard(){
        for(let i = 0; i<cardArray.length; i++){
            var card = document.createElement("img");
            card.setAttribute("src", "images/card.png");
            card.setAttribute("data-id", i);
            card.addEventListener("click", flipCard);
            grid.appendChild(card);

        }
    }

    //VERIFICANDO SE OS CARDS SÃO IGUAIS    

    function checkforMatch(){
        var cards = document.querySelectorAll("img");
        const optionOneId = cardsChosenId[0];
        const optionTwoId = cardsChosenId[1];

        //CLICAR DUAS VEZES NO MESMO CARD 

        if(optionOneId == optionTwoId){
            cards[optionOneId].setAttribute("src", "images/card.png");
            cards[optionTwoId].setAttribute("src", "images/card.png");
            alert("Você clicou na mesma Aninha!");
        }

        //ENCONTRAR UM PAR

        else if(cardsChosen[0] == cardsChosen[1]){
            alert("Parabéns, você encontrou um par de Aninhas!");
            cards[optionOneId].setAttribute("src", "images/white.png");
            cards[optionTwoId].setAttribute("src", "images/white.png");
            cards[optionOneId].removeEventListener("click", flipCard);
            cards[optionTwoId].removeEventListener("click", flipCard);
            pares.push(cardsChosen);
        } 
        
        //ENCONTRAR UM PAR ERRADO

        else{
            cards[optionOneId].setAttribute("src", "images/card.png");
            cards[optionTwoId].setAttribute("src", "images/card.png");
            alert("Ops, tente novamente!");
        }

        cardsChosen = [];
        cardsChosenId = [];
        resultDisplay.textContent = pares.length;

        if(pares.length == cardArray.length/2){
            resultDisplay.textContent = "Parabéns, você encontrou todas as Aninhas!";
        }
    }


    //VIRANDO CARDS 

    function flipCard(){
        var cardId = this.getAttribute("data-id");
        cardsChosen.push(cardArray[cardId].name);
        cardsChosenId.push(cardId);
        this.setAttribute("src", cardArray[cardId].img);

        if(cardsChosen.length == 2){
            setTimeout(checkforMatch, 500);
        }
            
    }

    createBoard();
});