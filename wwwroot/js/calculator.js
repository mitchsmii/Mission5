// Tennis Tutoring Calculator using jQuery
$(document).ready(function() {
    const hourlyRate = 50.00;
    
    // Format currency
    function formatCurrency(amount) {
        return '$' + amount.toFixed(2);
    }
    
    // Validate hours input
    function validateHours(hours) {
        const hoursError = $('#hoursError');
        
        if (hours === '' || hours === null || hours === undefined) {
            hoursError.text('Please enter a number of hours.').show();
            return false;
        }
        
        const numHours = parseFloat(hours);
        
        if (isNaN(numHours)) {
            hoursError.text('Please enter a valid number.').show();
            return false;
        }
        
        if (numHours <= 0) {
            hoursError.text('Please enter a positive number greater than zero.').show();
            return false;
        }
        
        hoursError.hide();
        return true;
    }
    
    // Calculate button click handler
    $('#calculateBtn').on('click', function() {
        const hoursInput = $('#hours').val();
        
        // Validate input
        if (!validateHours(hoursInput)) {
            $('#total').val('$0.00');
            return;
        }
        
        // Calculate total
        const hours = parseFloat(hoursInput);
        const total = hours * hourlyRate;
        
        // Display result
        $('#total').val(formatCurrency(total));
    });
    
    // Real-time validation on input change
    $('#hours').on('input', function() {
        const hoursInput = $(this).val();
        if (hoursInput !== '') {
            validateHours(hoursInput);
        } else {
            $('#hoursError').hide();
        }
    });
    
    // Prevent form submission
    $('#calculatorForm').on('submit', function(e) {
        e.preventDefault();
        $('#calculateBtn').click();
    });
});

