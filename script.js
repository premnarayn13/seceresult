// Form submission handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const registerNo = document.getElementById('registerNo').value.trim();
    const dob = document.getElementById('dob').value.trim();
    
    // Basic validation
    if (!registerNo || !dob) {
        alert('Please fill in all fields');
        return;
    }
    
    // Date format validation (DD/MM/YYYY)
    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!datePattern.test(dob)) {
        alert('Please enter date in DD/MM/YYYY format');
        return;
    }
    
    // Here you would typically make an API call to verify credentials
    console.log('Register No:', registerNo);
    console.log('Date of Birth:', dob);
    
    // Show success modal
    const modal = document.getElementById('successModal');
    const msCountSpan = document.getElementById('ms-count');
    const loginContainer = document.getElementById('loginContainer');
    const resultContainer = document.getElementById('resultContainer');
    
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
    
    let timeLeft = 1600;
    const interval = 10; // Update every 10ms
    
    const countdown = setInterval(() => {
        timeLeft -= interval;
        if (timeLeft <= 0) {
            timeLeft = 0;
            clearInterval(countdown);
            
            // Hide modal and show result
            modal.style.display = 'none';
            document.body.classList.remove('modal-open');
            loginContainer.style.display = 'none';
            resultContainer.style.display = 'block';
        }
        msCountSpan.textContent = timeLeft;
    }, interval);
});

// Back button handler
document.getElementById('backButton').addEventListener('click', function() {
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('loginContainer').style.display = 'block';
});

// Auto-format date input
document.getElementById('dob').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    }
    if (value.length >= 5) {
        value = value.substring(0, 5) + '/' + value.substring(5, 9);
    }
    
    e.target.value = value;
});
