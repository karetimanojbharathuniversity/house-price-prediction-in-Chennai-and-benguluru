document.getElementById('predictionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get square footage (checks both possible input names)
    const sqft = document.getElementsByName('sqft')[0]?.value || document.getElementsByName('area')[0]?.value;
    
    if (sqft) {
        // Generate a random demo price based on sqft
        const basePrice = parseFloat(sqft);
        const randomMultiplier = (Math.random() * (8000 - 5000) + 5000); 
        const prediction = ((basePrice * randomMultiplier) / 100000).toFixed(2);
        
        document.getElementById('result').innerHTML = `<h3>Estimated Price: ₹ ${prediction} Lakhs</h3>`;
    }
});