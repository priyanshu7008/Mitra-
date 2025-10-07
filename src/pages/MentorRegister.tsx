import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mentor } from '../types';
import { Award, User, Mail, GraduationCap, Star } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import toast from 'react-hot-toast';

const schema = yup.object({
  fullName: yup.string().required('Full name is required').min(2, 'Name must be at least 2 characters'),
  college: yup.string().required('College is required'),
  qualifications: yup.string().required('Qualifications are required'),
  email: yup.string().required('Email is required').email('Invalid email format')
});

const MentorRegister: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [achievements, setAchievements] = useState<string[]>(['']);
  const { login } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<Omit<Mentor, 'keyAchievements'>>({
    resolver: yupResolver(schema)
  });

  const addAchievement = () => {
    setAchievements([...achievements, '']);
  };

  const removeAchievement = (index: number) => {
    setAchievements(achievements.filter((_, i) => i !== index));
  };

  const updateAchievement = (index: number, value: string) => {
    const updated = [...achievements];
    updated[index] = value;
    setAchievements(updated);
  };

  const onSubmit = async (data: Omit<Mentor, 'keyAchievements'>) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mentor: Mentor = {
        ...data,
        keyAchievements: achievements.filter(a => a.trim() !== ''),
        _id: Date.now().toString(),
        createdAt: new Date()
      };

      login(mentor, 'mentor');
      toast.success('Registration successful! Welcome as a mentor!');
      navigate('/mentor/dashboard');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Award className="h-12 w-12 text-blue-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Mentor Registration</h2>
            <p className="text-gray-600 mt-2">Share your knowledge and guide students</p>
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
                <GraduationCap className="w-4 h-4 inline mr-2" />
                College/University
              </label>
              <input
                {...register('college')}
                type="text"
                defaultValue="Sharda University"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your college/university"
              />
              {errors.college && (
                <p className="text-red-500 text-sm mt-1">{errors.college.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Star className="w-4 h-4 inline mr-2" />
                Qualifications
              </label>
              <textarea
                {...register('qualifications')}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="e.g., B.Tech CSE, M.Tech AI/ML, PhD Computer Science"
              />
              {errors.qualifications && (
                <p className="text-red-500 text-sm mt-1">{errors.qualifications.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your email address"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Award className="w-4 h-4 inline mr-2" />
                Key Achievements
              </label>
              {achievements.map((achievement, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={achievement}
                    onChange={(e) => updateAchievement(index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={`Achievement ${index + 1}`}
                  />
                  {achievements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAchievement(index)}
                      className="px-3 py-2 text-red-600 hover:text-red-800 transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addAchievement}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
              >
                + Add Achievement
              </button>
            </div>

            <AnimatedButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Registering...' : 'Register as Mentor'}
            </AnimatedButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Want to find mentors instead?{' '}
              <button
                onClick={() => navigate('/student/register')}
                className="text-blue-800 hover:text-blue-600 font-medium"
              >
                Register as Student
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MentorRegister;