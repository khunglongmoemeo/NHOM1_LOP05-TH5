import { useState } from 'react';
import type { Key } from 'react';
import { Table, Button, Modal, Input } from 'antd';
import type { Application } from '@/models/application';

const initialData: Application[] = [
  { id: '1', fullName: 'A', email: 'a@gmail.com', status: 'Pending' }
];

export default function ApplicationPage() {
  const [data, setData] = useState<Application[]>(initialData);
  const [selected, setSelected] = useState<Key[]>([]);

  const approve = () => {
    setData(prev =>
      prev.map(d => (selected.includes(d.id) ? { ...d, status: 'Approved' } : d))
    );
  };

  const reject = () => {
    let note = '';
    Modal.confirm({
      title: 'Reason',
      content: <Input onChange={e => (note = e.target.value)} />,
      onOk: () => {
        setData(prev =>
          prev.map(d =>
            selected.includes(d.id) ? { ...d, status: 'Rejected', note } : d
          )
        );
      },
    });
  };

  return (
    <div>
      <Button onClick={approve}>Approve</Button>
      <Button danger onClick={reject}>Reject</Button>

      <Table
        rowKey="id"
        rowSelection={{ onChange: keys => setSelected(keys) }}
        dataSource={data}
        columns={[
          { title: 'Name', dataIndex: 'fullName' },
          { title: 'Email', dataIndex: 'email' },
          { title: 'Status', dataIndex: 'status' },
        ]}
      />
    </div>
  );
}
