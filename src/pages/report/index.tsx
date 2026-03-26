import React from 'react';
import { Card, Button, Table, message } from 'antd';
import * as XLSX from 'xlsx';

// Fake club data
const clubs = [
  { id: 1, name: 'IT Club' },
  { id: 2, name: 'Music Club' },
  { id: 3, name: 'Art Club' },
];

// Fake application data
const applications = [
  { id: 1, memberName: 'Alice', clubId: 1, status: 'Pending' },
  { id: 2, memberName: 'Bob', clubId: 1, status: 'Approved' },
  { id: 3, memberName: 'Charlie', clubId: 2, status: 'Rejected' },
  { id: 4, memberName: 'David', clubId: 2, status: 'Approved' },
  { id: 5, memberName: 'Eve', clubId: 3, status: 'Pending' },
];

// Prepare chart data (for CSS bar chart)
const chartData = clubs.map(club => {
  const clubApps = applications.filter(a => a.clubId === club.id);
  return {
    name: club.name,
    Pending: clubApps.filter(a => a.status === 'Pending').length,
    Approved: clubApps.filter(a => a.status === 'Approved').length,
    Rejected: clubApps.filter(a => a.status === 'Rejected').length,
  };
});

const ReportPage: React.FC = () => {
  const totalClubs = clubs.length;
  const totalPending = applications.filter(a => a.status === 'Pending').length;
  const totalApproved = applications.filter(a => a.status === 'Approved').length;
  const totalRejected = applications.filter(a => a.status === 'Rejected').length;

  const exportXLSX = () => {
    const approvedMembers = applications
      .filter(a => a.status === 'Approved')
      .map(a => ({
        'Member Name': a.memberName,
        'Club': clubs.find(c => c.id === a.clubId)?.name,
        'Status': a.status,
      }));

    const ws = XLSX.utils.json_to_sheet(approvedMembers);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Approved Members');
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
    const uri = "data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64," + wbout;
    
    const link = document.createElement("a");
    link.href = uri;
    link.download = "ApprovedMembers.xlsx";
    link.click();

    message.success('Exported XLSX successfully!');
  };

  return (
    <div style={{ padding: 20 }}>
      <Card title="Summary" style={{ marginBottom: 20 }}>
        <p>Total Clubs: {totalClubs}</p>
        <p>Applications Pending: {totalPending}</p>
        <p>Applications Approved: {totalApproved}</p>
        <p>Applications Rejected: {totalRejected}</p>
      </Card>

      <Card title="Applications by Club" style={{ marginBottom: 20 }}>
        {chartData.map(club => (
          <div key={club.name} style={{ marginBottom: 8 }}>
            <strong>{club.name}</strong>
            <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
              <div style={{ background: '#ffbb33', width: 30 * club.Pending, height: 20 }} title={`Pending: ${club.Pending}`} />
              <div style={{ background: '#33cc33', width: 30 * club.Approved, height: 20 }} title={`Approved: ${club.Approved}`} />
              <div style={{ background: '#ff4444', width: 30 * club.Rejected, height: 20 }} title={`Rejected: ${club.Rejected}`} />
            </div>
          </div>
        ))}
      </Card>

      <Card title="Export Approved Members">
        <Button type="primary" onClick={exportXLSX}>
          Export XLSX
        </Button>
      </Card>

      <Card title="Approved Members Table" style={{ marginTop: 20 }}>
        <Table
          dataSource={applications.filter(a => a.status === 'Approved')}
          columns={[
            { title: 'Member Name', dataIndex: 'memberName', key: 'memberName' },
            { title: 'Club', key: 'club', render: (_, record) => clubs.find(c => c.id === record.clubId)?.name },
            { title: 'Status', dataIndex: 'status', key: 'status' },
          ]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default ReportPage;