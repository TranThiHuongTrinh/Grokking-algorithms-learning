# Chapter 5: Hash table

## Hash table la cach de giam do phuc tap xuong con O(1). Tuc la luu data vao trong array ung voi moi string se co moi index khac nhau, ung voi index do se lay ra number tuong ung voi string do

### Hash table thi nhanh hon ca binary (O(log(n)))

example, suppose you go to a website

### Hash table prevent duplicate entries

### Caching is common way to make things faster. All big websites use caching. And that data is cached in a hash.

### Recap

To recap, hashes are good for

- Modeling relationships from one thing to another thing
- Filter out duplicates
- Caching/memorizing data instead of making your server do work

## Collisions

Collisions is two keys have been assigned the same slot
here are two lessons here:

- Your hash function is really important. Your hash function mapped
  all the keys to a single slot. Ideally, your hash function would map
  keys evenly all over the hash.
- If those linked lists get long, it slows down your hash table a lot. But
  they won’t get long if you use a good hash function!

# Hash Tables (Bảng băm)

## 1. Khái niệm về Bảng băm (Hash Tables)

**Hash Table** là một cấu trúc dữ liệu rất mạnh mẽ và phổ biến, kết hợp giữa:

- **Hash Function (Hàm băm)**
- **Array (Mảng)**

Thay vì:

- Tìm kiếm tuần tự như mảng thông thường (`O(n)`).
- Hoặc phải sắp xếp trước rồi mới tìm kiếm nhị phân (`O(log n)`).

Hash Table cho phép **tra cứu dữ liệu gần như ngay lập tức** với thời gian trung bình:

> **O(1) — Constant Time**

Hash Table hoạt động bằng cách ánh xạ:

- **Key (Khóa)** → **Value (Giá trị)**

Trong các ngôn ngữ lập trình khác nhau, Hash Table còn được gọi là:

- Hash Map
- Map
- Dictionary (Python)
- Associative Array

---

# 2. Hàm băm (Hash Function)

Hash Table hoạt động dựa trên **Hash Function**.

Hash Function nhận đầu vào là một **key** (ví dụ: chuỗi `"apple"`), sau đó trả về một số nguyên dùng làm **index** trong mảng để lưu dữ liệu.

Ví dụ:

```text
"apple" → hash() → 4

array[4] = value
```

## Một Hash Function tốt cần có

### 1. Tính nhất quán (Deterministic)

Nếu:

```text
hash("apple") = 4
```

thì mọi lần sau đều phải luôn trả về:

```text
hash("apple") = 4
```

---

### 2. Phân phối đều (Uniform Distribution)

Các key khác nhau nên được phân bố đều vào các vị trí khác nhau.

Ví dụ tốt:

```text
apple  → 4
banana → 1
orange → 7
```

Ví dụ xấu:

```text
apple  → 4
banana → 4
orange → 4
```

Nếu quá nhiều key rơi vào cùng một vị trí thì hiệu suất sẽ giảm đáng kể.

---

# 3. Các ứng dụng thực tế (Use Cases)

## 1. Tra cứu (Lookups)

Hash Table rất phù hợp để xây dựng các mối quan hệ:

```
Tên → Số điện thoại
```

Ví dụ:

```
Alice → 0901234567
Bob   → 0987654321
```

Hoặc:

```
Website → Địa chỉ IP
```

Ví dụ:

```
google.com → 142.250.xx.xx
```

Đây chính là nguyên lý hoạt động của **DNS**.

---

## 2. Ngăn chặn dữ liệu trùng lặp (Prevent Duplicate Entries)

Hash Table có thể kiểm tra rất nhanh một phần tử đã tồn tại hay chưa.

Ví dụ:

Phòng bỏ phiếu lưu danh sách người đã bỏ phiếu.

Khi có người mới đến:

```
Đã tồn tại?
↓
Có → Từ chối
Không → Cho phép bỏ phiếu
```

