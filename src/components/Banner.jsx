import Carousel from 'react-bootstrap/Carousel';

function Banner() {
  return (
    // interval={3000}: Tự động chuyển ảnh sau 3 giây. Có thể bỏ nếu muốn người dùng tự bấm.
    <Carousel interval={3000} indicators={true}>
      
      {/* ẢNH 1 */}
      <Carousel.Item style={{ height: '450px' }}>
        <img
          className="d-block w-100 h-100"
          src="https://picsum.photos/1200/450?random=1" // Link ảnh mẫu 1
          alt="First slide"
          style={{ objectFit: 'cover' }} // Giúp ảnh không bị méo khi co giãn
        />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Phim Bom Tấn Mới Nhất</h3>
          <p>Trải nghiệm điện ảnh đỉnh cao ngay tại nhà của bạn.</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* ẢNH 2 */}
      <Carousel.Item style={{ height: '450px' }}>
        <img
          className="d-block w-100 h-100"
          src="https://picsum.photos/1200/450?random=2" // Link ảnh mẫu 2
          alt="Second slide"
          style={{ objectFit: 'cover' }}
        />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Thế Giới Hoạt Hình</h3>
          <p>Tổng hợp những bộ phim hoạt hình anime hot nhất tuần qua.</p>
        </Carousel.Caption>
      </Carousel.Item>

      {/* ẢNH 3 */}
      <Carousel.Item style={{ height: '450px' }}>
        <img
          className="d-block w-100 h-100"
          src="https://picsum.photos/1200/450?random=3" // Link ảnh mẫu 3
          alt="Third slide"
          style={{ objectFit: 'cover' }}
        />
        <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
          <h3>Cập Nhật Liên Tục</h3>
          <p>Hàng trăm tập phim bộ mới được vietsub mỗi ngày.</p>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>
  );
}

export default Banner;