document.getElementById('taxCalculator').addEventListener('submit', function(event) {
    event.preventDefault();
    const annualIncome = parseFloat(document.getElementById('income').value);
    let remainingIncome = annualIncome - 1200000;
    const slabs = [
      { amount: 400000, rate: 0.15 },
      { amount: 400000, rate: 0.20 },
      { amount: 400000, rate: 0.25 },
      { amount: Infinity, rate: 0.30 }
    ];
  
    let totalTax = 0;
    let taxDetails = '';
    let currentThreshold = 1200000;
  
    for (const slab of slabs) {
      if (remainingIncome > 0) {
        const slabAmount = Math.min(remainingIncome, slab.amount);
        const slabTax = slabAmount * slab.rate;
        totalTax += slabTax;
        taxDetails += `
          <p><strong>Tax at ${slab.rate * 100}%</strong> on 
          <strong>Rs. ${slabAmount.toLocaleString()}</strong> 
          (Rs. ${currentThreshold.toLocaleString()} - Rs. ${(currentThreshold + slabAmount).toLocaleString()}): 
          <strong>Rs. ${slabTax.toLocaleString()}</strong></p>`;
        remainingIncome -= slabAmount;
        currentThreshold += slabAmount;
      }
    }
  
    document.getElementById('result').innerHTML = `
      <h2>Income Tax Calculation</h2>
      ${annualIncome <= 1200000 ? '<p><strong>No tax</strong> for income up to Rs. 12,00,000</p>' : taxDetails}
      <h4>Total Income Tax: Rs. ${totalTax.toLocaleString()}</h4>
    `;
  });
  