const messages = {
    en: {
        empty: "Please enter a city!",
        notfound: "City not found. Try again!",
        error: "Something went wrong. Please try again later."
    },
    el: {
        empty: "Παρακαλώ γράψε μια πόλη!",
        notfound: "Η πόλη δεν βρέθηκε. Δοκίμασε ξανά!",
        error: "Κάτι πήγε στραβά. Παρακαλώ δοκίμασε ξανά αργότερα."
    }
};

document.getElementById("searchBtn").addEventListener("click", async function() {
    const inputCity = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("result");
    const lang = document.getElementById("language").value;
    const msg = messages[lang];

    if (!inputCity) {
        resultDiv.textContent = msg.empty;
        return;
    }

    try {
        const response = await fetch(`https://wttr.in/${encodeURIComponent(inputCity)}?format=j1&lang=${lang}`);

        if (!response.ok) {
            if (response.status === 404) {
                resultDiv.textContent = msg.notfound;
                return;
            } else {
                throw new Error(`Server responded with status: ${response.status}`);
            }
        }
        
        const data = await response.json();
        if (!data || !data.current_condition || data.current_condition.length === 0) {
            resultDiv.textContent = msg.notfound;
            return;
        }

        const temp = data.current_condition[0].temp_C;
        const desc = data.current_condition[0].weatherDesc[0].value;
        
        if (lang === "en") {
            resultDiv.textContent = `The temperature in ${inputCity} is ${temp}°C and the weather is: ${desc}.`;
        } else {
            resultDiv.textContent = `Η θερμοκρασία στην ${inputCity} είναι ${temp}°C και ο καιρός: ${desc}.`;
        }
        
    } catch (error) {
        console.error(error);
        resultDiv.textContent = msg.error;
    }
});

