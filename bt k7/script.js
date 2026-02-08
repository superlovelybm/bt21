/* Logic xử lý hiệu ứng Parallax K7 */
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    
    // Tìm các phần tử có hiệu ứng parallax
    const parallax1 = document.getElementById('section1');
    const parallax2 = document.getElementById('section2');

    // Thay đổi vị trí background dựa trên tốc độ cuộn (0.5 là tốc độ chậm hơn nội dung)
    // Công thức: Vị trí cuộn * Tốc độ
    if (parallax1) {
        parallax1.style.backgroundPositionY = (scrolled * 0.5) + 'px';
    }
    
    if (parallax2) {
        // Trừ đi khoảng cách so với đỉnh trang để tính toán chính xác khi cuộn tới
        const offset = scrolled - parallax2.offsetTop;
        parallax2.style.backgroundPositionY = (offset * 0.5) + 'px';
    }
});