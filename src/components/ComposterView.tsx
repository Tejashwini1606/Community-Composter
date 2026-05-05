/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'framer-motion';
import { UserData, PickupOrder } from '../types';
import { MapPin, Navigation, Clock, CheckCircle2, User, Phone, Trash2, Award } from 'lucide-react';

interface ComposterViewProps {
  user: UserData;
  orders: PickupOrder[];
  onAcceptOrder: (orderId: string) => void;
}

export function ComposterView({ user, orders, onAcceptOrder }: ComposterViewProps) {
  const availableOrders = orders.filter(o => o.status === 'Available');
  const myImpact = orders.filter(o => o.status === 'Accepted').length;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 bg-sage-800 text-white flex justify-between items-center overflow-hidden relative group"
        >
          <Award className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5 rotate-12 group-hover:scale-110 transition-transform" />
          <div className="relative z-10">
            <p className="text-[10px] font-black opacity-60 uppercase tracking-widest mb-1">Impact Reward</p>
            <h4 className="text-5xl font-black italic">
              {user.points} <span className="text-lg opacity-60 not-italic">PTS</span>
            </h4>
          </div>
          <div className="relative z-10 bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-md">
            <p className="text-[10px] font-black uppercase tracking-widest text-center">Efficiency</p>
            <p className="text-xl font-bold text-center">Lv. 1</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-10 flex justify-between items-center"
        >
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Items Collected</p>
            <h4 className="text-5xl font-black">
              {myImpact} <span className="text-lg text-slate-300 font-normal">Jobs</span>
            </h4>
          </div>
          <div className="w-16 h-16 bg-sage-50 rounded-3xl flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-sage-800" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-10 flex justify-between items-center"
        >
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Available Nearby</p>
            <h4 className="text-5xl font-black">
              {availableOrders.length} <span className="text-lg text-slate-300 font-normal">Requests</span>
            </h4>
          </div>
          <div className="w-16 h-16 bg-amber-50 rounded-3xl flex items-center justify-center">
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
        </motion.div>
      </div>

      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <h3 className="text-3xl font-black tracking-tight">Active Pickup Feed</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sorted by newest</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {availableOrders.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-32 text-center glass-card"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Navigation className="w-12 h-12 text-slate-200" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Quiet Environment</h4>
                <p className="text-slate-400 mt-2">Waiting for new sustainability requests in your area.</p>
              </motion.div>
            ) : (
              availableOrders.map((order, idx) => (
                <motion.div 
                  key={order.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-card p-8 flex flex-col justify-between border-l-[12px] border-l-slate-100 hover:border-l-sage-400 transition-all group"
                >
                  <div>
                    <div className="flex justify-between mb-6">
                      <span className="bg-sage-50 text-sage-800 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {order.category}
                      </span>
                      <span className="text-[10px] font-bold text-slate-300 group-hover:text-slate-400 transition-colors uppercase tracking-widest">
                        #{order.id.slice(-4)}
                      </span>
                    </div>

                    <div className="flex gap-6 items-start mb-8">
                      <div className="w-24 h-24 rounded-3xl overflow-hidden bg-slate-100 border-2 border-white shadow-lg flex-shrink-0">
                        {order.image ? (
                          <img src={order.image} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-slate-50">
                            <Trash2 className="w-8 h-8 text-slate-200" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="text-3xl font-black leading-none">
                          {order.weight}kg <span className="text-sm text-slate-400 font-medium uppercase tracking-widest ml-2">Total</span>
                        </h3>
                        <p className="text-sm font-bold text-slate-900 mt-1">{order.item}</p>
                        <p className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          {order.createdAt} at {order.time} IST
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[2rem] space-y-4 border border-slate-100 mb-8 overflow-hidden">
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-[8px] font-black uppercase text-slate-400 tracking-tighter">Generator</p>
                          <p className="text-xs font-bold">{order.generatorName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-[8px] font-black uppercase text-slate-400 tracking-tighter">Contact</p>
                          <p className="text-xs font-bold">{order.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <div className="flex-1">
                          <p className="text-[8px] font-black uppercase text-slate-400 tracking-tighter">Location</p>
                          <p className="text-xs font-bold line-clamp-1">{order.address || "GPS Protected Location"}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-auto">
                    {order.gps && (
                      <button 
                        onClick={() => window.open(`https://www.google.com/maps?q=${order.gps?.lat},${order.gps?.lng}`)}
                        className="bg-white border border-slate-200 p-5 rounded-2xl group/nav hover:bg-slate-50 transition-colors"
                        title="Open in Maps"
                      >
                        <Navigation className="w-5 h-5 text-slate-400 group-hover/nav:text-sage-800 transition-colors" />
                      </button>
                    )}
                    <button 
                      onClick={() => onAcceptOrder(order.id)}
                      className="flex-1 btn-sage py-5 rounded-2xl font-black text-[12px] uppercase tracking-[0.2em] shadow-xl"
                    >
                      Accept Request
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
