import React, { useEffect, useState } from 'react';
import { Table, Spin } from 'antd';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function PublicBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPublishedBooks();
  }, []);

  const fetchPublishedBooks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/books');
      setBooks(res.data.books);
    } catch (error) {
      console.error(error);
      alert('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
    },
    {
      title: 'Author',
      render: (_, record) =>
        `${record.author.firstName} ${record.author.lastName}`,
    },
    {
      title: 'Genre',
      dataIndex: 'genre',
    },
    {
      title: 'Price',
      render: (_, record) => `₹${record.price}`,
    },
    {
      title: 'Action',
      render: (_, record) => (
        <button
          onClick={() => navigate(`/books/${record.id}`)}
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
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
