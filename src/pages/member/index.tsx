import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select } from 'antd';

interface Club {
  id: number | string;
  name: string;
}

interface Member {
  id: number | string;
  name: string;
  email: string;
  phone: string;
  status: 'Approved' | 'Pending';
  clubId: number | string;
}

// Fake club data
const clubs: Club[] = [
  { id: 1, name: 'IT Club' },
  { id: 2, name: 'Music Club' },
  { id: 3, name: 'Art Club' },
];

// Fake member data
const initialMembers: Member[] = [
  { id: 1, name: 'Alice', email: 'alice@gmail.com', phone: '0123456789', status: 'Approved', clubId: 1 },
  { id: 2, name: 'Bob', email: 'bob@gmail.com', phone: '0987654321', status: 'Pending', clubId: 2 },
  { id: 3, name: 'Charlie', email: 'charlie@gmail.com', phone: '0112233445', status: 'Approved', clubId: 2 },
];

const MemberPage: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [selected, setSelected] = useState<React.Key[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Filter only Approved members
  const approvedMembers = members.filter(m => m.status === 'Approved');

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Phone', dataIndex: 'phone', key: 'phone' },
    {
      title: 'Club',
      key: 'club',
      render: (_: any, record: Member) => clubs.find(c => c.id === record.clubId)?.name || 'Unknown',
    },
  ];

  // Open modal to change club
  const handleChangeClub = () => {
    if (selected.length === 0) return;
    setModalOpen(true);
  };

  const handleModalOk = async () => {
    const values = await form.validateFields();
    const newClubId = values.clubId;
    setMembers(prev =>
      prev.map(m => (selected.includes(m.id) ? { ...m, clubId: newClubId } : m))
    );
    setSelected([]);
    setModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ padding: 20 }}>
      <Button
        type="primary"
        onClick={handleChangeClub}
        disabled={selected.length === 0}
        style={{ marginBottom: 16 }}
      >
        Change Club ({selected.length})
      </Button>

      <Table
        rowKey="id"
        rowSelection={{
          selectedRowKeys: selected,
          onChange: keys => setSelected(keys),
        }}
        dataSource={approvedMembers}
        columns={columns}
      />

      <Modal
        title={`Change Club for ${selected.length} member(s)`}
        visible={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="clubId"
            label="Select Club"
            rules={[{ required: true, message: 'Please select a club!' }]}
          >
            <Select placeholder="Select a club">
              {clubs.map(c => (
                <Select.Option key={c.id} value={c.id}>
                  {c.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MemberPage;