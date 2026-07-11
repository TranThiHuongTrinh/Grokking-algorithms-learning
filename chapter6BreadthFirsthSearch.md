# Breadth-First Search (BFS)

## Tổng quan

**Breadth-First Search (BFS)** là thuật toán dùng để duyệt hoặc tìm kiếm trên **graph (đồ thị)**.

Đặc điểm quan trọng nhất của BFS là:

- Duyệt các node theo từng **mức (level)**.
- Luôn tìm được **đường đi ngắn nhất** (shortest path) trong **đồ thị không có trọng số (unweighted graph)**.

Ví dụ:

```text
A ───► B ───► D
│
└──► C ───► E
```

BFS sẽ duyệt theo thứ tự:

```text
A
├── B
├── C
├── D
└── E
```

---

# Khi nào sử dụng BFS?

BFS phù hợp khi cần trả lời các câu hỏi như:

- Có tồn tại đường đi từ A đến B không?
- Đường đi ngắn nhất từ A đến B là gì?
- Có thể đến được node nào từ một node cho trước?

Một số ứng dụng thực tế:

- AI tìm số bước di chuyển ít nhất.
- Tìm đường trong game.
- Google Maps (phiên bản đơn giản không có trọng số).
- Friend Recommendation trên mạng xã hội.
- Spell Checker.
- Web Crawler.
- Network Broadcasting.

---

# Graph (Đồ thị)

Graph là cấu trúc dữ liệu dùng để mô hình hóa mối quan hệ giữa các đối tượng.

Một graph gồm hai thành phần:

- **Node**: đại diện cho một đối tượng.
- **Edge**: đại diện cho mối quan hệ giữa hai node.

Ví dụ:

```text
Alice ───► Bob
```

Nghĩa là Alice có kết nối tới Bob.

Một node có thể kết nối tới nhiều node khác.

Các node được kết nối trực tiếp được gọi là **neighbor**.

---

# Directed Graph vs Undirected Graph

## Directed Graph

Có hướng.

```text
A ───► B
```

Quan hệ chỉ theo một chiều.

Ví dụ:

- A follows B
- A owes B money

---

## Undirected Graph

Không có hướng.

```text
A ───── B
```

Quan hệ xảy ra ở cả hai chiều.

Ví dụ:

- A và B là bạn bè.
- A và B kết nối với nhau.

---

# Ý tưởng của BFS

Giả sử muốn tìm người bán xoài trong mạng lưới bạn bè.

Không nên tìm sâu vào một người trước.

Ví dụ:

```text
You
├── Alice
├── Bob
└── Claire
```

Nếu đi theo DFS:

```text
You
↓
Alice
↓
...
```

Có thể bỏ lỡ một người bán xoài ở Bob mặc dù Bob gần hơn.

BFS sẽ tìm theo từng mức:

```text
Level 0
You

Level 1
Alice
Bob
Claire

Level 2
Peggy
Anuj
Thom
Jonny
```

Điều này đảm bảo người đầu tiên tìm thấy luôn là người gần nhất.

---

# Vì sao BFS luôn tìm được đường đi ngắn nhất?

BFS luôn duyệt theo khoảng cách từ node bắt đầu.

Ví dụ:

```text
A

Level 1
B
C

Level 2
D
E
F
```

Thuật toán sẽ luôn:

1. Duyệt toàn bộ Level 1.
2. Sau đó mới đến Level 2.
3. Tiếp tục đến Level 3.

Không bao giờ được:

```text
A
↓
B
↓
D
```

rồi mới quay lại C.

Nếu làm vậy sẽ không còn đảm bảo tìm được đường đi ngắn nhất.

---

# Queue

Để duyệt theo từng level, BFS sử dụng **Queue**.

Queue hoạt động theo nguyên tắc:

> First In First Out (FIFO)

Ví dụ:

```text
Enqueue

Alice
Bob
Claire

↓

Dequeue

Alice
Bob
Claire
```

Người vào trước sẽ được xử lý trước.

Các thao tác:

```text
enqueue()
dequeue()
peek()
```

---

# Thuật toán

1. Đưa node bắt đầu vào Queue.
2. Lấy node đầu Queue ra.
3. Nếu node là đích → kết thúc.
4. Đưa toàn bộ neighbor chưa được duyệt vào Queue.
5. Lặp lại cho đến khi Queue rỗng.

Pseudo Code

```text
enqueue(start)

while queue is not empty
    current = dequeue()

    if current is target
        return true

    enqueue(all unvisited neighbors)
```

---

# Visited Set

Trong graph có thể tồn tại chu trình.

Ví dụ:

```text
A → B
↑   ↓
└── C
```

Nếu không đánh dấu các node đã duyệt, thuật toán sẽ lặp vô hạn:

```text
A
→ B
→ C
→ A
→ B
→ C
...
```

Do đó, BFS luôn cần một **Visited Set** để đảm bảo:

- Mỗi node chỉ được duyệt một lần.
- Tránh vòng lặp vô hạn.
- Giảm số lần xử lý không cần thiết.

---

# Độ phức tạp

Giả sử:

- V = số lượng Vertex (Node)
- E = số lượng Edge

Mỗi node chỉ được duyệt một lần.

```text
O(V)
```

Mỗi cạnh cũng chỉ được đi qua một lần.

```text
O(E)
```

Tổng thời gian:

```text
O(V + E)
```

Không gian bộ nhớ:

- Queue
- Visited Set

Tệ nhất:

```text
O(V)
```

---

# BFS vs DFS

| BFS                  | DFS                         |
| -------------------- | --------------------------- |
| Queue                | Stack / Recursion           |
| Duyệt theo level     | Duyệt sâu trước             |
| Tìm shortest path    | Không đảm bảo shortest path |
| Tốn nhiều bộ nhớ hơn | Ít bộ nhớ hơn               |
| O(V + E)             | O(V + E)                    |

---

# Một số lưu ý

- BFS chỉ đảm bảo đường đi ngắn nhất trên **đồ thị không có trọng số (unweighted graph)**.
- Nếu graph có trọng số khác nhau, nên sử dụng **Dijkstra** hoặc **A\***.
- Luôn sử dụng Queue thay vì Stack.
- Luôn đánh dấu node đã duyệt để tránh lặp vô hạn.

---

# Lesson Learned

- Graph là cấu trúc dữ liệu mô tả mối quan hệ giữa các đối tượng.
- BFS là thuật toán duyệt graph theo từng level.
- BFS có thể xác định liệu có tồn tại đường đi giữa hai node hay không.
- Trong đồ thị không có trọng số, BFS luôn tìm được đường đi ngắn nhất.
- Queue (FIFO) là cấu trúc dữ liệu cốt lõi của BFS.
- Mỗi node chỉ nên được duyệt một lần bằng cách sử dụng Visited Set.
- Độ phức tạp thời gian của BFS là **O(V + E)**.
- Khi bài toán yêu cầu **"shortest path"** trên graph không có trọng số, BFS thường là lựa chọn đầu tiên.
