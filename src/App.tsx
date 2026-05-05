/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Role, UserData, PickupOrder } from './types';
import { Navbar } from './components/Navbar';
import { RoleSelection } from './components/RoleSelection';
import { SignIn } from './components/SignIn';
import { GeneratorView } from './components/GeneratorView';
import { ComposterView } from './components/ComposterView';
import { format } from 'date-fns';

export default function App() {
  const [user, setUser] = useState<UserData | null>(null);
  const [role, setRole] = useState<Role>(null);
  const [orders, setOrders] = useState<PickupOrder[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Persistence logic
  useEffect(() => {
    const savedUser = localStorage.getItem('sss_user');
    const savedOrders = localStorage.getItem('sss_orders');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      if (user) localStorage.setItem('sss_user', JSON.stringify(user));
      else localStorage.removeItem('sss_user');
      
      localStorage.setItem('sss_orders', JSON.stringify(orders));
    }
  }, [user, orders, isLoaded]);

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const handleSignIn = (userData: UserData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setRole(null);
  };

  const handlePostOrder = (orderData: Partial<PickupOrder>) => {
    if (!user) return;
    
    const newOrder: PickupOrder = {
      id: Math.random().toString(36).substring(2, 9),
      item: orderData.item!,
      category: orderData.category!,
      weight: orderData.weight!,
      generatorName: user.name,
      phone: user.phone,
      address: orderData.address || '',
      gps: orderData.gps,
      image: orderData.image,
      status: 'Available',
      createdAt: format(new Date(), 'dd/MM/yyyy'),
      time: format(new Date(), 'HH:mm'),
    };

    setOrders(prev => [newOrder, ...prev]);
  };

  const handleAcceptOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const time = format(new Date(), 'HH:mm');
        // Update user points if they are the one accepting
        if (user) {
          setUser({ ...user, points: user.points + (o.weight * 10) });
        }
        return { ...o, status: 'Accepted', acceptedAt: time };
      }
      return o;
    }));
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen py-6 px-4 md:py-12 md:px-12">
      <Navbar 
        currentTab={user ? (role || user.role) : null} 
        onSwitch={setRole}
        isLoggedIn={!!user}
        onLogout={handleLogout}
      />

      <main className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {!user ? (
            !role ? (
              <RoleSelection key="roles" onSelect={handleRoleSelect} />
            ) : (
              <SignIn key="signin" role={role} onComplete={handleSignIn} />
            )
          ) : (
            <motion.div
              key="dash"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {(role || user.role) === 'generator' ? (
                <GeneratorView 
                  user={user} 
                  orders={orders} 
                  onPostOrder={handlePostOrder} 
                />
              ) : (
                <ComposterView 
                  user={user} 
                  orders={orders} 
                  onAcceptOrder={handleAcceptOrder} 
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative artifacts */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sage-100/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100/20 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
