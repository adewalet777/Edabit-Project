
function getMinMax(numbers) {
    return {
        min: Math.min(...numbers),
        max: Math.max(...numbers)
    };
}

const numbers = [10, 5, 20, 3, 15];
const result = getMinMax(numbers);
document.getElementById('result').innerText = `Min: ${result.min}, Max: ${result.max}`;