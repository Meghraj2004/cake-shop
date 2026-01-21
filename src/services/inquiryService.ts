/**
 * Inquiry Service
 * Handles inquiry tracking and analytics
 */

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';
import type { Inquiry, InquiryStats, InquiryFilters } from '../types';
import { incrementInquiryCount } from './cakeService';

const INQUIRIES_COLLECTION = 'inquiries';

/**
 * Track a new inquiry
 */
export const trackInquiry = async (cakeId: string, cakeName: string): Promise<void> => {
  try {
    const inquiry = {
      cakeId,
      cakeName,
      timestamp: Timestamp.now(),
      userAgent: navigator.userAgent,
      source: 'whatsapp_button' as const
    };
    
    await addDoc(collection(db, INQUIRIES_COLLECTION), inquiry);
    
    // Increment the cake's inquiry count
    await incrementInquiryCount(cakeId);
  } catch (error) {
    console.error('Error tracking inquiry:', error);
    // Don't throw - we don't want to block the WhatsApp redirect
  }
};

/**
 * Get inquiries with optional filters
 */
export const getInquiries = async (filters?: InquiryFilters): Promise<Inquiry[]> => {
  try {
    let q = query(collection(db, INQUIRIES_COLLECTION), orderBy('timestamp', 'desc'));
    
    if (filters?.cakeId) {
      q = query(q, where('cakeId', '==', filters.cakeId));
    }
    
    if (filters?.startDate) {
      q = query(q, where('timestamp', '>=', Timestamp.fromDate(filters.startDate)));
    }
    
    if (filters?.endDate) {
      q = query(q, where('timestamp', '<=', Timestamp.fromDate(filters.endDate)));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Inquiry[];
  } catch (error) {
    console.error('Error getting inquiries:', error);
    throw new Error('Failed to get inquiries');
  }
};

/**
 * Get inquiry statistics
 */
export const getInquiryStats = async (): Promise<InquiryStats> => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    
    // Get all inquiries
    const allInquiries = await getInquiries();
    
    // Calculate stats
    const totalInquiries = allInquiries.length;
    const thisMonth = allInquiries.filter(
      inq => inq.timestamp.toDate() >= startOfMonth
    ).length;
    const thisWeek = allInquiries.filter(
      inq => inq.timestamp.toDate() >= startOfWeek
    ).length;
    
    // Calculate most inquired cakes
    const cakeInquiryMap = new Map<string, { cakeName: string; count: number }>();
    allInquiries.forEach(inq => {
      const existing = cakeInquiryMap.get(inq.cakeId);
      if (existing) {
        existing.count++;
      } else {
        cakeInquiryMap.set(inq.cakeId, { cakeName: inq.cakeName, count: 1 });
      }
    });
    
    const mostInquired = Array.from(cakeInquiryMap.entries())
      .map(([cakeId, data]) => ({
        cakeId,
        cakeName: data.cakeName,
        count: data.count
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    return {
      totalInquiries,
      thisMonth,
      thisWeek,
      mostInquired
    };
  } catch (error) {
    console.error('Error getting inquiry stats:', error);
    throw new Error('Failed to get inquiry stats');
  }
};
