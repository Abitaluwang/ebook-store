import React, { useEffect, useState } from 'react';
import {
  Table,
  Tag,
  Button,
  message,
  Spin,
  Modal,
  Typography,
  Select,
  Input,
} from 'antd';
import axios from 'axios';

const { Paragraph, Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export default function AdminReviewQueue() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [viewBook, setViewBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter state
  const [selectedStatuses, setSelectedStatuses] = useState([]);

  // Rejection reason
  const [rejectReason, setRejectReason] = useState('');

  // Fetch all books (pending + approved + rejected)
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(
          'http://localhost:5000/api/books/admin/all',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setBooks(res.data.data); // 🔹 updated backend response field
      } catch (err) {
        console.error(err);
        message.error('Failed to load books');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Approve book
  const approveBook = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:5000/api/books/${viewBook._id}/review`,
        { action: 'approve' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      message.success('Book approved ✅');

      // Update status in table, keep book in list
      setBooks((prev) =>
        prev.map((b) =>
          b._id === viewBook._id ? { ...b, status: 'APPROVED' } : b
        )
      );

      closeModal();
    } catch (err) {
      message.error('Approval failed');
    }
  };

  // Reject book
  const rejectBook = async () => {
    if (!rejectReason) {
      message.warning('Please enter rejection reason');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:5000/api/books/${viewBook._id}/review`,
        { action: 'reject', rejectionReason: rejectReason },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      message.success('Book rejected ❌');

      // Update status in table, keep book in list
      setBooks((prev) =>
        prev.map((b) =>
          b._id === viewBook._id
            ? { ...b, status: 'REJECTED', rejectionReason: rejectReason }
            : b
        )
      );

      closeModal();
    } catch (err) {
      message.error('Rejection failed');
    }
  };

  const openModal = (book) => {
    setViewBook(book);
    setRejectReason('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setViewBook(null);
    setRejectReason('');
  };

  // Show pending by default if no filter is selected
  const filteredBooks =
    selectedStatuses.length === 0
      ? books.filter((b) => b.status === 'PENDING_REVIEW') // default pending
      : books.filter((b) => selectedStatuses.includes(b.status));

  if (loading) return <Spin size="large" />;

  const columns = [
    { title: 'Title', dataIndex: 'title' },
    {
      title: 'Author',
      dataIndex: 'author',
      render: (author) => author?.name || 'Unknown',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      render: (price) => `$${price}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status) => (
        <Tag
          color={
            status === 'APPROVED'
              ? 'green'
              : status === 'REJECTED'
              ? 'red'
              : 'orange'
          }
        >
          {status}
        </Tag>
      ),
    },
    {
      title: 'Action',
      render: (_, record) => (
        <Button type="primary" onClick={() => openModal(record)}>
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      {/* Multi-select filter */}
      <div style={{ marginBottom: 16 }}>
        <Select
          mode="multiple"
          allowClear
          placeholder="Filter by status"
          style={{ width: 300 }}
          onChange={setSelectedStatuses}
        >
          <Option value="PENDING_REVIEW">Pending</Option>
          <Option value="APPROVED">Approved</Option>
          <Option value="REJECTED">Rejected</Option>
          <Option value="PUBLISHED">Published</Option>
        </Select>
      </div>

      {/* Book table */}
      <Table
        columns={columns}
        dataSource={filteredBooks}
        rowKey="_id"
        pagination={false}
      />

      {/* Modal */}
      <Modal
        open={isModalOpen}
        onCancel={closeModal}
        width={900}
        title={viewBook?.title}
        footer={[
          <Button key="close" onClick={closeModal}>
            Close
          </Button>,
          viewBook?.status === 'PENDING_REVIEW' && (
            <Button key="reject" danger onClick={rejectBook}>
              Reject
            </Button>
          ),
          viewBook?.status === 'PENDING_REVIEW' && (
            <Button key="approve" type="primary" onClick={approveBook}>
              Approve
            </Button>
          ),
        ]}
      >
        {viewBook && (
          <>
            <Paragraph>
              <strong>Author:</strong> {viewBook.author?.name || 'Unknown'}
            </Paragraph>

            <Paragraph>
              <strong>Price:</strong> ₹{viewBook.price}
            </Paragraph>

            <Paragraph>
              <strong>Description:</strong> {viewBook.description}
            </Paragraph>

            <Title level={5}>Book Pages</Title>

            {viewBook.pages?.length > 0 ? (
              viewBook.pages.map((page) => (
                <div
                  key={page.pageNumber}
                  style={{
                    marginBottom: 16,
                    padding: 16,
                    border: '1px solid #ddd',
                    borderRadius: 8,
                    background: '#fafafa',
                  }}
                >
                  <strong>Page {page.pageNumber}</strong>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: page.content,
                    }}
                  />
                </div>
              ))
            ) : (
              <Paragraph>No page content available</Paragraph>
            )}

            {/* Rejection reason input */}
            {viewBook.status === 'PENDING_REVIEW' && (
              <>
                <Title level={5}>Rejection Reason</Title>
                <TextArea
                  rows={3}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Enter rejection reason"
                />
              </>
            )}
          </>
        )}
      </Modal>
    </>
  );
}


