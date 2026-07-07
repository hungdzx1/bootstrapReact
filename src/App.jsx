// Đừng quên import Bootstrap CSS trong main.jsx hoặc tại đây:
// import 'bootstrap/dist/css/bootstrap.min.css';

import Header from './components/Header.jsx';
import Banner from './components/Banner.jsx';
import Content from './components/Content.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <Banner />
      <Content />
      <Footer />
    </div>
  );
}

export default App;