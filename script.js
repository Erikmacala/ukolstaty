let html = ``;
let container = document.getElementById('countries');

async function loadCountries() {
    const url = "countries.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const countries = await response.json();

        countries.forEach(country => {

            const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
            const currencies = country.currencies ? Object.values(country.currencies)
                .map(currency => `${currency.name} (${currency.symbol})`)
                .join(', ') : 'N/A';
            const capital = country.capital ? country.capital.join(', ') : 'N/A';


            html += `
                <div class="country-card">
                    <div class="card-image">
                        <img src="${country.flags.png}" alt="Vlajka ${country.name.common}"/>
                    </div>
                    <div class="card-content">
                        <h2 class="card-title">${country.name.common}</h2>
                        <div class="card-info">
                            <p><strong>Official name:</strong> ${country.name.official}</p>
                            <p><i class="fa fa-bank" style="font-size:24px"></i> <strong>  Capital city:</strong> ${capital}</p>
                            <p><i class="fa fa-male" style="font-size:32px"></i> <strong>  Population:</strong> ${country.population.toLocaleString()}</p>
                            <p><i class="fa fa-globe" style="font-size:24px"></i> <strong>  Region:</strong> ${country.region}</p>
                            <p><i class="fa fa-arrows-alt" style="font-size:24px"></i><strong>  Area size:</strong> ${country.area.toLocaleString()} km²</p>
                            <p><i class="fa fa-language" style="font-size:24px"></i><strong>  Language:</strong> ${languages}</p>
                            <p><i class="fa fa-money" style="font-size:24px"></i><strong>  Currency:</strong> ${currencies}</p>
                            <p><i class="fa fa-clock-o" style="font-size:24px"></i><strong>  Time zone:</strong> ${country.timezones.join(', ')}</p>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

    } catch (error) {
        console.error(error.message);
    }
}

loadCountries();
