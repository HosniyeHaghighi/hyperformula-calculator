let hfInstance;


function initializeApp() {
    console.log('Initializing app...');
    
    const options = {
        licenseKey: 'gpl-v3'
    };
    
    
    const initialData = [
        ['10', '20', '5', '=SUM(A1:C1)']
    ];
    
    try {
        hfInstance = HyperFormula.buildFromArray(initialData, options);
        console.log('HyperFormula instance created successfully');
        setupEventListeners();
        calculateResult();
    } catch (error) {
        console.error('Error initializing HyperFormula:', error);
        document.getElementById('result').textContent = 'خطا در راه‌اندازی';
    }
}

function setupEventListeners() {
    const cellA1 = document.getElementById('cellA1');
    const cellB1 = document.getElementById('cellB1');
    const cellC1 = document.getElementById('cellC1');
    const formula = document.getElementById('formula');
    const calculateBtn = document.getElementById('calculate');
    
    cellA1.addEventListener('input', updateCellAndCalculate);
    cellB1.addEventListener('input', updateCellAndCalculate);
    cellC1.addEventListener('input', updateCellAndCalculate);
    formula.addEventListener('input', updateFormulaAndCalculate);
    
    calculateBtn.addEventListener('click', calculateResult);
}

function updateCellAndCalculate() {
    const cellA1Value = document.getElementById('cellA1').value || '0';
    const cellB1Value = document.getElementById('cellB1').value || '0';
    const cellC1Value = document.getElementById('cellC1').value || '0';
    
    try {
        hfInstance.setCellContents({ col: 0, row: 0, sheet: 0 }, cellA1Value);
        hfInstance.setCellContents({ col: 1, row: 0, sheet: 0 }, cellB1Value);
        hfInstance.setCellContents({ col: 2, row: 0, sheet: 0 }, cellC1Value);
        
        calculateResult();
    } catch (error) {
        console.error('Error updating cells:', error);
        document.getElementById('result').textContent = 'خطا در محاسبه';
    }
}

function updateFormulaAndCalculate() {
    const formulaValue = document.getElementById('formula').value || '=SUM(A1:C1)';
    
    try {
        hfInstance.setCellContents({ col: 3, row: 0, sheet: 0 }, formulaValue);
        calculateResult();
    } catch (error) {
        console.error('Error updating formula:', error);
        document.getElementById('result').textContent = 'فرمول نامعتبر';
    }
}

function calculateResult() {
    try {
        const result = hfInstance.getCellValue({ col: 3, row: 0, sheet: 0 });
        
        const resultElement = document.getElementById('result');
        
        if (result === null || result === undefined) {
            resultElement.textContent = '0';
        } else if (typeof result === 'number') {
            resultElement.textContent = result.toLocaleString('fa-IR');
        } else {
            resultElement.textContent = result.toString();
        }
        resultElement.style.color = '#007bff';
        
    } catch (error) {
        console.error('Calculation error:', error);
        const resultElement = document.getElementById('result');
        resultElement.textContent = 'خطا در محاسبه';
        resultElement.style.color = '#dc3545';
    }
}
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeApp, 100);
});

document.addEventListener('DOMContentLoaded', function() {
    const examplesList = document.querySelector('.examples ul');
    
    if (examplesList) {
        examplesList.addEventListener('click', function(e) {
            if (e.target.tagName === 'LI') {
                const formulaText = e.target.textContent.split(' - ')[0];
                document.getElementById('formula').value = formulaText;
                updateFormulaAndCalculate();
            }
        });
        
        const listItems = examplesList.querySelectorAll('li');
        listItems.forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#e9ecef';
            });
            item.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'transparent';
            });
        });
    }
});

