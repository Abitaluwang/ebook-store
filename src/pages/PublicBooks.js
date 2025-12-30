import React, { useEffect, useState } from 'react';
import { Table, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function PublicBookListing() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPublishedBooks = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/api/books/published'
        );
        setBooks(res.data.data); // use `data` as returned by backend
      } catch (err) {
        console.error(err);
        alert('Failed to load books');
      } finally {
        setLoading(false);
      }
    };

    fetchPublishedBooks();
  }, []);

  const columns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    {
      title: 'Author',
      dataIndex: 'author',
      key: 'author',
      render: (author) => author?.name || 'Unknown',
    },
    { title: 'Genre', dataIndex: 'genre', key: 'genre' },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `₹${price}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <button
          onClick={() => navigate(`/books/${record._id}`)}
          style={{
            padding: '6px 12px',
            background: '#1677ff',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          View
        </button>
      ),
    },
  ];

  if (loading) return <Spin size="large" />;

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 20 }}>📚 Available Books</h1>
      <Table
        columns={columns}
        dataSource={books}
        rowKey="_id"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}

