const button = document.getElementById("btn");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

button.addEventListener("click", fetchQuote);

function fetchQuote() {
    loading.innerText = "Loading...";
    result.innerText = "";

    fetch("https://api.quotable.io/random")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response failed");
            }
            return response.json();
        })
        .then(data => {
            loading.innerText = "";
            result.innerHTML = `
                <p>"${data.content}"</p>
                <small>- ${data.author}</small>
            `;
        })
        .catch(error => {
            loading.innerText = "";
            result.innerText = "Error fetching data";
            console.error(error);
        });
}
