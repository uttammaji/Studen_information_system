import React, { useState, useEffect } from 'react';
import { Department, Course } from '../types.js';
import Input from './Input.js';
import Select from './Select.js';
import Button from './Button.js';
import { academicService } from '../services/academicService.js';

interface StudentFormProps {
  initialValues?: Record<string, any>;
  onSubmit: (formData: Record<string, any>) => Promise<void>;
  isLoading?: boolean;
  buttonText?: string;
}

const StudentForm: React.FC<StudentFormProps> = ({
  initialValues,
  onSubmit,
  isLoading = false,
  buttonText = 'Save Student Record',
}) => {
  const [formData, setFormData] = useState<Record<string, any>>({
    student_id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    date_of_birth: '',
    gender: 'Male',
    department: '',
    course: '',
    semester: 1,
    year: 1,
    status: 'Active',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA',
    },
    guardian: {
      name: '',
      relation: '',
      phone: '',
      email: '',
    },
  });

  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadAcademicData = async () => {
      try {
        const [deptRes, crsRes] = await Promise.all([
          academicService.getDepartments(),
          academicService.getCourses(),
        ]);
        if (deptRes.success) setDepartments(Array.isArray(deptRes.data) ? deptRes.data : deptRes.data?.departments || []);
        if (crsRes.success) setCourses(Array.isArray(crsRes.data) ? crsRes.data : crsRes.data?.courses || []);
      } catch (err) {
        console.error('Failed to load departments/courses', err);
      }
    };
    loadAcademicData();
  }, []);

  useEffect(() => {
    if (initialValues) {
      setFormData((prev) => ({
        ...prev,
        ...initialValues,
        address: { ...prev.address, ...(initialValues.address || {}) },
        guardian: { ...prev.guardian, ...(initialValues.guardian || {}) },
        date_of_birth: initialValues.date_of_birth
          ? new Date(initialValues.date_of_birth).toISOString().split('T')[0]
          : '',
      }));
    }
  }, [initialValues]);

  useEffect(() => {
    if (formData.department) {
      setFilteredCourses(courses.filter((c) => c.department === formData.department));
    } else {
      setFilteredCourses(courses);
    }
  }, [formData.department, courses]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleNestedChange = (parent: 'address' | 'guardian', field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value,
      },
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.student_id) newErrors.student_id = 'Student ID is required';
    if (!formData.first_name) newErrors.first_name = 'First name is required';
    if (!formData.last_name) newErrors.last_name = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email address is required';
    if (!formData.department) newErrors.department = 'Department selection is required';
    if (!formData.course) newErrors.course = 'Course selection is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Section 1: Basic Details */}
      <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">
          Basic Personal Details
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="Student ID *"
            placeholder="e.g. STU-2026-001"
            value={formData.student_id}
            onChange={(e) => handleChange('student_id', e.target.value)}
            error={errors.student_id}
          />
          <Input
            label="First Name *"
            placeholder="e.g. Alex"
            value={formData.first_name}
            onChange={(e) => handleChange('first_name', e.target.value)}
            error={errors.first_name}
          />
          <Input
            label="Last Name *"
            placeholder="e.g. Morgan"
            value={formData.last_name}
            onChange={(e) => handleChange('last_name', e.target.value)}
            error={errors.last_name}
          />
          <Input
            label="Email Address *"
            type="email"
            placeholder="alex.morgan@campus.edu"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
          />
          <Input
            label="Phone Number"
            placeholder="+1 (555) 019-2834"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
          <Input
            label="Date of Birth"
            type="date"
            value={formData.date_of_birth}
            onChange={(e) => handleChange('date_of_birth', e.target.value)}
          />
          <Select
            label="Gender"
            value={formData.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
            options={[
              { label: 'Male', value: 'Male' },
              { label: 'Female', value: 'Female' },
              { label: 'Other', value: 'Other' },
            ]}
          />
          <Select
            label="Account Status"
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            options={[
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' },
              { label: 'Graduated', value: 'Graduated' },
              { label: 'Suspended', value: 'Suspended' },
            ]}
          />
        </div>
      </div>

      {/* Section 2: Academic Program */}
      <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">
          Academic Enrollment
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Department *"
            value={formData.department}
            onChange={(e) => handleChange('department', e.target.value)}
            error={errors.department}
            options={[
              { label: '-- Select Department --', value: '' },
              ...departments.map((d) => ({ label: d.name, value: d.name })),
            ]}
          />
          <Select
            label="Course / Degree *"
            value={formData.course}
            onChange={(e) => handleChange('course', e.target.value)}
            error={errors.course}
            options={[
              { label: '-- Select Course --', value: '' },
              ...filteredCourses.map((c) => ({ label: c.name, value: c.name })),
            ]}
          />
          <Select
            label="Current Semester"
            value={formData.semester}
            onChange={(e) => handleChange('semester', parseInt(e.target.value))}
            options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({
              label: `Semester ${s}`,
              value: s,
            }))}
          />
          <Select
            label="Academic Year"
            value={formData.year}
            onChange={(e) => handleChange('year', parseInt(e.target.value))}
            options={[1, 2, 3, 4].map((y) => ({
              label: `Year ${y}`,
              value: y,
            }))}
          />
        </div>
      </div>

      {/* Section 3: Guardian & Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">
            Guardian / Emergency Contact
          </h4>
          <div className="space-y-3">
            <Input
              label="Guardian Name"
              placeholder="e.g. Robert Morgan"
              value={formData.guardian?.name || ''}
              onChange={(e) => handleNestedChange('guardian', 'name', e.target.value)}
            />
            <Input
              label="Relation"
              placeholder="e.g. Father / Mother"
              value={formData.guardian?.relation || ''}
              onChange={(e) => handleNestedChange('guardian', 'relation', e.target.value)}
            />
            <Input
              label="Guardian Phone"
              placeholder="+1 (555) 012-3456"
              value={formData.guardian?.phone || ''}
              onChange={(e) => handleNestedChange('guardian', 'phone', e.target.value)}
            />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">
            Residential Address
          </h4>
          <div className="space-y-3">
            <Input
              label="Street Address"
              placeholder="123 Campus Way, Suite 4B"
              value={formData.address?.street || ''}
              onChange={(e) => handleNestedChange('address', 'street', e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="City"
                placeholder="Boston"
                value={formData.address?.city || ''}
                onChange={(e) => handleNestedChange('address', 'city', e.target.value)}
              />
              <Input
                label="State / Province"
                placeholder="MA"
                value={formData.address?.state || ''}
                onChange={(e) => handleNestedChange('address', 'state', e.target.value)}
              />
            </div>
            <Input
              label="ZIP / Postal Code"
              placeholder="02115"
              value={formData.address?.zipCode || ''}
              onChange={(e) => handleNestedChange('address', 'zipCode', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" isLoading={isLoading} variant="primary" size="lg">
          {buttonText}
        </Button>
      </div>
    </form>
  );
};

export default StudentForm;
