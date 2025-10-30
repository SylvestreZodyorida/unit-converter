const conversions = {
    length: {
        meter: { value: 1, label: 'Mètre (m)' },
        kilometer: { value: 0.001, label: 'Kilomètre (km)' },
        centimeter: { value: 100, label: 'Centimètre (cm)' },
        millimeter: { value: 1000, label: 'Millimètre (mm)' },
        inch: { value: 39.3701, label: 'Pouce (in)' },
        foot: { value: 3.28084, label: 'Pied (ft)' },
        yard: { value: 1.09361, label: 'Yard (yd)' },
        mile: { value: 0.000621371, label: 'Mile (mi)' }
    },
    weight: {
        gram: { value: 1, label: 'Gramme (g)' },
        kilogram: { value: 0.001, label: 'Kilogramme (kg)' },
        pound: { value: 0.00220462, label: 'Livre (lb)' },
        ounce: { value: 0.035274, label: 'Once (oz)' },
        ton: { value: 0.000001, label: 'Tonne (t)' }
    },
    temperature: {
        celsius: { label: 'Celsius (°C)' },
        fahrenheit: { label: 'Fahrenheit (°F)' },
        kelvin: { label: 'Kelvin (K)' }
    },
    volume: {
        liter: { value: 1, label: 'Litre (L)' },
        milliliter: { value: 1000, label: 'Millilitre (mL)' },
        gallon: { value: 0.264172, label: 'Gallon (gal)' },
        pint: { value: 2.11338, label: 'Pinte (pt)' },
        cup: { value: 4.22675, label: 'Tasse (cup)' }
    }
};

let currentCategory = 'length';
let currentValue = 0;

function changeCategory() {
    currentCategory = document.getElementById('categorySelect').value;
    renderConversionBox();
}

function renderConversionBox() {
    const box = document.getElementById('conversionBox');
    const category = conversions[currentCategory];
    
    if (currentCategory === 'temperature') {
        // Gestion spéciale pour la température
        box.innerHTML = `
            <div class="conversion-item">
                <h3><i class="fas fa-thermometer-half"></i> Celsius</h3>
                <input type="number" id="celsius" placeholder="0" oninput="convertTemperature('celsius', this.value)">
                <small>Entrez une température en Celsius</small>
            </div>
            <div class="conversion-item">
                <h3><i class="fas fa-thermometer-half"></i> Fahrenheit</h3>
                <input type="number" id="fahrenheit" placeholder="32" oninput="convertTemperature('fahrenheit', this.value)">
                <small>Entrez une température en Fahrenheit</small>
            </div>
            <div class="conversion-item">
                <h3><i class="fas fa-thermometer-half"></i> Kelvin</h3>
                <input type="number" id="kelvin" placeholder="273.15" oninput="convertTemperature('kelvin', this.value)">
                <small>Entrez une température en Kelvin</small>
            </div>
        `;
    } else {
        // Gestion normale avec facteurs de conversion
        let html = '<div class="conversion-item">';
        html += `<h3><i class="fas fa-ruler"></i> Entrer la valeur</h3>`;
        html += `<input type="number" id="baseInput" placeholder="0" oninput="convertUnit(${currentCategory === 'length' ? 1 : currentCategory === 'weight' ? 1 : 1}, this.value)">`;
        html += `<small>Valeur en ${Object.values(category)[0].label}</small>`;
        html += '</div>';
        
        Object.entries(category).slice(1).forEach(([key, data]) => {
            html += `
                <div class="conversion-item">
                    <h3><i class="fas fa-calculator"></i> ${data.label}</h3>
                    <input type="number" id="${key}" placeholder="0" readonly>
                    <small>Conversion automatique</small>
                </div>
            `;
        });
        
        box.innerHTML = html;
    }
}

function convertUnit(baseValue, value) {
    if (!value) return;
    
    const category = conversions[currentCategory];
    
    Object.entries(category).slice(1).forEach(([key, data]) => {
        const converted = value * (category[Object.keys(category)[0]].value / data.value);
        document.getElementById(key).value = converted.toFixed(4);
    });
}

function convertTemperature(from, value) {
    if (!value) {
        document.getElementById('celsius').value = '';
        document.getElementById('fahrenheit').value = '';
        document.getElementById('kelvin').value = '';
        return;
    }
    
    value = parseFloat(value);
    let celsius = 0;
    
    if (from === 'celsius') {
        celsius = value;
    } else if (from === 'fahrenheit') {
        celsius = (value - 32) * 5/9;
    } else if (from === 'kelvin') {
        celsius = value - 273.15;
    }
    
    const fahrenheit = (celsius * 9/5) + 32;
    const kelvin = celsius + 273.15;
    
    document.getElementById('celsius').value = celsius.toFixed(2);
    document.getElementById('fahrenheit').value = fahrenheit.toFixed(2);
    document.getElementById('kelvin').value = kelvin.toFixed(2);
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    renderConversionBox();
});

