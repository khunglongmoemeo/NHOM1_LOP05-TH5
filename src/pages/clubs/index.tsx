import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input } from 'antd';

interface Club {
  id: number | string;
  name: string;
  description: string;
}

const ClubsPage: React.FC = () => {
  const [data, setData] = useState<Club[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  // Fake fetch data
  const fetchData = async () => {
    setData([
      { id: 1, name: 'IT Club', description: 'Coding' },
      { id: 2, name: 'Music Club', description: 'Singing' },
    ]);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add new club
  const handleAdd = async () => {
    const values = await form.validateFields();
    setData((prev) => [
      ...prev,
      { id: Date.now(), ...values }, // id tạm thời bằng timestamp
    ]);
    setOpen(false);
    form.resetFields();
  };

  // Delete club
  const handleDelete = async (id: number | string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Description', dataIndex: 'description', key: 'description' },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: Club) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Button type="primary" onClick={() => setOpen(true)}>
        Add Club
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        style={{ marginTop: 16 }}
      />

      <Modal
        title="Add Club"
        visible={open}        // <-- sửa thành visible cho Antd 4.x
        onOk={handleAdd}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Club Name"
            rules={[{ required: true, message: 'Please input club name!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please input description!' }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ClubsPage;