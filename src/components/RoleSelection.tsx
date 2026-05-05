/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import { Home, Truck } from 'lucide-react';
import { Role } from '../types';

interface RoleSelectionProps {
  onSelect: (role: Role) => void;
}

export function RoleSelection({ onSelect }: RoleSelectionProps) {
  return (
    <section className="max-w-md mx-auto text-center space-y-12 py-10 md:py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-black"
      >
        Choose your role
      </motion.h2>
      
      <div className="grid grid-cols-1 gap-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => onSelect('generator')}
          className="glass-card p-10 hover:border-sage-800 group transition-all text-left flex items-center gap-6"
        >
          <div className="bg-sage-50 p-6 rounded-3xl group-hover:bg-sage-100 transition-colors">
            <Home className="w-10 h-10 text-sage-800" />
          </div>
          <div>
            <h3 className="text-xl font-bold">I am a Generator</h3>
            <p className="text-sm text-slate-400 mt-2">I have waste to dispose sustainably</p>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => onSelect('composter')}
          className="glass-card p-10 hover:border-sage-800 group transition-all text-left flex items-center gap-6"
        >
          <div className="bg-sage-50 p-6 rounded-3xl group-hover:bg-sage-100 transition-colors">
            <Truck className="w-10 h-10 text-sage-800" />
          </div>
          <div>
            <h3 className="text-xl font-bold">I am a Composter</h3>
            <p className="text-sm text-slate-400 mt-2">I collect waste to create value</p>
          </div>
        </motion.button>
      </div>
    </section>
  );
}
