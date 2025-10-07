import React from 'react';
import { motion } from 'framer-motion';
import { Mentor } from '../types';
import { MessageCircle, Calendar, Award, Mail } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

interface MentorCardProps {
  mentor: Mentor;
  onMessage: (mentor: Mentor) => void;
  onScheduleMeeting: (mentor: Mentor) => void;
}

const MentorCard: React.FC<MentorCardProps> = ({ mentor, onMessage, onScheduleMeeting }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
      className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {mentor.fullName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{mentor.fullName}</h3>
            <p className="text-gray-600 text-sm mb-2">{mentor.qualifications}</p>
            <div className="flex items-center text-gray-500 text-sm mb-3">
              <Mail className="w-4 h-4 mr-1" />
              {mentor.email}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center text-gray-700 text-sm mb-3">
            <Award className="w-4 h-4 mr-2 text-orange-500" />
            <span className="font-medium">Key Achievements:</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {mentor.keyAchievements.map((achievement, index) => (
              <span
                key={index}
                className="bg-blue-50 text-blue-800 text-xs px-3 py-1 rounded-full border border-blue-200"
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <AnimatedButton
            variant="primary"
            size="sm"
            icon={MessageCircle}
            onClick={() => onMessage(mentor)}
            className="flex-1"
          >
            Message
          </AnimatedButton>
          <AnimatedButton
            variant="outline"
            size="sm"
            icon={Calendar}
            onClick={() => onScheduleMeeting(mentor)}
            className="flex-1"
          >
            Schedule Meeting
          </AnimatedButton>
        </div>
      </div>
    </motion.div>
  );
};

export default MentorCard;