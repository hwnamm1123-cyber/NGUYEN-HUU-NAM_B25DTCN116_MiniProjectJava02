let loginSuccess = false;
let attempts = 0;

while (attempts < 3) {
    let user = prompt("Nhập tài khoản (Lần " + (attempts + 1) + "/3):");
    let pass = prompt("Nhập mật khẩu:");

    if (user === "admin" && pass === "12345") {
        alert("Đăng nhập thành công!");
        loginSuccess = true;
        break;
    } else {
        attempts++;
        alert("Thông tin sai! Còn " + (3 - attempts) + " lần thử.");
    }
}

if (loginSuccess) {
    let libraries = ["Toán", "Văn", "Tiếng Anh"];
    let isRunning = true;

    while (isRunning) {
        let choice = prompt(
            "--- MENU THƯ VIỆN ---\n" +
            "1. Nhập lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm vị trí sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ\n" +
            "6. Nhập kho chi nhánh khác\n" +
            "0. Thoát"
        );

        if (choice === "0" || choice === null) {
            console.log("Hẹn gặp lại!");
            isRunning = false;
            break;
        }

        switch (choice) {
            case "1":
                let input = prompt("Nhập lô sách (phân cách bởi dấu phẩy):");
                if (input) {
                    let loSachMoi = input.split(",").map(ten => ten.trim());
                    libraries.push(...loSachMoi);
                    console.log("Đã thêm " + loSachMoi.length + " cuốn mới.");
                }
                break;

            case "2":
                console.log("--- DANH SÁCH KHO SÁCH HIỆN TẠI ---");
                libraries.forEach((sach, index) => {
                    console.log((index + 1) + ". " + sach);
                });
                break;

            case "3":
                let searchName = prompt("Nhập chính xác tên sách cần tìm:");
                let index = libraries.indexOf(searchName); 

                if (index !== -1) {
                    console.log("Tìm thấy '" + searchName + "' tại vị trí: " + index);
                } else {
                    console.log("Không tìm thấy sách này trong kho.");
                }
                break;

            case "4":
                let oldName = prompt("Nhập tên sách cũ cần sửa:");
                let updateIdx = libraries.indexOf(oldName);
                
                if (updateIdx !== -1) {
                    let newName = prompt("Nhập tên mới cho '" + oldName + "':");
                    libraries[updateIdx] = newName.trim();
                    console.log("Cập nhật thành công!");
                } else {
                    console.log("Sách không tồn tại.");
                }
                break;

            case "5":
                libraries.reverse(); 
                console.log("Đã đảo ngược kệ sách.");
                break;

            case "6":
                libraries = libraries.concat(["Sách Kỹ Năng", "Truyện Tranh"]);
                console.log("Đã gộp kho chi nhánh thành công.");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
                break;
        }
    }
} else {
    console.error("Truy cập bị từ chối!");
}