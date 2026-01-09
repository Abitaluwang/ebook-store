import React, { useState } from "react";
import { Form, Input, Button, Upload, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axios from 'axios';

export default function UploadBooks() {
  const [fileList, setFileList] = useState([]);

  const handleUpload = async (values) => {
    if (!fileList.length) {
      message.error('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('book', fileList[0]); // only first file
    formData.append('title', values.title);
    formData.append('description', values.description);

    try {
      const res = await axios.post(
        'http://localhost:5000/api/upload/upload-book',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      message.success(res.data.message);
      setFileList([]);
    } catch (err) {
      message.error('Upload failed');
    }
  };

  const uploadProps = {
    beforeUpload: (file) => {
      setFileList([file]); // replace existing file
      return false; // prevent auto upload
    },
    fileList,
    onRemove: () => setFileList([]),
  };

  return (
    <div style={{ maxWidth: 500, margin: '50px auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 20 }}>
        Upload Your Book
      </h2>

      <Form layout="vertical" onFinish={handleUpload}>
        <Form.Item
          label="Book Title"
          name="title"
          rules={[{ required: true, message: 'Please enter book title' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please enter description' }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item label="Upload File">
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>Select File</Button>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Upload Book
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
