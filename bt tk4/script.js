function openTab(evt, tabName) {
    let i, tabcontent, tablinks;

    // Lấy tất cả các phần tử có class="tab-content" và ẩn chúng đi
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Lấy tất cả các nút có class="tab-link" và xóa bỏ class "active"
    tablinks = document.getElementsByClassName("tab-link");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Hiển thị tab hiện tại và thêm class "active" vào nút vừa nhấn
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}