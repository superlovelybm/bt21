/* Logic tính BMI và Phân Loại K8 */
function calculateBMI() {
    const w = parseFloat(document.getElementById('weight').value);
    const h = parseFloat(document.getElementById('height').value);
    const resultBox = document.getElementById('resultBox');

    // Kiểm tra đầu vào hợp lệ
    if (isNaN(w) || isNaN(h) || h <= 0) {
        alert("Vui lòng nhập cân nặng và chiều cao hợp lệ!");
        return;
    }

    // Công thức tính BMI
    const bmi = (w / (h * h)).toFixed(2);
    document.getElementById('bmiValue').innerText = bmi;

    let status = "";
    // Phân loại theo tiêu chuẩn
    if (bmi < 18.5) {
        status = "Thiếu cân";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        status = "Bình thường";
    } else if (bmi >= 25 && bmi < 29.9) {
        status = "Thừa cân";
    } else {
        status = "Béo phì";
    }

    document.getElementById('bmiStatus').innerText = status;
    resultBox.classList.remove('hidden');
}