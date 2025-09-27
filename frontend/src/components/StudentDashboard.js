import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import ResponsiveLayout from './ResponsiveLayout';
import StudentBatchView from './StudentBatchView';
import {
  BookOpen,
  Users,
  Calendar,
  FileText,
  CreditCard,
  Bell,
  Eye,
  Download,
  AlertCircle
} from 'lucide-react';
import {
  mockBatches,
  mockMaterials,
  mockAttendance,
  mockNotifications,
  mockPayments,
  mockAssignments,
  mockSubmissions
} from '../data';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedBatch, setSelectedBatch] = useState(null);

  // Get student's enrolled batches
  const studentBatches = mockBatches.filter(batch => 
    user.enrolledBatches && user.enrolledBatches.includes(batch.id)
  );

  // Get student's materials
  const studentMaterials = mockMaterials.filter(material =>
    user.enrolledBatches && user.enrolledBatches.includes(material.batchId)
  );

  // Get student's attendance
  const studentAttendance = mockAttendance.filter(attendance =>
    attendance.studentId === user.id
  );

  // Get student's notifications
  const studentNotifications = mockNotifications.filter(notification =>
    notification.userId === user.id
  );

  // Get student's payments
  const studentPayments = mockPayments.filter(payment =>
    payment.studentId === user.id
  );

  // Get student's assignments
  const studentAssignments = mockAssignments.filter(assignment =>
    user.enrolledBatches && user.enrolledBatches.includes(assignment.batchId)
  );

  // Get student's submissions
  const studentSubmissions = mockSubmissions.filter(submission =>
    submission.studentId === user.id
  );

  const tabs = [
    { value: 'dashboard', label: 'Dashboard', icon: <BookOpen className="w-4 h-4" /> },
    { value: 'batches', label: 'My Batches', icon: <Users className="w-4 h-4" /> },
    { value: 'materials', label: 'Materials', icon: <FileText className="w-4 h-4" /> },
    { value: 'assignments', label: 'Assignments', icon: <FileText className="w-4 h-4" /> },
    { value: 'attendance', label: 'Attendance', icon: <Calendar className="w-4 h-4" /> },
    { value: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> }
  ];

  const getBatchName = (batchId) => {
    const batch = mockBatches.find(b => b.id === batchId);
    return batch ? batch.name : 'Unknown';
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSubmissionStatus = (assignmentId) => {
    const submission = studentSubmissions.find(s => s.assignmentId === assignmentId);
    return submission ? submission.status : 'not_submitted';
  };

  const getSubmissionStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'graded': return 'bg-green-100 text-green-800';
      case 'not_submitted': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (selectedBatch) {
    return (
      <StudentBatchView
        batch={selectedBatch}
        onBack={() => setSelectedBatch(null)}
        currentUser={user}
      />
    );
  }

  return (
    <ResponsiveLayout
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={logout}
      userName={user.name}
      userRole="student"
    >
      {/* Dashboard Overview */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Enrolled Batches</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studentBatches.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Study Materials</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studentMaterials.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Assignments</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studentAssignments.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Notifications</CardTitle>
                <Bell className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studentNotifications.length}</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>My Batches</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentBatches.slice(0, 3).map(batch => (
                    <div key={batch.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{batch.name}</p>
                        <p className="text-sm text-slate-600">{batch.schedule}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{batch.subject}</Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedBatch(batch)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Assignments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentAssignments.slice(0, 3).map(assignment => (
                    <div key={assignment.id} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium">{assignment.title}</p>
                          <p className="text-sm text-slate-600">Due: {assignment.dueDate}</p>
                        </div>
                        <Badge className={getSubmissionStatusColor(getSubmissionStatus(assignment.id))}>
                          {getSubmissionStatus(assignment.id).replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Batches Tab */}
      {activeTab === 'batches' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">My Batches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentBatches.map(batch => (
              <Card key={batch.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {batch.name}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedBatch(batch)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </CardTitle>
                  <CardDescription>{batch.subject}</CardDescription>
                </CardHeader>
                <CardContent onClick={() => setSelectedBatch(batch)}>
                  <div className="space-y-2">
                    <p className="text-sm"><strong>Schedule:</strong> {batch.schedule}</p>
                    <p className="text-sm"><strong>Duration:</strong> {batch.startDate} to {batch.endDate}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Materials Tab */}
      {activeTab === 'materials' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Study Materials</h2>
          <div className="grid gap-4">
            {studentMaterials.map(material => (
              <Card key={material.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium">{material.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{material.type}</Badge>
                        <span className="text-sm text-slate-600">{getBatchName(material.batchId)}</span>
                        <span className="text-sm text-slate-600">{material.uploadDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline ml-2">View</span>
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline ml-2">Download</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Assignments Tab */}
      {activeTab === 'assignments' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Assignments</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Max Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentAssignments.map(assignment => (
                      <TableRow key={assignment.id}>
                        <TableCell className="font-medium">{assignment.title}</TableCell>
                        <TableCell>{getBatchName(assignment.batchId)}</TableCell>
                        <TableCell>{assignment.dueDate}</TableCell>
                        <TableCell>{assignment.maxScore}</TableCell>
                        <TableCell>
                          <Badge className={getSubmissionStatusColor(getSubmissionStatus(assignment.id))}>
                            {getSubmissionStatus(assignment.id).replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {getSubmissionStatus(assignment.id) === 'not_submitted' && (
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                Submit
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">My Attendance</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentAttendance.map(attendance => (
                      <TableRow key={attendance.id}>
                        <TableCell>{attendance.date}</TableCell>
                        <TableCell>{getBatchName(attendance.batchId)}</TableCell>
                        <TableCell>
                          <Badge className={attendance.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {attendance.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Payments Tab */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Payment History</h2>
          
          {/* Payment Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ${studentPayments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  ${studentPayments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Overdue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  ${studentPayments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0)}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Batch</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Paid Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentPayments.map(payment => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{getBatchName(payment.batchId)}</TableCell>
                        <TableCell>${payment.amount}</TableCell>
                        <TableCell>{payment.dueDate}</TableCell>
                        <TableCell>
                          <Badge className={getPaymentStatusColor(payment.status)}>
                            {payment.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{payment.paidDate || 'N/A'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </ResponsiveLayout>
  );
};

export default StudentDashboard;