// LibAddBook: /librarian/books/add — POST /api/books
// File này dùng để tạo trang thêm sách mới, gửi dữ liệu lên API

import { useState } from 'react';
// Hook để tạo state (biến có thể thay đổi trong component)

import { Link, useNavigate } from 'react-router-dom';
// Link: dùng để chuyển trang không reload
// useNavigate: dùng để chuyển hướng bằng code

import { U, docLoi } from '../../api/index.js';
// U: chứa các URL API (vd: U.books)
// docLoi: hàm đọc lỗi từ response backend

/**

* Thêm sách (`/librarian/books/add`).
* category nhập text → map thành category_id
* quantity parseInt (ép sang số), mặc định 0
* Thành công → chuyển về /librarian/books
  */
  export default function LibAddBook() {
  const navigate = useNavigate();
  // Tạo hàm điều hướng trang

const [code, setCode] = useState('');
// State lưu mã sách

const [title, setTitle] = useState('');
// State lưu tên sách

const [author, setAuthor] = useState('');
// State lưu tên tác giả

const [category, setCategory] = useState('');
// State lưu category (text nhập vào)

const [publishYear, setPublishYear] = useState('');
// State lưu năm xuất bản

const [quantity, setQuantity] = useState('0');
// State lưu số lượng (mặc định = "0")

const [pdfUrl, setPdfUrl] = useState('');
// State lưu link PDF

const [image, setImage] = useState('');
// State lưu URL ảnh bìa

/**

* Hàm xử lý khi submit form
  */
  async function onSubmit(e) {
  e.preventDefault();
  // Ngăn reload trang khi submit form

```
const body = {
```

```
  code, // mã sách
  title, // tên sách
  author, // tác giả

  category_id: category || null,
  // nếu category rỗng → gửi null

  publish_year: publishYear,
  // năm xuất bản

  quantity: parseInt(quantity, 10) || 0,
  // ép quantity sang số, nếu lỗi → 0

  pdf_url: pdfUrl,
  // link PDF

  image: image || null
  // nếu không có ảnh → null
};

try {
  const r = await fetch(U.books, {
    method: 'POST',
    // Gửi request POST

    headers: { 'Content-Type': 'application/json' },
    // Báo cho server biết gửi JSON

    body: JSON.stringify(body)
    // Chuyển object thành JSON string
  });

  if (r.ok) {
    // Nếu request thành công (status 200–299)

    alert('Thêm sách mới thành công!');
    // Thông báo

    navigate('/librarian/books');
    // Chuyển về trang danh sách sách
  } else
    alert((await docLoi(r)).message || 'Có lỗi xảy ra!');
  // Nếu lỗi → đọc message từ backend
} catch {
  alert('Lỗi kết nối Server!');
  // Nếu không gọi được API (server chết, mất mạng)
}
```

}

return ( <div className="container">
{/* Container bao ngoài */}

```
  {/* Nút quay lại */}
  <Link to="/librarian/books" className="btn-back">
    Quay lại
  </Link>

  <h1>Thêm sách</h1>
  {/* Tiêu đề */}

  <form id="form-book" onSubmit={onSubmit}>
    {/* Form khi submit sẽ gọi onSubmit */}

    <label>Mã sách</label>
    <input
      type="text"
      name="code"
      required
      value={code}
      onChange={(e) => setCode(e.target.value)}
    />
    {/* Khi nhập → cập nhật state code */}

    <label>Tên sách</label>
    <input
      type="text"
      name="title"
      required
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <label>Tác giả</label>
    <input
      type="text"
      name="author"
      value={author}
      onChange={(e) => setAuthor(e.target.value)}
    />

    <label>Thể loại</label>
    <input
      type="text"
      name="category"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    />

    <label>Năm xuất bản</label>
    <input
      type="text"
      name="publishYear"
      placeholder="VD: 2020"
      // gợi ý cho user

      maxLength={4}
      // chỉ cho nhập tối đa 4 ký tự

      pattern="[0-9]{4}"
      // chỉ cho nhập đúng 4 số

      value={publishYear}
      onChange={(e) => setPublishYear(e.target.value)}
    />

    <label>Số lượng</label>
    <input
      type="number"
      name="quantity"
      min={0}
      // không cho nhập số âm

      placeholder="0"
      value={quantity}
      onChange={(e) => setQuantity(e.target.value)}
    />

    <label style={{ display: 'block', marginBottom: 5, fontWeight: 500 }}>
      Link ảnh bìa sách (URL):
    </label>
    <input
      type="text"
      id="book-image"
      className="form-control"
      placeholder="Dán link ảnh sách vào đây (https://...)"
      style={{
        width: '100%',
        padding: 10,
        borderRadius: 6,
        border: '1px solid #cbd5e1'
      }}
      value={image}
      onChange={(e) => setImage(e.target.value)}
    />

    <label>Link PDF đọc thử</label>
    <input
      type="url"
      name="pdfUrl"
      placeholder="https://... hoặc đường dẫn file PDF"
      value={pdfUrl}
      onChange={(e) => setPdfUrl(e.target.value)}
    />

    <button type="submit" className="btn">
      Thêm sách
    </button>
    {/* Submit form */}

    <Link to="/librarian/books" className="btn">
      Hủy
    </Link>
    {/* Nút hủy → quay lại */}
  </form>
</div>
);
  }