Việc kiểm tra chỉ mất:

> **O(1)**

---

## 3. Caching (Bộ nhớ đệm)

Các website lớn như Facebook sử dụng Hash Table để cache dữ liệu.

Thay vì:

```
Request
↓
Tính toán lại toàn bộ dữ liệu
↓
Trả kết quả
```

Hệ thống sẽ:

```
Request
↓
Kiểm tra Hash Table
↓
Có dữ liệu?
↓
Có → Trả ngay
Không → Tính toán → Lưu cache
```

Điều này giúp:

- Tăng tốc độ tải trang
- Giảm tải máy chủ
- Cải thiện trải nghiệm người dùng

---

# 4. Xung đột (Collisions)

Trong thực tế không tồn tại Hash Function hoàn hảo.

Đôi khi:

```
hash("apple")  = 4
hash("banana") = 4
```

Hai key khác nhau cùng ánh xạ đến một vị trí.

Đây gọi là:

> **Collision (Xung đột)**

---

## Cách xử lý phổ biến

Tại mỗi index sẽ lưu một **Linked List**.

Ví dụ:

```text
Index 4

↓

apple
↓

banana
↓

orange
```

Khi cần tìm `"banana"`:

- Đến index 4
- Duyệt Linked List
- Tìm đúng key

---

## Nếu Hash Function quá tệ

Ví dụ tất cả key đều vào cùng một vị trí:

```text
apple
↓

banana
↓

orange
↓

grape
↓

...
```

Lúc này Hash Table gần như trở thành Linked List.

Hiệu suất sẽ giảm từ:

```
O(1)
```

xuống:

```
O(n)
```

---

# 5. Hiệu suất và Hệ số tải (Performance & Load Factor)

## Độ phức tạp

| Thao tác | Trung bình | Tệ nhất |
| -------- | ---------- | ------- |
| Search   | O(1)       | O(n)    |
| Insert   | O(1)       | O(n)    |
| Delete   | O(1)       | O(n)    |

Trong trường hợp trung bình, Hash Table rất nhanh.

Nhưng nếu xảy ra quá nhiều collision thì hiệu suất giảm xuống **O(n)**.

---

## Load Factor (Hệ số tải)

Công thức:

```text
Load Factor =
Số lượng phần tử
-----------------------
Số lượng ô trong mảng
```

Ví dụ:

```
70 phần tử
100 ô

Load Factor = 0.7
```

---

## Khi nào cần Resize?

Nguyên tắc phổ biến:

```
Load Factor > 0.7
```

→ Cần **Resize**.

Thông thường sẽ:

```
100 ô

↓

200 ô
```

Sau đó:

- Tạo mảng mới
- Hash lại toàn bộ phần tử
- Chuyển sang mảng mới

Việc Resize khá tốn thời gian, nhưng nó diễn ra không thường xuyên.

Nhờ đó, **chi phí trung bình (amortized cost)** của các thao tác trên Hash Table vẫn duy trì ở:

> **O(1)**

---

# Tổng kết

## Ưu điểm

- Tra cứu cực nhanh (`O(1)`)
- Chèn nhanh (`O(1)`)
- Xóa nhanh (`O(1)`)
- Rất phù hợp cho việc ánh xạ `Key → Value`

## Nhược điểm

- Có thể xảy ra **Collision**
- Cần một **Hash Function** tốt
- Phải **Resize** khi Load Factor quá cao
- Trong trường hợp xấu nhất có thể giảm xuống **O(n)**

---

# Các khái niệm quan trọng

- **Hash Table**: Cấu trúc dữ liệu ánh xạ `Key → Value`
- **Hash Function**: Hàm chuyển Key thành Index
- **Collision**: Nhiều Key cùng một Index
- **Linked List**: Cách xử lý Collision phổ biến
- **Load Factor**: Mức độ đầy của Hash Table
- **Resize/Rehash**: Mở rộng bảng băm khi quá tải
