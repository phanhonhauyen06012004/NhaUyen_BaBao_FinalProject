// LibAddBorrowing: /librarian/borrowings/add — GET members+books, POST borrowings
// Component này tạo trang thêm phiếu mượn sách

import { useEffect, useState } from 'react';
// useState: lưu dữ liệu (state)
// useEffect: chạy code khi component được render

import { Link, useNavigate } from 'react-router-dom';
// Link: chuyển trang không reload
// useNavigate: điều hướng bằng code

import { U, docLoi, homNay, sauNgay } from '../../api/index.js';
// U: chứa URL API (vd: U.members, U.books)
// docLoi: đọc lỗi từ response backend
// homNay(): trả về ngày hôm nay (YYYY-MM-DD)
// sauNgay(n): trả về ngày sau n ngày

/**

* Tạo phiếu mượn
* Khi load trang:
* * gọi API lấy danh sách members + books
* * set ngày mặc định
    */
    export default function LibAddBorrowing() {

const navigate = useNavigate();
// Hàm chuyển trang (vd: sau khi submit thành công)

const [members, setMembers] = useState([]);
// Danh sách bạn đọc → dùng cho dropdown

const [books, setBooks] = useState([]);
// Danh sách sách → dropdown

const [memberId, setMemberId] = useState('');
// ID bạn đọc được chọn (ban đầu rỗng)

const [bookId, setBookId] = useState('');
// ID sách được chọn

const [borrowDate, setBorrowDate] = useState(() => homNay());
// Ngày mượn mặc định = hôm nay
// Dùng function để tránh chạy lại nhiều lần

const [dueDate, setDueDate] = useState(() => sauNgay(14));
// Hạn trả mặc định = hôm nay + 14 ngày

// ===== LOAD DATA =====
useEffect(() => {
// useEffect chạy 1 lần khi component mount

```
(async () => {
  // Tạo hàm async để gọi API

  try {
    const [rm, rb] = await Promise.all([
      fetch(U.members),
      fetch(U.books)
    ]);
    // Gọi 2 API cùng lúc:
    // rm: response members
    // rb: response books

    if (rm.ok) setMembers(await rm.json());
    // Nếu API members thành công → lưu dữ liệu vào state

    if (rb.ok) setBooks(await rb.json());
    // Nếu API books thành công → lưu vào state

  } catch {
    // Nếu lỗi mạng → bỏ qua (dropdown sẽ rỗng)
  }
})();
```

}, []);
// [] → chỉ chạy 1 lần khi load trang

/**

* Hàm submit form
  */
  async function onSubmit(e) {

```
e.preventDefault();
```

```
// Ngăn reload trang khi submit

const body = {
  member_id: memberId,
  // ID bạn đọc

  book_id: bookId,
  // ID sách

  borrow_date: borrowDate,
  // ngày mượn

  due_date: dueDate,
  // hạn trả

  return_date: null
  // chưa trả → null
};

try {
  const r = await fetch(U.borrowings, {
    method: 'POST',
    // Gửi request POST lên server

    headers: { 'Content-Type': 'application/json' },
    // báo server là JSON

    body: JSON.stringify(body)
    // convert object → JSON string
  });

  if (r.ok) {
    // Nếu request thành công

    alert('Tạo phiếu mượn thành công!');
    // Thông báo cho user

    navigate('/librarian/borrowings');
    // chuyển về trang danh sách phiếu mượn

  } else
    alert((await docLoi(r)).message || 'Có lỗi xảy ra!');
  // Nếu lỗi → đọc message từ backend

} catch {
  alert('Lỗi kết nối Server!');
  // Nếu không gọi được API
}
```

}

// ===== UI =====
return ( <div className="container">
{/* Container chính */}

```
  <Link to="/librarian/borrowings" className="btn-back">
    Quay lại
  </Link>
  {/* Nút quay về */}

  <h1>Tạo phiếu mượn</h1>
  {/* Tiêu đề */}

  <form id="form-borrowing" onSubmit={onSubmit}>
    {/* Form → khi submit gọi onSubmit */}

    <label>Bạn đọc</label>
    <select
      name="memberId"
      required
      value={memberId}
      onChange={(e) => setMemberId(e.target.value)}
    >
      {/* Dropdown chọn bạn đọc */}

      <option value="">-- Chọn bạn đọc --</option>
      {/* Option mặc định */}

      {members.map((m) => (
        <option key={m.id} value={m.id}>
          {m.name} ({m.code})
        </option>
      ))}
      {/* Duyệt danh sách members để tạo option */}
    </select>

    <label>Sách</label>
    <select
      name="bookId"
      required
      value={bookId}
      onChange={(e) => setBookId(e.target.value)}
    >
      <option value="">-- Chọn sách --</option>

      {books.map((b) => (
        <option key={b.id} value={b.id}>
          {b.title} ({b.code})
        </option>
      ))}
      {/* Hiển thị tên sách + mã */}
    </select>

    <label>Ngày mượn</label>
    <input
      type="date"
      name="borrowDate"
      required
      value={borrowDate}
      onChange={(e) => setBorrowDate(e.target.value)}
    />
    {/* Input chọn ngày */}

    <label>Hạn trả</label>
    <input
      type="date"
      name="dueDate"
      required
      value={dueDate}
      onChange={(e) => setDueDate(e.target.value)}
    />

    <button type="submit" className="btn">
      Tạo phiếu
    </button>
    {/* Submit form */}

    <Link to="/librarian/borrowings" className="btn">
      Hủy
    </Link>
    {/* Nút hủy */}
  </form>
</div>
);
}
