/**
 * Cake Service
 * Handles all CRUD operations for cakes collection
 */

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  increment
} from 'firebase/firestore';
import { db } from './firebase';
import type { Cake, CakeFormData, CakeFilters } from '../types';

const CAKES_COLLECTION = 'cakes';

export const createCake = async (cakeData: CakeFormData): Promise<string> => {
  try {
    console.log('Creating cake with data:', cakeData);
    
    const newCake = {
      ...cakeData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      inquiryCount: 0
    };
    
    console.log('Attempting to add to Firestore...');
    const docRef = await addDoc(collection(db, CAKES_COLLECTION), newCake);
    console.log('Cake created successfully with ID:', docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error('Error creating cake:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    
    // Provide more specific error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'unavailable') {
      throw new Error('Firebase is unavailable. Please check your internet connection.');
    } else {
      throw new Error(`Failed to create cake: ${error.message || 'Unknown error'}`);
    }
  }
};

/**
 * Update an existing cake
 */
export const updateCake = async (id: string, updates: Partial<CakeFormData>): Promise<void> => {
  try {
    const cakeRef = doc(db, CAKES_COLLECTION, id);
    await updateDoc(cakeRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating cake:', error);
    throw new Error('Failed to update cake');
  }
};

/**
 * Delete a cake
 */
export const deleteCake = async (id: string): Promise<void> => {
  try {
    const cakeRef = doc(db, CAKES_COLLECTION, id);
    await deleteDoc(cakeRef);
  } catch (error) {
    console.error('Error deleting cake:', error);
    throw new Error('Failed to delete cake');
  }
};

/**
 * Get a single cake by ID
 */
export const getCakeById = async (id: string): Promise<Cake | null> => {
  try {
    const cakeRef = doc(db, CAKES_COLLECTION, id);
    const cakeSnap = await getDoc(cakeRef);
    
    if (cakeSnap.exists()) {
      return { id: cakeSnap.id, ...cakeSnap.data() } as Cake;
    }
    return null;
  } catch (error) {
    console.error('Error getting cake:', error);
    throw new Error('Failed to get cake');
  }
};

/**
 * Get all cakes with optional filters
 */
export const getCakes = async (filters?: CakeFilters): Promise<Cake[]> => {
  try {
    console.log('getCakes called with filters:', filters);
    
    // Build query - only use orderBy if no category filter (to avoid composite index requirement)
    let q;
    if (filters?.category) {
      console.log('Applying category filter:', filters.category);
      q = query(collection(db, CAKES_COLLECTION), where('category', '==', filters.category));
    } else {
      q = query(collection(db, CAKES_COLLECTION), orderBy('createdAt', 'desc'));
    }
    
    if (filters?.isAvailable !== undefined) {
      q = query(q, where('isAvailable', '==', filters.isAvailable));
    }
    
    const querySnapshot = await getDocs(q);
    console.log('Firestore returned', querySnapshot.docs.length, 'documents');
    
    let cakes = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Cake[];
    
    console.log('Cakes before search filter:', cakes.map(c => ({ name: c.name, category: c.category })));
    
    // Sort by createdAt client-side if we filtered by category
    if (filters?.category) {
      cakes.sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis());
    }
    
    // Apply search filter (client-side)
    if (filters?.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      cakes = cakes.filter(cake =>
        cake.name.toLowerCase().includes(searchLower) ||
        cake.description.toLowerCase().includes(searchLower) ||
        cake.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    console.log('Final cakes returned:', cakes.length);
    return cakes;
  } catch (error) {
    console.error('Error getting cakes:', error);
    throw new Error('Failed to get cakes');
  }
};

/**
 * Increment inquiry count for a cake
 */
export const incrementInquiryCount = async (cakeId: string): Promise<void> => {
  try {
    const cakeRef = doc(db, CAKES_COLLECTION, cakeId);
    await updateDoc(cakeRef, {
      inquiryCount: increment(1)
    });
  } catch (error) {
    console.error('Error incrementing inquiry count:', error);
    // Don't throw - this is a non-critical operation
  }
};
