import React, { useState } from 'react';
import axios from 'axios';
import {
  Form,
  Input,
  Button,
  InputNumber,
  Typography,
  Divider,
  Space,
  message as antdMessage,
} from 'antd';
import TipTapEditor from '../components/TipTapEditor';

const { Title, Text } = Typography;

export default function AddBookPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isbn, setIsbn] = useState('');
  const [coverImage, setCoverImage] = useState(
    'https://via.placeholder.com/150'
  );
  const [userId, setUserId] = useState('');
  const [author, setAuthor] = useState('');
  const [pages, setPages] = useState([{ pageNumber: 1, content: '' }]);

  // Update page content
  const updatePageContent = (index, html) => {
    const updatedPages = [...pages];
    updatedPages[index].content = html;
    setPages(updatedPages);
  };

  // Add new page
  const addNewPage = () => {
    setPages([...pages, { pageNumber: pages.length + 1, content: '' }]);
  };

  // Save book
  const handleSaveBook = async () => {
    if (
      !title ||
      !description ||
      !price ||
      !isbn ||
      !coverImage ||
      !userId ||
      !author
    ) {
      antdMessage.error('Please fill all required fields.');
      return;
    }

    try {
      const token = localStorage.getItem('token');

      // 1️⃣ Save book to backend
      const newBookData = {
        title,
        description,
        price: Number(price),
        isbn,
        coverImage,
        userId,
        author,
        metadata: {
          pages: pages.length,
          publishedYear: 2025,
          language: 'English',
        },
        pageCount: pages.length,
        pages,
        genre: ['Fiction'],
      };

      await axios.post('http://localhost:5000/api/books', newBookData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      antdMessage.success('✅ Book saved successfully!');

      // 2️⃣ Save book to localStorage for Author Dashboard
      const savedBooks = JSON.parse(localStorage.getItem('authorBooks')) || [];
      savedBooks.push({
        title: newBookData.title,
        price: newBookData.price,
        status: 'DRAFT', // default status
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('authorBooks', JSON.stringify(savedBooks));

      // 3️⃣ Reset form if needed (optional)
      // setTitle(''); setDescription(''); etc.
    } catch (error) {
      if (error.response) {
        antdMessage.error(`❌ Server Error: ${error.response.data.message}`);
      } else {
        antdMessage.error('❌ Network error: Cannot connect to server');
      }
    }
  };

  // 💾 Save Draft
  // const saveDraft = async () => {
  //   setStatus('DRAFT');
  //   await handleSaveBook();
  // };

  // 📤 Submit for Review
  // const submitForReview = async () => {
  //   setStatus('PENDING_REVIEW');
  //   await handleSaveBook();
  // };
  return (
    <div
      style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: 24,
        background: '#f0f2f5',
        borderRadius: 12,
      }}
    >
      <Title level={2}>📚 Add New Book</Title>

      <Form layout="vertical">
        <Form.Item label="Title" required>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </Form.Item>

        <Form.Item label="Description" required>
          <Input.TextArea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Author" required>
          <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </Form.Item>

        <Form.Item label="Price" required>
          <InputNumber
            min={0}
            style={{ width: '100%' }}
            value={price}
            onChange={(val) => setPrice(val)}
          />
        </Form.Item>

        <Form.Item label="ISBN" required>
          <Input value={isbn} onChange={(e) => setIsbn(e.target.value)} />
        </Form.Item>

        <Form.Item label="Cover Image URL" required>
          <Input
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="User ID" required>
          <Input value={userId} onChange={(e) => setUserId(e.target.value)} />
        </Form.Item>

        <Divider titlePlacement="left">Add Book</Divider>

        {pages.map((page, index) => (
          <div
            key={page.pageNumber}
            style={{
              marginBottom: 24,
              padding: 16,
              background: '#fff',
              borderRadius: 8,
              border: '1px solid #ddd',
            }}
          >
            <Title level={4}>Page {page.pageNumber}</Title>
            <TipTapEditor
              content={page.content}
              onChange={(html) => updatePageContent(index, html)}
            />
          </div>
        ))}

        <Form.Item>
          <Space>
            <Button type="dashed" onClick={addNewPage}>
              ➕ Add Page
            </Button>

            <Button type="primary" onClick={handleSaveBook}>
              Save Book
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
}
