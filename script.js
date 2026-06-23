const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".converter__currency-select");



function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValuetoConvert = document.querySelector(".currency-value-to-convert"); //valor  em real
    const currencyValueConverted = document.querySelector(".currency-value"); //outras moedas



    const dolartoday = 5.1
    const eurotoday = 5.9
    const bitcointoday = 330000
    const libraToDay = 6.8

    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"

        }).format(inputCurrencyValue / dolartoday)
    }
    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue / eurotoday)
    }
    if(currencySelect.value == "bitcoin"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US",{
            style:"currency",
            currency:"USD"
        }).format(inputCurrencyValue / bitcointoday)
    }
    if (currencySelect.value == "libra"){
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB",{
            style:"currency",
            currency:"GBP"
        }).format(inputCurrencyValue / libraToDay)
    }


    currencyValuetoConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)


}
function changeCurrency(){
    const currencyName = document.getElementById("currency-name");
    const currencyImagem = document.querySelector(".currency-img");

   
    if (currencySelect.value == "dolar"){
         currencyName.innerHTML = "Dólar americano"
         currencyImagem.src ="./assets/estados-unidos (1) 1.png"

    }
     if (currencySelect.value == "euro"){
         currencyName.innerHTML = "Euro"
         currencyImagem.src = "./assets/euro.png"
    }
    if(currencySelect.value == "bitcoin"){
        currencyName.innerHTML = "₿ Bitcoin"
        currencyImagem.src = "./assets/bitcoin 1.png"

    }
    if(currencySelect.value == "libra"){
        currencyName.innerHTML = "£ Libra"
        currencyImagem.src = "./assets/libra 1.png"
    }
   
convertValues()
}

currencySelect.addEventListener("change",changeCurrency);
convertButton.addEventListener("click", convertValues);
