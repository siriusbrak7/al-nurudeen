
import React from 'react';
import { BookOpen, Users, Building2, Heart, GraduationCap, MapPin } from 'lucide-react';
import { SponsorshipTier, AcademicProgram } from './types';

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'student-care',
    title: 'Sponsor a Student',
    amount: 'GH₵ 200/term',
    description: 'Provide a student with full uniforms, learning materials, and mid-day meals.',
    impact: 'Helps one child from a vulnerable background stay in school.',
    icon: 'Users'
  },
  {
    id: 'infra-support',
    title: 'Infrastructure Fund',
    amount: 'Any Amount',
    description: 'Contribute to our building maintenance and expansion of our computer lab.',
    impact: 'Improves the learning environment for all 400+ students.',
    icon: 'Building2'
  },
  {
    id: 'resource-box',
    title: 'Learning Resource Box',
    amount: 'GH₵ 500',
    description: 'Provide textbooks, stationery, and laboratory kits for an entire classroom.',
    impact: 'Equips teachers with the tools to deliver quality GES curriculum.',
    icon: 'BookOpen'
  }
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    title: 'Lower Primary',
    description: 'Laying a solid foundation in Literacy, Numeracy, and Islamic Values.',
    levels: ['KG 1', 'KG 2', 'Class 1-3']
  },
  {
    title: 'Upper Primary',
    description: 'Transitioning to critical thinking and core subject mastery.',
    levels: ['Class 4', 'Class 5', 'Class 6']
  },
  {
    title: 'Junior High School (JHS)',
    description: 'Preparing students for excellence in the BECE and beyond.',
    levels: ['JHS 1', 'JHS 2', 'JHS 3']
  }
];

export const SCHOOL_INFO = {
  name: 'Al-Nurudeen Islamic Basic School',
  location: 'Kasoa Akweley, Central Region, Ghana',
  type: 'GES Public School',
  mission: 'To provide quality basic education centered on Islamic ethics and academic excellence to the children of Kasoa Akweley.',
  vision: 'To be a leading basic school in the Awutu Senya East Municipality, producing graduates who are morally upright and academically competent.',
  motto: 'Knowledge is Light',
};
