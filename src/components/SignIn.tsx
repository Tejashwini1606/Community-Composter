/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserData, Role } from '../types';
import { User, Mail, Phone, Lock, ChevronRight } from 'lucide-react';

interface SignInProps {
  role: Role;
  onComplete: (user: UserData) => void;
}

export function SignIn({ role, onComplete }: SignInProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = 'Only letters allowed';
    }
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email)) {
      newErrors.email = 'Valid @gmail.com required';
    }
    if (!/^\d{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Minimum 10 digits required';
    }
    if (formData.password.length < 8 || !/[A-Z]/.test(formData.password) || !/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password = '8+ chars, 1 Upper, 1 Special';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onComplete({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: role,
        points: 0
      });
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-12 max-w-lg mx-auto"
    >
      <h2 className="text-2xl font-extrabold text-center mb-10">
        <span className="capitalize">{role}</span> Sign-In
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <User className="absolute left-5 top-5 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Full Name" 
            className="input-large pl-14"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold uppercase">{errors.name}</p>}
        </div>

        <div className="relative">
          <Mail className="absolute left-5 top-5 w-5 h-5 text-slate-400" />
          <input 
            type="email" 
            placeholder="Email (@gmail.com)" 
            className="input-large pl-14"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
          />
          {errors.email && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold uppercase">{errors.email}</p>}
        </div>

        <div className="relative">
          <Phone className="absolute left-5 top-5 w-5 h-5 text-slate-400" />
          <input 
            type="tel" 
            placeholder="Mobile Number" 
            className="input-large pl-14"
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
          />
          {errors.phone && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold uppercase">{errors.phone}</p>}
        </div>

        <div className="relative">
          <Lock className="absolute left-5 top-5 w-5 h-5 text-slate-400" />
          <input 
            type="password" 
            placeholder="Password (8+ chars, Upper, Special)" 
            className="input-large pl-14"
            value={formData.password}
            onChange={e => setFormData({ ...formData, password: e.target.value })}
          />
          {errors.password && <p className="text-red-500 text-[10px] mt-1 ml-4 font-bold uppercase">{errors.password}</p>}
        </div>

        <button 
          type="submit"
          className="btn-sage w-full py-5 rounded-2xl font-bold text-lg mt-4 flex items-center justify-center gap-2 group"
        >
          JOIN NETWORK
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </motion.section>
  );
}
