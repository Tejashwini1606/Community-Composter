/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import { Role } from '../types';
import { Leaf } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentTab: Role;
  onSwitch: (tab: Role) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export function Navbar({ currentTab, onSwitch, isLoggedIn, onLogout }: NavbarProps) {
  return (
    <header className="max-w-6xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-center gap-8 relative z-50">
      <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onSwitch(null)}>
        <div className="bg-sage-800 p-3 rounded-2xl group-hover:rotate-12 transition-transform shadow-lg shadow-sage-800/20">
          <Leaf className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-sage-900 leading-none">
            Sort<span className="text-sage-400">,</span> Sustain<span className="text-sage-400">,</span> Share.
          </h1>
          <p className="text-[10px] font-black text-slate-400 tracking-widest mt-1 uppercase">
            Connecting Community Sustainability
          </p>
        </div>
      </div>

      {isLoggedIn && (
        <nav className="flex items-center gap-2 md:gap-6">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1">
            <button 
              onClick={() => onSwitch('generator')}
              className={cn(
                "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                currentTab === 'generator' 
                  ? "bg-white text-sage-800 shadow-sm" 
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              Generator
            </button>
            <button 
              onClick={() => onSwitch('composter')}
              className={cn(
                "px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                currentTab === 'composter' 
                  ? "bg-white text-sage-800 shadow-sm" 
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              Composter
            </button>
          </div>
          <button 
            onClick={onLogout}
            className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-red-500 transition-colors ml-4"
          >
            Logout
          </button>
        </nav>
      )}
    </header>
  );
}
