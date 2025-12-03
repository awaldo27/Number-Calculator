$(document).ready(function() {
    // Common function to validate inputs
    function validateInputs() {
        // Get input values
        var firstNumber = $("#firstNumber").val().trim();
        var secondNumber = $("#secondNumber").val().trim();
        
        // Check if inputs are empty or not numbers
        if (firstNumber === "" || isNaN(firstNumber) || 
            secondNumber === "" || isNaN(secondNumber)) {
            // Show error message
            $("#errorMessage").text("Please enter valid numbers in both fields.").show();
            return false;
        } else {
            // Hide error message
            $("#errorMessage").hide();
            return {
                first: parseFloat(firstNumber),
                second: parseFloat(secondNumber)
            };
        }
    }

    // Add button click handler
    $("#addButton").click(function() {
        var numbers = validateInputs();
        
        if (numbers) {
            // Calculate sum and display result
            var sum = numbers.first + numbers.second;
            $("#answer").val(sum);
        } else {
            // If validation fails, keep the invalid inputs in the fields
            // Answer field is cleared in case of failure
            $("#answer").val("");
        }
    });

    // Multiply button click handler
    $("#multiplyButton").click(function() {
        var numbers = validateInputs();
        
        if (numbers) {
            // Calculate product and display result
            var product = numbers.first * numbers.second;
            $("#answer").val(product);
        } else {
            // If validation fails, keep the invalid inputs in the fields
            // Answer field is cleared in case of failure
            $("#answer").val("");
        }
    });
});
