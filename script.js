function convertCurrency(){

    // get amount
    let amount = document.getElementById("amount").value;

    // currencies
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    let result = document.getElementById("result");
    let loading = document.getElementById("loading");

    // validation
    if(amount === ""){
        result.innerHTML = "⚠️ Please enter amount";
        return;
    }

    // loading
    loading.innerHTML = "Fetching exchange rate...";
    result.innerHTML = "";

    // api url
    let url = `https://api.exchangerate-api.com/v4/latest/${from}`;

    fetch(url)

    .then(function(response){
        return response.json();
    })

    .then(function(data){

        loading.innerHTML = "";

        let rate = data.rates[to];

        let converted = amount * rate;

        result.innerHTML =
        `${amount} ${from} = ${converted.toFixed(2)} ${to}`;

    })

    .catch(function(){

        loading.innerHTML = "";

        result.innerHTML = "❌ Error fetching exchange rate";

    });

}