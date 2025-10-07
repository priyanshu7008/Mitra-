import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mentor, Message } from '../types';
import MentorCard from '../components/MentorCard';
import { Search, Upload, MessageSquare, Calendar, FileText } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import toast from 'react-hot-toast';

// Dummy mentor data
const dummyMentors: Mentor[] = [
  {
    _id: '1',
    fullName: 'Rohan Mehta',
    college: 'Sharda University',
    qualifications: 'B.Tech CSE, M.Tech AI/ML',
    keyAchievements: ['Software Engineer at Google', 'GATE AIR 52', 'Published 5 Research Papers'],
    email: 'rohan.mehta@example.com',
    createdAt: new Date()
  },
  {
    _id: '2',
    fullName: 'Anjali Sharma',
    college: 'Sharda University',
    qualifications: 'B.Tech ECE, MBA',
    keyAchievements: ['Product Manager at Microsoft', 'Ex-Intern at Amazon', 'Startup Founder'],
    email: 'anjali.sharma@example.com',
    createdAt: new Date()
  },
  {
    _id: '3',
    fullName: 'Priya Nair',
    college: 'Sharda University',
    qualifications: 'B.Tech Mechanical, M.Tech Design',
    keyAchievements: ['Design Engineer at Tesla', 'CAD Expert', 'Patent Holder'],
    email: 'priya.nair@example.com',
    createdAt: new Date()
  },
  {
    _id: '4',
    fullName: 'Arjun Patel',
    college: 'Sharda University',
    qualifications: 'B.Tech Civil, M.Tech Structural',
    keyAchievements: ['Structural Engineer at L&T', 'GATE AIR 23', 'Infrastructure Projects Lead'],
    email: 'arjun.patel@example.com',
    createdAt: new Date()
  },
  {
    _id: '5',
    fullName: 'Kavya Singh',
    college: 'Sharda University',
    qualifications: 'BBA, MBA Finance',
    keyAchievements: ['Financial Analyst at Goldman Sachs', 'CFA Certified', 'Investment Banking Expert'],
    email: 'kavya.singh@example.com',
    createdAt: new Date()
  }
];

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [showMessaging, setShowMessaging] = useState(false);
  const [showMeeting, setShowMeeting] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    // Load dummy mentors
    setMentors(dummyMentors);
  }, []);

  const filteredMentors = mentors.filter(mentor =>
    mentor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.qualifications.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.keyAchievements.some(achievement => 
      achievement.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleMessage = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowMessaging(true);
    // Load existing messages (dummy data)
    setMessages([
      {
        _id: '1',
        senderId: mentor._id!,
        receiverId: user!._id!,
        senderType: 'mentor',
        content: `Hi ${user!.fullName}! I'm happy to help you with your queries.`,
        timestamp: new Date(Date.now() - 3600000)
      }
    ]);
  };

  const handleScheduleMeeting = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setShowMeeting(true);
  };

  const sendMessage = () => {
    if (!newMessage.trim() && !selectedFile) return;

    const message: Message = {
      _id: Date.now().toString(),
      senderId: user!._id!,
      receiverId: selectedMentor!._id!,
      senderType: 'student',
      content: newMessage,
      timestamp: new Date(),
      ...(selectedFile && {
        fileName: selectedFile.name,
        fileUrl: URL.createObjectURL(selectedFile)
      })
    };

    setMessages([...messages, message]);
    setNewMessage('');
    setSelectedFile(null);
    toast.success('Message sent successfully!');
  };

  const scheduleMeeting = (dateTime: string) => {
    toast.success(`Meeting scheduled with ${selectedMentor?.fullName} for ${dateTime}`);
    setShowMeeting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.fullName}!</h1>
          <p className="text-gray-600 mt-2">Find the perfect mentor to guide your journey</p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search mentors by name, qualifications, or achievements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </motion.div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((mentor, index) => (
            <motion.div
              key={mentor._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <MentorCard
                mentor={mentor}
                onMessage={handleMessage}
                onScheduleMeeting={handleScheduleMeeting}
              />
            </motion.div>
          ))}
        </div>

        {/* Messaging Modal */}
        {showMessaging && selectedMentor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-gray-900">
                    Chat with {selectedMentor.fullName}
                  </h3>
                  <button
                    onClick={() => setShowMessaging(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 h-96 overflow-y-auto">
                {messages.map((message) => (
                  <div
                    key={message._id}
                    className={`mb-4 flex ${message.senderType === 'student' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.senderType === 'student'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p>{message.content}</p>
                      {message.fileName && (
                        <div className="mt-2 p-2 bg-white bg-opacity-20 rounded text-sm">
                          📎 {message.fileName}
                        </div>
                      )}
                      <p className="text-xs mt-1 opacity-75">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <input
                    type="file"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                  />
                  <label
                    htmlFor="file-upload"
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 cursor-pointer flex items-center"
                  >
                    <Upload className="w-5 h-5" />
                  </label>
                  <AnimatedButton onClick={sendMessage} size="sm">
                    Send
                  </AnimatedButton>
                </div>
                {selectedFile && (
                  <p className="text-sm text-gray-600 mt-2">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* Meeting Scheduling Modal */}
        {showMeeting && selectedMentor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-md"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    Schedule Meeting
                  </h3>
                  <button
                    onClick={() => setShowMeeting(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mentor: {selectedMentor.fullName}
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min={new Date().toISOString().slice(0, 16)}
                      onChange={(e) => {
                        if (e.target.value) {
                          scheduleMapping(new Date(e.target.value).toLocaleString());
                        }
                      }}
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Meeting will be conducted via Zoom. You'll receive the meeting link once confirmed.
                    </p>
                  </div>

                  <div className="flex space-x-3">
                    <AnimatedButton
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowMeeting(false)}
                    >
                      Cancel
                    </AnimatedButton>
                    <AnimatedButton
                      variant="primary"
                      className="flex-1"
                      onClick={() => scheduleMapping(new Date().toLocaleString())}
                    >
                      Schedule
                    </AnimatedButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;