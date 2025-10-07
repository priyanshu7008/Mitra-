import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, MessageSquare, Calendar, FileText, ArrowRight, Star, Award, BookOpen } from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Users,
      title: 'Connect with Mentors',
      description: 'Find experienced seniors from your field to guide your academic and career journey'
    },
    {
      icon: MessageSquare,
      title: 'Real-time Messaging',
      description: 'Communicate instantly with mentors through our secure messaging platform'
    },
    {
      icon: Calendar,
      title: 'Schedule Meetings',
      description: 'Book one-on-one sessions with mentors at your convenience'
    },
    {
      icon: FileText,
      title: 'Share Resources',
      description: 'Exchange documents, presentations, and study materials easily'
    }
  ];

  const stats = [
    { number: '500+', label: 'Active Mentors' },
    { number: '2000+', label: 'Students Helped' },
    { number: '10000+', label: 'Messages Exchanged' },
    { number: '95%', label: 'Success Rate' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/5 to-orange-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Welcome to</span>
                  <span className="block text-blue-800">Mitra</span>
                  <span className="block text-2xl sm:text-3xl text-gray-600 mt-2">
                    Student Mentorship Platform
                  </span>
                </h1>
                <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                  Connect with experienced seniors at Sharda University for academic guidance, 
                  career advice, and personal growth. Your journey to success starts here.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <AnimatedButton
                  variant="primary"
                  size="lg"
                  icon={GraduationCap}
                  onClick={() => navigate('/student/register')}
                  className="w-full sm:w-auto"
                >
                  Register as Student
                </AnimatedButton>
                <AnimatedButton
                  variant="secondary"
                  size="lg"
                  icon={Award}
                  onClick={() => navigate('/mentors')}
                  className="w-full sm:w-auto"
                >
                  View Mentors
                </AnimatedButton>
                <AnimatedButton
                  variant="outline"
                  size="lg"
                  icon={Users}
                  onClick={() => navigate('/mentor/register')}
                  className="w-full sm:w-auto"
                >
                  Register as Mentor
                </AnimatedButton>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center"
            >
              <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
                <div className="relative block w-full bg-white rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  <img
                    className="w-full h-96 object-cover"
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Students collaborating"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-800/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-lg font-semibold">
                      "Mitra helped me connect with the right mentor for my career goals!"
                    </p>
                    <p className="text-blue-100 text-sm mt-1">- Sarah, Computer Science</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-blue-800">{stat.number}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose Mitra?
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform provides everything you need to connect, learn, and grow with the guidance of experienced mentors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white rounded-xl shadow-lg p-8 h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white mb-6">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-xl text-blue-100">
              Join thousands of students who have found their perfect mentors on Mitra.
            </p>
            <div className="mt-8">
              <AnimatedButton
                variant="secondary"
                size="lg"
                icon={ArrowRight}
                onClick={() => navigate('/student/register')}
              >
                Get Started Today
              </AnimatedButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;