import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, UserPlus } from 'lucide-react';
import { mockStudents } from '../data';
import { useToast } from '../hooks/use-toast';

const AddStudentDialog = ({ batch, onAddStudent }) => {
  const [open, setOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const { toast } = useToast();

  // Get students not already in this batch
  const availableStudents = mockStudents.filter(student => 
    !student.enrolledBatches.includes(batch.id)
  );

  const handleAddExisting = () => {
    if (!selectedStudent) {
      toast({
        title: "Error",
        description: "Please select a student",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success",
      description: "Student added to batch successfully (Demo)",
      variant: "default"
    });
    
    setSelectedStudent('');
    setOpen(false);
    if (onAddStudent) onAddStudent();
  };

  const handleCreateNew = () => {
    if (!newStudent.name || !newStudent.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success",
      description: "New student created and added to batch (Demo)",
      variant: "default"
    });
    
    setNewStudent({ name: '', email: '', phone: '' });
    setOpen(false);
    if (onAddStudent) onAddStudent();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center space-x-2">
          <UserPlus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Student</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Student to {batch.name}</DialogTitle>
          <DialogDescription>
            Add an existing student or create a new one for this batch.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Toggle between existing and new student */}
          <div className="flex space-x-2">
            <Button
              variant={!isCreatingNew ? "default" : "outline"}
              onClick={() => setIsCreatingNew(false)}
              className="flex-1"
            >
              Add Existing
            </Button>
            <Button
              variant={isCreatingNew ? "default" : "outline"}
              onClick={() => setIsCreatingNew(true)}
              className="flex-1"
            >
              Create New
            </Button>
          </div>

          {!isCreatingNew ? (
            // Add existing student form
            <div className="space-y-4">
              <div>
                <Label htmlFor="student-select">Select Student</Label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableStudents.map(student => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} ({student.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddExisting} className="w-full">
                Add Student
              </Button>
            </div>
          ) : (
            // Create new student form
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Student Name *</Label>
                <Input
                  id="name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  placeholder="Enter student name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={newStudent.phone}
                  onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                  placeholder="Enter phone number (optional)"
                />
              </div>
              <Button onClick={handleCreateNew} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Create & Add Student
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddStudentDialog;