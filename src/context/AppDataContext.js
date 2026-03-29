import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { API_BASE_URL } from '../config';
import lawsFallback from '../data/laws.json';
import glossaryFallback from '../data/glossary.json';
import { categories as categoriesFallback } from '../data/categories';

const AppDataContext = createContext(null);

async function fetchJson(path) {
  const res = await fetch(`${API_BASE_URL}${path}`);
  if (!res.ok) throw new Error(`${path} ${res.status}`);
  return res.json();
}

export function AppDataProvider({ children }) {
  const [laws, setLaws] = useState(lawsFallback);
  const [glossary, setGlossary] = useState(glossaryFallback);
  const [categories, setCategories] = useState(categoriesFallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [lawsData, glossaryData, categoriesData] = await Promise.all([
        fetchJson('/api/laws'),
        fetchJson('/api/glossary'),
        fetchJson('/api/categories'),
      ]);
      setLaws(Array.isArray(lawsData) ? lawsData : lawsFallback);
      setGlossary(Array.isArray(glossaryData) ? glossaryData : glossaryFallback);
      setCategories(
        Array.isArray(categoriesData) && categoriesData.length ? categoriesData : categoriesFallback
      );
      setUsingFallback(false);
    } catch (e) {
      console.warn('AppData: API unavailable, using bundled JSON fallback.', e?.message);
      setLaws(lawsFallback);
      setGlossary(glossaryFallback);
      setCategories(categoriesFallback);
      setUsingFallback(true);
      setError(e?.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const value = {
    laws,
    glossary,
    categories,
    loading,
    error,
    usingFallback,
    refresh: load,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
