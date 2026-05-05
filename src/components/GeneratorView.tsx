/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserData, PickupOrder, WasteType, CATEGORY_MAP } from '../types';
import { MapPin, Scale, Image as ImageIcon, Camera, Trash2, CheckCircle2, Clock, Truck } from 'lucide-react';
import { format } from 'date-fns';

interface GeneratorViewProps {
  user: UserData;
  orders: PickupOrder[];
  onPostOrder: (order: Partial<PickupOrder>) => void;
}

export function GeneratorView({ user, orders, onPostOrder }: GeneratorViewProps) {
  const [weight, setWeight] = useState('');
  const [item, setItem] = useState<WasteType>('Organic Waste');
  const [address, setAddress] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(null);
  const [isGettingGps, setIsGettingGps] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGps = () => {
    setIsGettingGps(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setGps({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setIsGettingGps(false);
      },
      () => setIsGettingGps(false),
      { enableHighAccuracy: true }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight) return;

    onPostOrder({
      item,
      weight: parseFloat(weight),
      category: CATEGORY_MAP[item],
      address,
      gps,
      image: image || undefined,
    });

    // Reset form
    setWeight('');
    setAddress('');
    setImage(null);
    setGps(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const userOrders = orders.filter(o => o.phone === user.phone);
  const activePickup = userOrders.find(o => o.status === 'Accepted');

  return (
    <div className="space-y-12">
      <AnimatePresence>
        {activePickup && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-sage-800 text-white p-6 rounded-[30px] font-bold shadow-2xl flex items-center gap-4"
          >
            <div className="bg-white/20 p-3 rounded-2xl animate-pulse">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-80 uppercase tracking-widest font-black">Pickup Alert</p>
              <p>Your {activePickup.weight}kg {activePickup.item} request was accepted at {activePickup.acceptedAt} IST.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 md:p-12"
      >
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-extrabold flex items-center gap-3">
              <Trash2 className="text-sage-800" />
              Post Waste Proof
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Waste Type</label>
                <select 
                  className="input-large font-bold"
                  value={item}
                  onChange={e => setItem(e.target.value as WasteType)}
                >
                  {Object.keys(CATEGORY_MAP).map(w => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Weight (kg)</label>
                <div className="relative">
                  <Scale className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="number" 
                    placeholder="e.g. 5.5" 
                    className="input-large pl-14"
                    value={weight}
                    onChange={e => setWeight(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-center relative overflow-hidden group">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <div className="space-y-2">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                    {image ? <Camera className="text-sage-800 w-6 h-6" /> : <ImageIcon className="text-slate-300 w-6 h-6" />}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {image ? 'Change Reference Image' : 'Add Reference Image'}
                  </p>
                </div>
                {image && (
                  <motion.img 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src={image} 
                    className="mt-4 rounded-2xl h-40 w-full object-cover border-4 border-white shadow-lg mx-auto"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-extrabold flex items-center gap-3">
              <MapPin className="text-sage-800" />
              Pickup Logistics
            </h3>

            <div className="space-y-6">
              <button 
                type="button"
                onClick={handleGps}
                disabled={isGettingGps || gps !== null}
                className={`input-large font-bold flex items-center justify-center gap-2 transition-colors ${gps ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-100 hover:bg-slate-200'}`}
              >
                {isGettingGps ? (
                  <Clock className="w-5 h-5 animate-spin" />
                ) : gps ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <MapPin className="w-5 h-5" />
                )}
                {isGettingGps ? "Locating..." : gps ? "Location Secured" : "Get GPS Address"}
              </button>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Manual Address</label>
                <textarea 
                  placeholder="Or type manual address details here..." 
                  className="input-large h-40 resize-none"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="btn-sage w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 text-lg"
              >
                {showSuccess ? <CheckCircle2 className="w-6 h-6" /> : <Truck className="w-6 h-6" />}
                {showSuccess ? "POSTED" : "SUBMIT PICKUP"}
              </button>
            </div>
          </div>
        </form>
      </motion.div>

      <section className="space-y-8">
        <h3 className="text-2xl font-extrabold">My Sustainability Journey</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userOrders.length === 0 ? (
            <div className="col-span-full py-20 text-center glass-card">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-10 h-10 text-slate-200" />
              </div>
              <p className="text-slate-400 font-bold italic">No orders posted yet. Start your impact today!</p>
            </div>
          ) : (
            userOrders.map((order, idx) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card p-6 border-l-[10px] border-l-sage-100 hover:border-l-sage-300 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-sage-50 text-sage-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {order.category}
                  </span>
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${order.status === 'Accepted' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0">
                    {order.image ? (
                      <img src={order.image} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Trash2 className="w-6 h-6 text-slate-200" /></div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-black text-xl">{order.weight}kg</h4>
                    <p className="text-xs text-slate-400">{order.item}</p>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  {order.createdAt} at {order.time}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
