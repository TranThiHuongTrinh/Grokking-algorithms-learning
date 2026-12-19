# Lessons Learned: Chương 7 – Thuật toán Dijkstra (_Grokking Algorithms_)

Chương 7 tiếp nối chủ đề về **Đồ thị (Graphs)** bằng việc giới thiệu **Thuật toán Dijkstra**. Nếu như ở Chương 6, _Tìm kiếm theo chiều rộng (BFS)_ giúp bạn tìm đường đi có **ít chặng (cạnh) nhất**, thì Dijkstra giúp bạn tìm đường đi **nhanh nhất / tốn ít chi phí nhất** dựa trên trọng số của từng cạnh.

---

## 1. Khi nào dùng BFS, khi nào dùng Dijkstra?

| Tiêu chí                         | Breadth-First Search (BFS)                                                            | Thuật toán Dijkstra                                                                                                         |
| :------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------- |
| **Loại đồ thị**                  | Đồ thị **không trọng số** (_unweighted graph_)                                        | Đồ thị **có trọng số** (_weighted graph_)                                                                                   |
| **Ý nghĩa "đường đi ngắn nhất"** | Đường đi có **ít chặng (segment) nhất**                                               | Đường đi có **tổng trọng số nhỏ nhất**                                                                                      |
| **Ứng dụng thực tế**             | Tìm bạn bè gần nhất (1st-degree, 2nd-degree), số bước di chuyển ít nhất trong cờ vua. | Tìm tuyến đường tốn ít thời gian nhất (GPS), chuỗi giao dịch tốn ít tiền nhất (ví dụ đổi sách nhạc lấy đàn piano của Rama). |

> **Bài học cốt lõi:** Khái niệm "đường đi ngắn nhất" không chỉ giới hạn ở khoảng cách vật lý. Nó có thể là **tối thiểu hóa bất kỳ thứ gì** (thời gian, tiền bạc, chi phí tài nguyên...).

---

## 2. Quy trình 4 bước của Thuật toán Dijkstra

1. **Tìm nút "rẻ nhất" (_cheapest node_):** Là nút chưa được xử lý mà bạn có thể đi tới với chi phí/thời gian ít nhất tính từ điểm xuất phát.
2. **Cập nhật chi phí cho các nút láng giềng (_neighbors_):** Kiểm tra xem nếu đi qua nút "rẻ nhất" đó để tới các nút láng giềng thì có rẻ hơn đường đi hiện tại không. Nếu có:
   - Cập nhật lại chi phí (_cost_) mới.
   - Cập nhật lại nút cha (_parent_) thành nút hiện tại.
3. **Lặp lại:** Đánh dấu nút đó là đã xử lý (_processed_) và lặp lại bước 1 & 2 cho đến khi mọi nút trong đồ thị đều đã được xử lý (trừ nút đích).
4. **Truy vết đường đi cuối cùng:** Bắt đầu từ nút đích (`fin`), lần ngược lại cột `parent` cho đến khi về tới điểm xuất phát (`start`).

---

## 3. Các điều kiện và giới hạn quan trọng (Rất dễ mắc lỗi!)

### A. Đồ thị có chu trình (_Cycles_)

- **Chu trình** là khi bạn có thể đi từ một nút, đi vòng quanh và quay trở lại chính nút đó.
- **Đồ thị vô hướng (_undirected graph_)** thực chất tạo ra các chu trình vì hai nút đều trỏ qua lại lẫn nhau.
- Với các cạnh có trọng số dương, việc đi theo chu trình chỉ làm **tăng thêm chi phí** chứ không bao giờ giúp tìm ra đường đi ngắn nhất.
- **Bài học:** Thuật toán Dijkstra chỉ hoạt động trên **Đồ thị có hướng không chu trình (DAG - Directed Acyclic Graphs)**.

### B. Cạnh có trọng số âm (_Negative-weight edges_)

- **Điểm mấu chốt của Dijkstra:** Khi thuật toán chọn một nút có chi phí thấp nhất để xử lý, nó **giả định** rằng _không còn con đường nào rẻ hơn để đi đến nút đó nữa_.
- Giả định này **BỊ PHÁ VỠ** nếu đồ thị có cạnh trọng số âm. Bạn có thể đã xử lý xong nút đó, nhưng sau đó lại phát hiện một đường đi vòng có trọng số âm giúp giảm chi phí xuống thấp hơn.
- **Bài học:** **KHÔNG BAO GIỜ** dùng Dijkstra cho đồ thị có trọng số âm. Thay vào đó, hãy sử dụng **thuật toán Bellman-Ford**.

---

## 4. Cài đặt hoàn chỉnh bằng Python

Dưới đây là mã nguồn Python 3 hoàn chỉnh minh họa thuật toán Dijkstra (kèm hàm truy vết lộ trình cuối cùng):

```python
import math

def find_lowest_cost_node(costs, processed):
    lowest_cost = math.inf
    lowest_cost_node = None
    for node, cost in costs.items():
        if cost < lowest_cost and node not in processed:
            lowest_cost = cost
            lowest_cost_node = node
    return lowest_cost_node

def dijkstra(graph, start, goal):
    # 1. Khởi tạo bảng chi phí và bảng nút cha
    costs = {node: math.inf for node in graph}
    costs[start] = 0
    parents = {node: None for node in graph}
    processed = set()

    # 2. Vòng lặp chính
    node = find_lowest_cost_node(costs, processed)
    while node is not None:
        current_cost = costs[node]
        neighbors = graph[node]
        for neighbor, weight in neighbors.items():
            new_cost = current_cost + weight
            if new_cost < costs[neighbor]:
                costs[neighbor] = new_cost
                parents[neighbor] = node
        processed.add(node)
        node = find_lowest_cost_node(costs, processed)

    # 3. Truy vết đường đi từ goal về start
    path = []
    step = goal
    while step is not None:
        path.append(step)
        step = parents[step]
    path.reverse()

    return costs[goal], path

# Ví dụ minh họa
example_graph = {
    "start": {"a": 6, "b": 2},
    "a": {"fin": 1},
    "b": {"a": 3, "fin": 5},
    "fin": {}
}

total_cost, shortest_path = dijkstra(example_graph, "start", "fin")
print(f"Chi phí thấp nhất: {total_cost}")
print(f"Đường đi ngắn nhất: {' -> '.join(shortest_path)}")
# Kết quả:
# Chi phí thấp nhất: 6
# Đường đi ngắn nhất: start -> b -> a -> fin
```

---

## 5. Tóm tắt nhanh (Key Takeaways)

- **BFS** $\rightarrow$ Tìm đường ngắn nhất cho đồ thị **không trọng số**.
- **Dijkstra** $\rightarrow$ Tìm đường ngắn nhất cho đồ thị **có trọng số dương** (và là **DAG**).
- **Bellman-Ford** $\rightarrow$ Tìm đường ngắn nhất cho đồ thị **có trọng số âm**.
- Luôn nhớ khởi tạo chi phí các nút chưa tiếp cận được bằng vô cực (`math.inf` hoặc `float("inf")`).
