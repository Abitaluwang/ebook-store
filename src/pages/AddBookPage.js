import React, { useState } from 'react';
import { Form, Input, InputNumber, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// Component for a single page editor
function PageEditor({ page, updateContent }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: page.content || '',
    onUpdate({ editor }) {
      updateContent(page.id, editor.getHTML());
    },
  });

  return <EditorContent editor={editor} />;
}

export default function AddBookPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [pages, setPages] = useState([{ id: 1, content: '' }]);

  const addPage = () => {
    setPages([...pages, { id: pages.length + 1, content: '' }]);
  };

  const removePage = (id) => {
    setPages(pages.filter((p) => p.id !== id));
  };

  const updatePageContent = (id, content) => {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, content } : p)));
  };

  const onFinish = async (values) => {
    try {
      await api.post('/books', {
        title: values.title,
        isbn: values.isbn,
        author: user?.firstName + ' ' + user?.lastName,
        userId: user?._id,
        price: values.price,
        description: values.description,
        pages,
        status: 'DRAFT',
      });
      message.success('Book saved as draft');
      navigate('/author-dashboard');
    } catch (err) {
      console.error(err);
      message.error('Failed to save book');
    }
  };

  return (
    <Card title="Add New Book" style={{ maxWidth: 800, margin: '40px auto' }}>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Title"
          name="title"
          rules={[{ required: true, message: 'Please enter book title' }]}
        >
          <Input placeholder="Book title" />
        </Form.Item>

        <Form.Item
          label="ISBN"
          name="isbn"
          rules={[{ required: true, message: 'Please enter ISBN' }]}
        >
          <Input placeholder="ISBN number" />
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: 'Please enter price' }]}
        >
          <InputNumber min={0} style={{ width: '100%' }} placeholder="Price" />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please enter description' }]}
        >
          <Input.TextArea rows={4} placeholder="Brief description" />
        </Form.Item>

        <div>
          <h3>Pages</h3>
          {pages.map((p, index) => (
            <div
              key={p.id}
              style={{
                marginBottom: 20,
                border: '1px solid #eee',
                padding: 10,
              }}
            >
              <h4>Page {index + 1}</h4>
              <PageEditor page={p} updateContent={updatePageContent} />
              <Button type="link" danger onClick={() => removePage(p.id)}>
                Remove Page
              </Button>
            </div>
          ))}
          <Button type="dashed" onClick={addPage} style={{ marginBottom: 20 }}>
            + Add Page
          </Button>
        </div>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Save Draft
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
