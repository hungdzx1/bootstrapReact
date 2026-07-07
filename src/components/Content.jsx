import React, { useState, useEffect } from "react";
// Import các component từ React-Bootstrap
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";

const MOVIE_TYPES = {
  phim_le: "Phim Lẻ",
  phim_bo: "Phim Bộ",
  hoat_hinh: "Hoạt Hình"
};

function MovieList() {
  // 1. Khởi tạo state để lưu trữ danh sách phim
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect để tự động gọi API khi component được load
  useEffect(() => {
    fetch("/api/movies") 
      .then((response) => {
        if (!response.ok) {
          throw new Error("Không thể tải dữ liệu từ API");
        }
        return response.json();
      })
      .then((data) => {
        setMovies(Array.isArray(data) ? data : [data]);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 3. Xử lý trạng thái Loading bằng Spinner của Bootstrap
  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "300px" }}>
        <Spinner animation="border" variant="primary" role="status" />
        <span className="mt-2 text-secondary">Đang tải dữ liệu phim...</span>
      </div>
    );
  }

  // Xử lý trạng thái Lỗi bằng Alert của Bootstrap
  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">
          <strong>Lỗi:</strong> {error}
        </Alert>
      </Container>
    );
  }

  // 4. Giao diện chính hiển thị danh sách phim bằng Grid Bootstrap
  return (
    <Container className="py-4">
      <h2 className="text-center mb-4 fw-bold text-dark">Danh Sách Phim Của Tôi</h2>
      
      {/* Grid tự động chia cột: 
        xs={1}: 1 cột trên điện thoại nhỏ
        sm={2}: 2 cột trên điện thoại lớn/tablet
        md={3}: 3 cột trên màn hình máy tính
        g-4: khoảng cách giữa các card (gap)
      */}
      <Row xs={1} sm={2} md={3} className="g-4">
        {movies.map((movie) => (
          <Col key={movie.id}>
            {/* h-100 giúp các card có chiều cao bằng nhau tuyệt đối */}
            <Card className="h-100 shadow-sm border-0">
              
              {/* Ảnh thumbnail */}
              {movie.posterUrl ? (
                <Card.Img 
                  variant="top" 
                  src={movie.posterUrl} 
                  alt={movie.title} 
                  style={{ height: "250px", objectFit: "cover" }} 
                />
              ) : (
                <div 
                  className="bg-light text-muted d-flex align-items-center justify-content-center" 
                  style={{ height: "250px", fontStyle: "italic" }}
                >
                  Không có poster
                </div>
              )}

              {/* Thông tin phim */}
              <Card.Body className="d-flex flex-column gap-2">
                <Card.Title className="text-dark text-truncate" title={movie.title}>
                  {movie.title}
                </Card.Title>
                
                {/* flex-grow-1 đẩy các phần meta dữ liệu xuống đáy card cho đều nhau */}
                <Card.Text className="text-muted small flex-grow-1">
                  {movie.description || "Chưa có mô tả."}
                </Card.Text>
                
                <div className="d-flex justify-content-between small text-secondary border-top pt-2">
                  <span>📅 Năm: <strong>{movie.releaseYear}</strong></span>
                  <span>🎬 Loại: <strong>{MOVIE_TYPES[movie.type] || movie.type}</strong></span>
                </div>

                <div className="d-flex justify-content-between small text-secondary">
                  <span>👁️ Lượt xem: <strong>{movie.viewCount}</strong></span>
                  <span>⭐ Đánh giá: <strong>{movie.avgRating} ({movie.ratingCount})</strong></span>
                </div>

                {/* Badge trạng thái phim */}
                <Badge 
                  bg={movie.status === "completed" ? "success" : "warning"} 
                  className="align-self-start mt-2 px-2 py-1.5"
                  text={movie.status === "completed" ? "white" : "dark"}
                >
                  {movie.status === "completed" ? "Hoàn thành" : movie.status}
                </Badge>
              </Card.Body>
              
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;