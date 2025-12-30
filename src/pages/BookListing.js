import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Row,
  Col,
  Input,
  Select,
  Spin,
  Pagination,
  Typography,
  Button,
  Modal,
} from 'antd';
import axios from 'axios';

const { Title } = Typography;
const { Option } = Select;

export default function BookListing() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  // Modal state
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/api/books/published'
        );
        setBooks(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading)
    return (
      <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />
    );

  // Filter and search
  const filteredBooks = books
    .filter((b) =>
      selectedCategory === 'all' ? true : b.genre === selectedCategory
    )
    .filter((b) => b.title.toLowerCase().includes(searchQuery.toLowerCase()));

  // Pagination
  const indexOfLast = currentPage * booksPerPage;
  const indexOfFirst = indexOfLast - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);

  return (
    <div
      style={{
        padding: '30px 50px',
        minHeight: '100vh',
        background: '#F7F8FA',
      }}
    >
      <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
        Explore Books
      </Title>

      {/* Search and filter */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12}>
          <Input
            placeholder="Search by title"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={6}>
          <Select
            value={selectedCategory}
            onChange={setSelectedCategory}
            style={{ width: '100%' }}
          >
            <Option value="all">All Genres</Option>
            <Option value="Fiction">Fiction</Option>
            <Option value="Non-Fiction">Non-Fiction</Option>
            <Option value="Self-Help">Self Help</Option>
          </Select>
        </Col>
        <Col xs={24} sm={6}>
          <Select
            value={sortOrder}
            onChange={setSortOrder}
            style={{ width: '100%' }}
          >
            <Option value="default">Default</Option>
            <Option value="price-asc">Price: Low to High</Option>
            <Option value="price-desc">Price: High to Low</Option>
          </Select>
        </Col>
      </Row>

      {/* Book Grid */}
      <Row gutter={[16, 16]}>
        {currentBooks.map((book) => (
          <Col xs={24} sm={12} md={8} lg={6} key={book._id}>
            <Card
              hoverable
              cover={
                <img
                  alt={book.title}
                  src={book.coverImage || 'https://via.placeholder.com/200x280'}
                  style={{ height: 280, objectFit: 'cover' }}
                />
              }
            >
              <Card.Meta
                title={book.title}
                description={`${book.userId?.firstName || ''} ${
                  book.userId?.lastName || ''
                }`}
              />

              <div style={{ marginTop: 8 }}>₹{book.price}</div>
              <Button
                style={{ marginTop: 10, width: '100%' }}
                type="primary"
                onClick={() => setSelectedBook(book) || setIsModalOpen(true)}
              >
                View Details
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <Pagination
          current={currentPage}
          pageSize={booksPerPage}
          total={filteredBooks.length}
          onChange={setCurrentPage}
          showSizeChanger={false}
        />
      </div>

      {/* Modal for reading */}
      <Modal
        title={selectedBook?.title}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        width={800}
        footer={null}
      >
        {selectedBook?.pages?.length > 0 ? (
          selectedBook.pages.map((page) => (
            <div key={page.pageNumber} style={{ marginBottom: 20 }}>
              <strong>Page {page.pageNumber}</strong>
              <div dangerouslySetInnerHTML={{ __html: page.content }} />
            </div>
          ))
        ) : (
          <p>No content available</p>
        )}
      </Modal>
    </div>
  );
}

