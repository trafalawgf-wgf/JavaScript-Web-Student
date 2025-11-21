// Mảng ví dụ để minh họa các phương thức của mảng
const arr = [1, 2, 3, 4, 5];

arr.push(6);           // Thêm phần tử 6 vào cuối mảng → [1, 2, 3, 4, 5, 6]
arr.pop();             // Xóa phần tử cuối → [1, 2, 3, 4, 5]
arr.shift();           // Xóa phần tử đầu → [2, 3, 4, 5]
arr.unshift(0);        // Thêm phần tử 0 vào đầu → [0, 2, 3, 4, 5]
arr.concat([6, 7]);    // Nối mảng → [0, 2, 3, 4, 5, 6, 7]
arr.slice(1, 3);       // Cắt mảng từ vị trí 1 đến 3 (không lấy 3) → [2, 3]
arr.splice(1, 2);      // Xóa 2 phần tử từ vị trí 1 → [0, 4, 5]
arr.reverse();         // Đảo ngược thứ tự → [5, 4, 0]
arr.sort();            // Sắp xếp tăng dần → [0, 4, 5]
arr.indexOf(4);        // Trả về vị trí (index) của phần tử 4 → 1
arr.includes(3);       // Kiểm tra có chứa số 3 không → false
arr.find(x => x > 3);  // Tìm phần tử đầu tiên > 3 → 4
arr.filter(x => x > 3);// Lọc các phần tử > 3 → [4, 5]
arr.map(x => x * 2);   // Nhân đôi từng phần tử → [10, 8, 0]
arr.reduce((sum, x) => sum + x, 0); // Tính tổng → 9
arr.join('-');         // Ghép các phần tử bằng dấu '-' → "5-4-0"
arr.every(x => x > 2); // Kiểm tra tất cả > 2? → false
arr.some(x => x > 4);  // Kiểm tra có phần tử nào > 4? → true
arr.findIndex(x => x > 4); // Tìm vị trí phần tử đầu tiên > 4 → 0
arr.fill(9);           // Gán toàn bộ giá trị trong mảng thành 9 → [9, 9, 9]
arr.copyWithin(0, 1);  // Sao chép phần tử từ vị trí 1 sang vị trí 0 → [9, 9, 9]
arr.flatMap(x => [x, x * 2]); // Mở rộng và nhân đôi giá trị → [18, 18, 18]
arr.entries();         // Trả về bộ lặp (iterator) gồm cặp [chỉ số, giá trị]
arr.keys();            // Trả về bộ lặp (iterator) chứa các chỉ số (key)
arr.values();          // Trả về bộ lặp (iterator) chứa các giá trị (value)
arr.toString();        // Chuyển mảng thành chuỗi → "9,9,9" 