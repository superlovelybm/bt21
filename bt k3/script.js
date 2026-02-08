/* Logic kiểm tra mật khẩu K3 */
function validatePasswords(event) {
    const pwd = document.getElementById('password').value;
    const confirmPwd = document.getElementById('confirmPassword').value;
    const errorMsg = document.getElementById('errorMsg');

    // So sánh giá trị của hai trường mật khẩu
    if (pwd !== confirmPwd) {
        // Nếu không khớp: Ngăn chặn submit và hiện thông báo lỗi
        event.preventDefault();
        errorMsg.innerText = "Lỗi: Hai mật khẩu không khớp nhau!";
        return false;
    }

    // Nếu khớp: Cho phép submit và báo thành công
    errorMsg.innerText = "";
    alert("Đăng ký thành công!");
    return true;
}