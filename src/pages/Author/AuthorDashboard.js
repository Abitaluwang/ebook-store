import React, { useEffect, useState } from 'react';
import { Table, Typography, Tag, Button, message } from 'antd';
import axios from 'axios';

const { Title } = Typography;

export default function AuthorDashboard() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(
          'http://localhost:5000/api/books/my-books',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // backend returns { success: true, data: books }
        setBooks(res.data.data);
      } catch (err) {
        console.error(err);
        message.error('Failed to load books');
      }
    };

    fetchBooks();
  }, []);

  // Submit book for admin review
  const submitForReview = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:5000/api/books/${bookId}/submit`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBooks((prev) =>
        prev.map((book) =>
          book._id === bookId ? { ...book, status: 'PENDING_REVIEW' } : book
        )
      );

      message.success('Book submitted for review ✅');
    } catch (err) {
      console.error(err);
      message.error('Failed to submit book');
    }
  };

  // Publish approved book
  const publishBook = async (bookId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:5000/api/books/${bookId}/publish`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBooks((prev) =>
        prev.map((book) =>
          book._id === bookId ? { ...book, status: 'PUBLISHED' } : book
        )
      );

      message.success('Book published 🎉');
    } catch (err) {
      console.error(err);
      message.error('Failed to publish book');
    }
  };

  const columns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'orange';
        if (status === 'PENDING_REVIEW') color = 'purple';
        if (status === 'APPROVED') color = 'green';
        if (status === 'PUBLISHED') color = 'blue';
        return <Tag color={color}>{status || 'DRAFT'}</Tag>;
      },
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          {record.status === 'DRAFT' && (
            <Button type="primary" onClick={() => submitForReview(record._id)}>
              Submit for Review
            </Button>
          )}
          {record.status === 'PENDING_REVIEW' && (
            <Tag color="purple">Waiting for admin approval</Tag>
          )}
          {record.status === 'APPROVED' && (
            <Button type="default" onClick={() => publishBook(record._id)}>
              Publish
            </Button>
          )}
          {record.status === 'PUBLISHED' && <Tag color="blue">Published</Tag>}
        </div>
      ),
    },
  ];

  const tableData = books.map((book) => ({
    key: book._id,
    ...book,
    status: book.status || 'DRAFT',
    createdAt: book.createdAt || new Date().toISOString(),
  }));

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2}>📚 My Books</Title>
      <Table dataSource={tableData} columns={columns} pagination={false} />
    </div>
  );
}
