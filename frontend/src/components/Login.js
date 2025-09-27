import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { User, Lock, UserPlus, LogIn } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Login = () => {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('teacher');
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      // Handle signup
      if (!name || !email || !id || !password) {
        toast({
          title: "Error",
          description: "Please fill in all fields",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Success",
        description: "Account created successfully! (Demo - Please use existing credentials to login)",
        variant: "default"
      });
      setIsSignup(false);
      setName('');
      setEmail('');
      setId('');
      setPassword('');
      return;
    }

    // Handle login
    if (!id || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    const success = login(id, password, selectedRole);

    if (!success) {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Teacher-Student
          </h1>
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Management System
          </h1>
          <p className="text-gray-600 text-lg">
            {isSignup ? 'Create your account to get started' : 'Select your role and login to access your dashboard'}
          </p>
        </div>

        <Card className="shadow-lg border-gray-200 bg-white">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Login/Signup Toggle */}
              <div className="flex justify-center space-x-1 mb-6">
                <Button
                  type="button"
                  onClick={() => setIsSignup(false)}
                  className={`px-6 py-2 text-sm font-medium ${
                    !isSignup
                      ? 'bg-gray-900 hover:bg-gray-800 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                  variant={!isSignup ? 'default' : 'outline'}
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
                <Button
                  type="button"
                  onClick={() => setIsSignup(true)}
                  className={`px-6 py-2 text-sm font-medium ${
                    isSignup
                      ? 'bg-gray-900 hover:bg-gray-800 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                  variant={isSignup ? 'default' : 'outline'}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up
                </Button>
              </div>

              {/* Role Selection - Only for signup or login */}
              <div className="space-y-3">
                <Label className="text-lg font-medium text-gray-700">Select Role</Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    onClick={() => setSelectedRole('teacher')}
                    className={`h-14 text-lg font-medium ${
                      selectedRole === 'teacher'
                        ? 'bg-gray-900 hover:bg-gray-800 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
                    }`}
                    variant={selectedRole === 'teacher' ? 'default' : 'outline'}
                  >
                    Teacher
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setSelectedRole('student')}
                    className={`h-14 text-lg font-medium ${
                      selectedRole === 'student'
                        ? 'bg-gray-900 hover:bg-gray-800 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
                    }`}
                    variant={selectedRole === 'student' ? 'default' : 'outline'}
                  >
                    Student
                  </Button>
                </div>
              </div>

              {/* Name Field - Only for signup */}
              {isSignup && (
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-lg font-medium text-gray-700">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-12 h-12 text-lg border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              )}

              {/* Email Field - Only for signup */}
              {isSignup && (
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-lg font-medium text-gray-700">Email Address</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-12 text-lg border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
              )}

              {/* ID Field */}
              <div className="space-y-2">
                <Label htmlFor="id" className="text-lg font-medium text-gray-700">
                  {isSignup 
                    ? `${selectedRole === 'teacher' ? 'Teacher' : 'Student'} ID (Create your ID)`
                    : `${selectedRole === 'teacher' ? 'Teacher' : 'Student'} ID`
                  }
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="id"
                    type="text"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    className="pl-12 h-12 text-lg border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                    placeholder={
                      isSignup 
                        ? `Create ${selectedRole === 'teacher' ? 'Teacher' : 'Student'} ID`
                        : `Enter ${selectedRole === 'teacher' ? 'Teacher' : 'Student'} ID`
                    }
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-lg font-medium text-gray-700">
                  {isSignup ? 'Create Password' : 'Password'}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 h-12 text-lg border-gray-300 focus:border-gray-500 focus:ring-gray-500"
                    placeholder={isSignup ? "Create a secure password" : "Enter Password"}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white text-lg font-medium rounded-lg transition-all duration-200"
              >
                {isSignup ? (
                  <>
                    <UserPlus className="w-5 h-5 mr-2" />
                    Create Account
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5 mr-2" />
                    Login
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Sample Credentials - Only show on login */}
        {!isSignup && (
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-lg font-medium mb-3">Sample Credentials:</p>
            <div className="bg-gray-100 rounded-lg p-4 space-y-2">
              <p className="text-gray-800 font-medium text-lg">Use Teacher ID:- T001 / password</p>
              <p className="text-gray-800 font-medium text-lg">Use Student ID:- S001 / password</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;