import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Message, Meeting } from '../types';
import { MessageSquare, Calendar, Users, Download, Clock } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';

const MentorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState<Message[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    // Load dummy data
    setMessages([
      {
        _id: '1',
        senderId: 'student1',
        receiverId: user!._id!,
        senderType: 'student',
        content: 'Hi! I need guidance on my final year project.',
        timestamp: new Date(Date.now() - 1800000)
      },
      {
        _id: '2',
        senderId: 'student2',
        receiverId: user!._id!,
        senderType: 'student',
        content: 'Could you help me with career advice?',
        timestamp: new Date(Date.now() - 3600000)
      }
    ]);

    setMeetings([
      {
        _id: '1',
        studentId: 'student1',
        mentorId: user!._id!,
        scheduledTime: new Date(Date.now() + 86400000),
        status: 'scheduled',
        meetingId: 'ZOOM12345'
      }
    ]);
  }, [user]);

  const stats = [
    { icon: Users, label: 'Students Mentored', value: '23', color: 'blue' },
    { icon: MessageSquare, label: 'Messages', value: messages.length.toString(), color: 'green' },
    { icon: Calendar, label: 'Meetings', value: meetings.length.toString(), color: 'orange' },
    { icon: Download, label: 'Files Shared', value: '12', color: 'purple' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Mentor Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.fullName}!</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center">
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('messages')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'messages'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Messages
              </button>
              <button
                onClick={() => setActiveTab('meetings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'meetings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Scheduled Meetings
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'profile'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Profile
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'messages' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Messages</h3>
                {messages.length > 0 ? (
                  messages.map((message) => (
                    <div key={message._id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-gray-900">{message.content}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            From Student • {message.timestamp.toLocaleString()}
                          </p>
                        </div>
                        <AnimatedButton size="sm" variant="outline">
                          Reply
                        </AnimatedButton>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No messages yet</p>
                )}
              </div>
            )}

            {activeTab === 'meetings' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Meetings</h3>
                {meetings.length > 0 ? (
                  meetings.map((meeting) => (
                    <div key={meeting._id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-gray-900 font-medium">Meeting with Student</p>
                          <div className="flex items-center text-sm text-gray-500 mt-1">
                            <Clock className="w-4 h-4 mr-1" />
                            {meeting.scheduledTime.toLocaleString()}
                          </div>
                          <p className="text-sm text-gray-500">Meeting ID: {meeting.meetingId}</p>
                        </div>
                        <div className="flex space-x-2">
                          <AnimatedButton size="sm" variant="primary">
                            Join Meeting
                          </AnimatedButton>
                          <AnimatedButton size="sm" variant="outline">
                            Reschedule
                          </AnimatedButton>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No meetings scheduled</p>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Mentor Profile</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <p className="mt-1 text-gray-900">{user?.fullName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">College</label>
                      <p className="mt-1 text-gray-900">{(user as any)?.college}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Qualifications</label>
                      <p className="mt-1 text-gray-900">{(user as any)?.qualifications}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-gray-900">{(user as any)?.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Key Achievements</label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(user as any)?.keyAchievements?.map((achievement: string, index: number) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <AnimatedButton variant="primary">
                      Edit Profile
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;