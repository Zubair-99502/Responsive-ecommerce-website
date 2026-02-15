import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { User, Address, Order, WishlistItem } from '@/types/auth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  addresses: Address[];
  orders: Order[];
  wishlist: number[];
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, firstName: string, lastName: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  addAddress: (address: Omit<Address, 'id' | 'user_id' | 'created_at'>) => Promise<{ success: boolean; error?: string }>;
  updateAddress: (id: string, address: Partial<Address>) => Promise<{ success: boolean; error?: string }>;
  deleteAddress: (id: string) => Promise<{ success: boolean; error?: string }>;
  setDefaultAddress: (id: string) => Promise<{ success: boolean; error?: string }>;
  addToWishlist: (productId: number) => Promise<void>;
  removeFromWishlist: (productId: number) => Promise<void>;
  isInWishlist: (productId: number) => boolean;
  createOrder: (orderData: Omit<Order, 'id' | 'user_id' | 'order_number' | 'created_at'>) => Promise<{ success: boolean; orderId?: string; error?: string }>;
  refreshOrders: () => Promise<void>;
  refreshAddresses: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simple hash function for demo purposes
const hashPassword = async (password: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'luxe_salt_2026');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('luxe_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      loadUserData(parsedUser.id);
    }
    setIsLoading(false);
  }, []);

  const loadUserData = async (userId: string) => {
    try {
      // Load addresses
      const { data: addressData } = await supabase
        .from('user_addresses')
        .select('*')
        .eq('user_id', userId)
        .order('is_default', { ascending: false });
      if (addressData) setAddresses(addressData);

      // Load orders
      const { data: orderData } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (orderData) setOrders(orderData);

      // Load wishlist
      const { data: wishlistData } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', userId);
      if (wishlistData) setWishlist(wishlistData.map(w => w.product_id));
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const passwordHash = await hashPassword(password);
      
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('email', email.toLowerCase())
        .eq('password_hash', passwordHash)
        .single();

      if (error || !data) {
        return { success: false, error: 'Invalid email or password' };
      }

      const userData: User = {
        id: data.id,
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        avatar_url: data.avatar_url,
        created_at: data.created_at
      };

      setUser(userData);
      localStorage.setItem('luxe_user', JSON.stringify(userData));
      await loadUserData(userData.id);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred during login' };
    }
  };

  const signup = async (email: string, password: string, firstName: string, lastName: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const passwordHash = await hashPassword(password);

      // Check if user already exists
      const { data: existingUser } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('email', email.toLowerCase())
        .single();

      if (existingUser) {
        return { success: false, error: 'An account with this email already exists' };
      }

      const { data, error } = await supabase
        .from('user_profiles')
        .insert({
          email: email.toLowerCase(),
          password_hash: passwordHash,
          first_name: firstName,
          last_name: lastName
        })
        .select()
        .single();

      if (error) {
        return { success: false, error: 'Failed to create account' };
      }

      const userData: User = {
        id: data.id,
        email: data.email,
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        avatar_url: data.avatar_url,
        created_at: data.created_at
      };

      setUser(userData);
      localStorage.setItem('luxe_user', JSON.stringify(userData));

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred during signup' };
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    setAddresses([]);
    setOrders([]);
    setWishlist([]);
    localStorage.removeItem('luxe_user');
  }, []);

  const updateProfile = async (data: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({
          first_name: data.first_name,
          last_name: data.last_name,
          phone: data.phone,
          avatar_url: data.avatar_url,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) {
        return { success: false, error: 'Failed to update profile' };
      }

      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('luxe_user', JSON.stringify(updatedUser));

      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const addAddress = async (address: Omit<Address, 'id' | 'user_id' | 'created_at'>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      // If this is the first address or marked as default, update others
      if (address.is_default) {
        await supabase
          .from('user_addresses')
          .update({ is_default: false })
          .eq('user_id', user.id);
      }

      const { data, error } = await supabase
        .from('user_addresses')
        .insert({
          ...address,
          user_id: user.id,
          is_default: addresses.length === 0 ? true : address.is_default
        })
        .select()
        .single();

      if (error) {
        return { success: false, error: 'Failed to add address' };
      }

      setAddresses(prev => address.is_default ? [data, ...prev.map(a => ({ ...a, is_default: false }))] : [...prev, data]);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const updateAddress = async (id: string, address: Partial<Address>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('user_addresses')
        .update(address)
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        return { success: false, error: 'Failed to update address' };
      }

      setAddresses(prev => prev.map(a => a.id === id ? { ...a, ...address } : a));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const deleteAddress = async (id: string): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      const { error } = await supabase
        .from('user_addresses')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        return { success: false, error: 'Failed to delete address' };
      }

      setAddresses(prev => prev.filter(a => a.id !== id));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const setDefaultAddress = async (id: string): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      // Remove default from all addresses
      await supabase
        .from('user_addresses')
        .update({ is_default: false })
        .eq('user_id', user.id);

      // Set new default
      const { error } = await supabase
        .from('user_addresses')
        .update({ is_default: true })
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        return { success: false, error: 'Failed to set default address' };
      }

      setAddresses(prev => prev.map(a => ({ ...a, is_default: a.id === id })));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const addToWishlist = async (productId: number): Promise<void> => {
    if (!user) return;

    try {
      await supabase
        .from('wishlist')
        .insert({ user_id: user.id, product_id: productId });

      setWishlist(prev => [...prev, productId]);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  };

  const removeFromWishlist = async (productId: number): Promise<void> => {
    if (!user) return;

    try {
      await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);

      setWishlist(prev => prev.filter(id => id !== productId));
    } catch (error) {
      console.error('Error removing from wishlist:', error);
    }
  };

  const isInWishlist = (productId: number): boolean => {
    return wishlist.includes(productId);
  };

  const createOrder = async (orderData: Omit<Order, 'id' | 'user_id' | 'order_number' | 'created_at'>): Promise<{ success: boolean; orderId?: string; error?: string }> => {
    try {
      const orderNumber = `LX${Date.now().toString(36).toUpperCase()}`;

      const { data, error } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id || null,
          order_number: orderNumber,
          status: orderData.status,
          subtotal: orderData.subtotal,
          discount: orderData.discount,
          shipping: orderData.shipping,
          total: orderData.total,
          shipping_address: orderData.shipping_address,
          items: orderData.items
        })
        .select()
        .single();

      if (error) {
        return { success: false, error: 'Failed to create order' };
      }

      if (user) {
        setOrders(prev => [data, ...prev]);
      }

      return { success: true, orderId: data.order_number };
    } catch (error) {
      return { success: false, error: 'An error occurred' };
    }
  };

  const refreshOrders = async (): Promise<void> => {
    if (!user) return;
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    if (data) setOrders(data);
  };

  const refreshAddresses = async (): Promise<void> => {
    if (!user) return;
    const { data } = await supabase
      .from('user_addresses')
      .select('*')
      .eq('user_id', user.id)
      .order('is_default', { ascending: false });
    if (data) setAddresses(data);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      addresses,
      orders,
      wishlist,
      login,
      signup,
      logout,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      createOrder,
      refreshOrders,
      refreshAddresses
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
