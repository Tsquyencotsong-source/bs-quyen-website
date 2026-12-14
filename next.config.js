/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Chuyển hướng các URL hỏng mà Google Search Console báo 404
  async redirects() {
    return [
      // Google bò nhầm chuỗi "/bên" trong JS của bai-tap-lung.html (đã gỡ 16/11/2026)
      { source: "/b%C3%AAn", destination: "/bai-tap-lung", permanent: true },
      { source: "/bên", destination: "/bai-tap-lung", permanent: true },
      // Link bị cắt cụt từ một trang Facebook bên ngoài
      { source: "/blog/thoat-vi-dia-", destination: "/blog/thoat-vi-dia-dem-co-can-mo", permanent: true },
      // Mã QR in trên tờ tư vấn ngắn trước mổ cột sống (B1-D) -> bản đầy đủ PDF.
      // permanent: false để sau này đổi file đích mà không phải in lại mã QR.
      ...[
        ["1", "loai1-noi-soi-loi-ben"],
        ["2", "loai2-lay-dia-dem-loi-sau"],
        ["3", "loai3-co-dinh-han-xuong"],
        ["4a", "loai4a-nan-chinh-bien-dang-nguoi-lon"],
        ["4b", "loai4b-mo-veo-cot-song-tuoi-vi-thanh-nien"],
        ["5", "loai5-chan-thuong-cot-song"],
        ["6", "loai6-u-cot-song"],
        ["7", "loai7-lao-cot-song"],
      ].map(([ma, file]) => ({
        source: `/tuvan/${ma}`,
        destination: `/tai-lieu/tu-van-mo-cot-song/${file}.pdf`,
        permanent: false,
      })),
    ];
  },
};
module.exports = nextConfig;
