function calculate() {
    let gender = document.getElementById("gender").value;
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let waist = parseFloat(document.getElementById("waist").value);
    let neck = parseFloat(document.getElementById("neck").value);
    let hip = parseFloat(document.getElementById("hip").value);

    let h = height / 100;
    let bmi = weight / (h * h);

    let bf;
    if (gender === "male") {
        bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck)
              + 0.15456 * Math.log10(height)) - 450;
    } else {
        bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck)
              + 0.221 * Math.log10(height)) - 450;
    }

    let fatMass = (bf / 100) * weight;
    let leanMass = weight - fatMass;
    let protein = leanMass * 2;

    document.getElementById("output").innerHTML = `
        BMI: ${bmi.toFixed(2)}<br>
        Body Fat: ${bf.toFixed(2)}%<br>
        Fat Mass: ${fatMass.toFixed(1)} kg<br>
        Lean Body Mass: ${leanMass.toFixed(1)} kg<br>
        Recommended Protein: ${protein.toFixed(1)} g/day
    `;
}