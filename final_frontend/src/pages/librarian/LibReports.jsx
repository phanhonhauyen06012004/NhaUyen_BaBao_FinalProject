// LibReports: /librarian/reports — GET U.stats (reports/stats)
// Component này dùng để hiển thị báo cáo tổng quan hệ thống

import { useEffect, useState } from 'react';
// useState: lưu dữ liệu
// useEffect: chạy khi component load

import { Link } from 'react-router-dom';
// Link: dùng để chuyển trang

import { U } from '../../api/index.js';
// U: chứa URL API (vd: U.stats)

/**

* Báo cáo (`/librarian/reports`)
* Gọi API để lấy số liệu:
* * tổng sách
* * tổng bạn đọc
* * tổng phiếu mượn
* * số đang mượn (pending)
* * số quá hạn (overdue)
    */
    export default function LibReports() {

const [stats, setStats] = useState(null);
// stats: dữ liệu trả về từ API
// null = chưa load hoặc lỗi

const [error, setError] = useState(false);
// error: dùng để biết có lỗi khi gọi API hay không

useEffect(() => {
// Chạy 1 lần khi component render lần đầu

```
(async () => {
  // Tạo hàm async để gọi API

  try {
    const r = await fetch(U.stats);
    // Gọi API lấy dữ liệu báo cáo

    if (!r.ok) throw new Error('fail');
    // Nếu response lỗi → nhảy vào catch

    setStats(await r.json());
    // Lưu dữ liệu JSON vào state stats

    setError(false);
    // Reset trạng thái lỗi

  } catch {
    setError(true);
    // Đánh dấu là có lỗi

    setStats(null);
    // Xóa dữ liệu (vì lỗi)
  }
})();
```

}, []);
// [] → chỉ chạy 1 lần khi load trang

const d = stats || {};
// Nếu stats null → dùng object rỗng {}
// giúp tránh lỗi khi truy cập d.xxx

// Ước lượng số phiếu đã trả
const daTra = (d.totalBorrowings ?? 0) - (d.pending ?? 0);
// totalBorrowings: tổng phiếu mượn
// pending: số phiếu chưa trả
// ?? 0: nếu undefined → dùng 0
// => daTra = đã trả = tổng - chưa trả

  return (
    <div className="container">
      <Link to="/librarian" className="btn-back">
        Quay lại
      </Link>
      <h1>Báo cáo</h1>
      <p className="reports-subtitle">Tổng quan thống kê thư viện</p>

      {/* 5 thẻ: sách, bạn đọc, tổng phiếu, đang mượn, quá hạn */}
      <div className="reports-stats" id="reports-stats">
        <div className="reports-row reports-row1">
          <div className="report-card card-books">
            <span className="report-icon" aria-hidden="true">
              📚
            </span>
            <div className="report-card-inner">
              <span className="label">Tổng sách</span>
              <span className="value" id="stat-books">
                {stats ? d.totalBooks : '–'}
              </span>
            </div>
          </div>
          <div className="report-card card-members">
            <span className="report-icon" aria-hidden="true">
              👤
            </span>
            <div className="report-card-inner">
              <span className="label">Tổng bạn đọc</span>
              <span className="value" id="stat-members">
                {stats ? d.totalMembers : '–'}
              </span>
            </div>
          </div>
          <div className="report-card card-borrowings">
            <span className="report-icon" aria-hidden="true">
              📋
            </span>
            <div className="report-card-inner">
              <span className="label">Tổng phiếu mượn</span>
              <span className="value" id="stat-borrowings">
                {stats ? d.totalBorrowings : '–'}
              </span>
            </div>
          </div>
        </div>
        <div className="reports-row reports-row2">
          <div className="report-card card-pending">
            <span className="report-icon" aria-hidden="true">
              ⏳
            </span>
            <div className="report-card-inner">
              <span className="label">Đang mượn</span>
              <span className="value" id="stat-pending">
                {stats ? d.pending : '–'}
              </span>
            </div>
          </div>
          <div className="report-card card-overdue">
            <span className="report-icon report-icon-warning" aria-hidden="true">
              ⚠️
            </span>
            <div className="report-card-inner">
              <span className="label">Sách quá hạn</span>
              <span className="value" id="stat-overdue">
                {stats ? d.overdue : '–'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="reports-section">
        <h2>Tổng quan</h2>
        <div className="report-summary-box" id="report-summary">
          {error && <span style={{ color: 'red' }}>Không thể kết nối Server để lấy báo cáo!</span>}
          {!error && !stats && <span className="reports-loading">Đang tải...</span>}
          {!error && stats && (
            <div style={{ lineHeight: 1.8 }}>
              • <strong>Tổng kho sách:</strong> {d.totalBooks} cuốn
              <br />• <strong>Số lượng bạn đọc:</strong> {d.totalMembers} thành viên
              <br />• <strong>Tình trạng mượn trả:</strong> Tổng {d.totalBorrowings} phiếu (
              <span style={{ color: 'blue' }}>{d.pending} đang mượn</span>,{' '}
              <span style={{ color: 'green' }}>{daTra} đã trả</span>)<br />• <strong>Cảnh báo:</strong>{' '}
              <span style={{ color: 'red', fontWeight: 'bold' }}>{d.overdue} sách quá hạn</span> cần thu hồi.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
