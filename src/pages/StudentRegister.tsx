import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Student } from '../types';
import { GraduationCap, User, Phone, School, Hash, Building } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import toast from 'react-hot-toast';

const schema = yup.object({
  fullName: yup.string().required('Full name is required').min(2, 'Name must be at least 2 characters'),
  course: yup.string().required('Course is required'),
  collegeId: yup.string().required('College ID is required').matches(/^[A-Z0-9]+$/, 'Invalid college ID format'),
  mobileNumber: yup.string().required('Mobile number is required').matches(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  schoolName: yup.string().required('School name is required')
});

const StudentRegister: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<Student>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: Student) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const student: Student = {
        ...data,
        _id: Date.now().toString(),
        createdAt: new Date()
      };

      login(student, 'student');
      toast.success('Registration successful! Welcome to Mitra!');
      navigate('/student/dashboard');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 py-12">
      <div className="max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <GraduationCap className="h-12 w-12 text-blue-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Student Registration</h2>
            <p className="text-gray-600 mt-2">Join Mitra and connect with mentors</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Full Name
              </label>
              <input
                {...register('fullName')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Building className="w-4 h-4 inline mr-2" />
                Course
              </label>
              <select
                {...register('course')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Select your course</option>
                <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                <option value="Electronics & Communication">Electronics & Communication</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Business Administration">Business Administration</option>
                <option value="Biotechnology">Biotechnology</option>
                <option value="Architecture">Architecture</option>
              </select>
              {errors.course && (
                <p className="text-red-500 text-sm mt-1">{errors.course.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Hash className="w-4 h-4 inline mr-2" />
                College ID
              </label>
              <input
                {...register('collegeId')}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="e.g., SU2024001"
              />
              {errors.collegeId && (
                <p className="text-red-500 text-sm mt-1">{errors.collegeId.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="w-4 h-4 inline mr-2" />
                Mobile Number
              </label>
              <input
                {...register('mobileNumber')}
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your mobile number"
              />
              {errors.mobileNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.mobileNumber.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <School className="w-4 h-4 inline mr-2" />
                School Name
              </label>
              <select
                {...register('schoolName')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                <option value="">Select your school</option>
                <option value="School of Engineering & Technology">School of Engineering & Technology</option>
                <option value="School of Business Studies">School of Business Studies</option>
                <option value="School of Architecture & Planning">School of Architecture & Planning</option>
                <option value="School of Basic Sciences & Research">School of Basic Sciences & Research</option>
                <option value="School of Law">School of Law</option>
                <option value="School of Medical Sciences & Research">School of Medical Sciences & Research</option>
              </select>
              {errors.schoolName && (
                <p className="text-red-500 text-sm mt-1">{errors.schoolName.message}</p>
              )}
            </div>

            <AnimatedButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Registering...' : 'Register as Student'}
            </AnimatedButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/mentors')}
                className="text-blue-800 hover:text-blue-600 font-medium"
              >
                View Mentors
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentRegister;