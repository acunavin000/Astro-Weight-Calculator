// creates variable named planet and has all planet info in it
var planets = [ 
    ['Pluto', 0.06], 
    ['Neptune', 1.148], 
    ['Uranus', 0.917], 
    ['Saturn', 1.139], 
    ['Jupiter', 2.640], 
    ['Mars', 0.3895], 
    ['Moon', 0.1655], 
    ['Earth', 1], 
    ['Venus', 0.9032], 
    ['Mercury', 0.377], 
    ['Sun', 27.9] 
];

//creates the dropdow for the planets 
var dropdown = document.getElementById("planets");

//reverses the dropdown so it starts with Sun and adds the planets to dropdown
planets.reverse().forEach(function(planet) {
    var option = document.createElement("option");
    option.textContent = planet[0];
    option.value = planet[0];
    dropdown.appendChild(option);
})

//calculates your new weight on selected planet
function calculateWeight(weight, planetName) { 
                                                 
    var newWeight;
    planets.forEach(function(planet){
        if (planet[0] === planetName){
            newWeight = weight * planet[1];
        } 
    }); 
    return newWeight;
} 
//creates the function for when the calculate button is clicked
function handleClickEvent(e) {
                                                 
    var userWeight = parseFloat(document.getElementById("user-weight").value);
    if (isNaN(userWeight)){
        document.getElementById("output").innerText = "Please enter a valid number for weight.";
        return;
    }
                                                
    var planetName = document.getElementById("planets").value;
                                                 
    var result = calculateWeight(userWeight, planetName);
                                                 
// creates string showing the message
  let message = `If you were on ${planetName}, you would weigh ${result.toFixed(2)}lbs!`;
    document.getElementById("output").innerText = message;
}

                                                
    document.getElementById("calculate-button").onclick = handleClickEvent;
    
    
    
    
    // Write your JavaScript code here! 
    // We are going to solve this by breaking the problem into three parts. 
    // Programmers like automating things, we'll populate the HTML drop down options using code, 
    // instead of having to type out all the values. 
    // Create a function that does the some math and gives us the new weight. 
    // Then create a function that responds when the user clicks on the button. 

    // 1. Populate the dropdown element with the data found in the planets array. 
    // The value of each option should be the planet's name. 
    // Use the following built-in methods: 
    // `.forEach` `document.createElement` `document.getElementById` `.appendChild` 
    // 2. Write the code to return the correct weight
    // 3. Declare a variable called userWeight and assign the value of the user's weight.
    // 4. Delcare a variable called planetName and assign the name of the selected planet from the drop down. 
    // 5. Declare a variable called result and assign the value of the new calculated weight.
    // 6. Write code to display the message shown in the screenshot.
    // 7. Set the #calculate-button element's onclick method to use the handleClickEvent function.                                           
    // 8. Make it look nice by attaching  a style.css file to your index.html and writing some basic styling, 
    // feel free to add classes and id's to the HTML elements as you need, 
    // import.a google font and use it for some or all of the text on your page. 
    // Bonus Challenges 
    // 8. Reverse the drop down order so that the sun is first.