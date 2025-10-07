export interface Student {
  _id?: string;
  fullName: string;
  course: string;
  collegeId: string;
  mobileNumber: string;
  schoolName: string;
  createdAt?: Date;
}

export interface Mentor {
  _id?: string;
  fullName: string;
  college: string;
  qualifications: string;
  keyAchievements: string[];
  email: string;
  photo?: string;
  createdAt?: Date;
}

export interface Message {
  _id?: string;
  senderId: string;
  receiverId: string;
  senderType: 'student' | 'mentor';
  content: string;
  timestamp: Date;
  fileUrl?: string;
  fileName?: string;
}

export interface Meeting {
  _id?: string;
  studentId: string;
  mentorId: string;
  scheduledTime: Date;
  status: 'scheduled' | 'completed' | 'cancelled';
  meetingId?: string;
  zoomLink?: string;
}

export interface FileUpload {
  _id?: string;
  uploadedBy: string;
  uploadedFor: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  uploadDate: Date;
}