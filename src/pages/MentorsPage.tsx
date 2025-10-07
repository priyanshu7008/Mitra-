import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mentor } from '../types';
import MentorCard from '../components/MentorCard';
import { Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

// Dummy mentor data (same as in StudentDashboard)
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

const MentorsPage: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    setMentors(dummyMentors);
  }, []);

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.qualifications.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.keyAchievements.some(achievement => 
                           achievement.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    
    if (filterBy === 'all') return matchesSearch;
    
    const matchesFilter = mentor.qualifications.toLowerCase().includes(filterBy.toLowerCase()) ||
                         mentor.keyAchievements.some(achievement => 
                           achievement.toLowerCase().includes(filterBy.toLowerCase())
                         );
    
    return matchesSearch && matchesFilter;
  });

  const handleMessage = (mentor: Mentor) => {
    toast.success(`Please register as a student to message ${mentor.fullName}`);
  };

  const handleScheduleMeeting = (mentor: Mentor) => {
    toast.success(`Please register as a student to schedule a meeting with ${mentor.fullName}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Mentors</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with experienced professionals from Sharda University who are ready to guide your academic and career journey.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search mentors by name, qualifications, or achievements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Fields</option>
              <option value="engineering">Engineering</option>
              <option value="business">Business</option>
              <option value="computer science">Computer Science</option>
              <option value="mechanical">Mechanical</option>
              <option value="finance">Finance</option>
            </select>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-gray-600">
            Showing {filteredMentors.length} of {mentors.length} mentors
          </p>
        </motion.div>

        {/* Mentors Grid */}
        {filteredMentors.length > 0 ? (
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
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500 text-lg">No mentors found matching your criteria.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search or filter options.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MentorsPage;