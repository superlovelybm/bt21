/* Logic xử lý Accordion TK5 */
function handleAccordion(element) {
    // Lấy phần tử cha là .accordion-item
    const parent = element.parentElement;
    
    // Sử dụng classList.toggle để thêm hoặc xóa class "active"
    // Khi có class "active", CSS sẽ tự động điều chỉnh max-height để hiện nội dung
    parent.classList.toggle("active");
}