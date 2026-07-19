const bmiForm = document.getElementById("bmiForm");

const result = document.getElementById("result");

const bmiValue = document.getElementById("bmiValue");

const bmiCategory = document.getElementById("bmiCategory");


bmiForm.addEventListener("submit", function (event) {

  event.preventDefault();


  const height = Number(
    document.getElementById("height").value
  );

  const weight = Number(
    document.getElementById("weight").value
  );


  if (height <= 0 || weight <= 0) {

    alert("Please enter valid height and weight.");

    return;

  }


  const heightInMeters = height / 100;


  const bmi =
    weight /
    (heightInMeters * heightInMeters);


  const roundedBMI = bmi.toFixed(1);


  let category;


  if (bmi < 18.5) {

    category = "Underweight";

  } else if (bmi < 25) {

    category = "Normal Weight";

  } else if (bmi < 30) {

    category = "Overweight";

  } else {

    category = "Obese";

  }


  bmiValue.textContent = roundedBMI;

  bmiCategory.textContent = category;


  result.classList.remove("hidden");

});