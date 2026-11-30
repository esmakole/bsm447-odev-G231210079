import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@bsm447:g231210079:saved-cities';
const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (mounted && raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setSaved(parsed);
        }
      } catch (error) {
        console.warn('Kaydedilen şehirler okunamadı:', error);
      } finally {
        if (mounted) setReady(true);
      }
    })();
    return () => { mounted = false; };
  }, []);

  // İlk okuma tamamlandıktan sonra her değişikliği kalıcı olarak yaz.
  // State updater içinde yan etki yapmıyoruz.
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch((error) => {
      console.warn('Şehir kaydedilemedi:', error);
    });
  }, [saved, ready]);

  const saveNext = useCallback((updater) => {
    setSaved((current) => updater(current));
  }, []);

  const toggleSaved = useCallback((city) => {
    if (!ready) return;
    saveNext((current) => current.some((item) => item.id === city.id)
      ? current.filter((item) => item.id !== city.id)
      : [{ ...city, savedAt: new Date().toISOString() }, ...current]);
  }, [ready, saveNext]);

  const isSaved = useCallback((id) => saved.some((item) => item.id === id), [saved]);

  const removeAll = useCallback(() => {
    if (!ready) return;
    saveNext(() => []);
  }, [ready, saveNext]);

  const value = useMemo(() => ({ saved, ready, isSaved, toggleSaved, removeAll }),
    [saved, ready, isSaved, toggleSaved, removeAll]);
  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved() {
  const value = useContext(SavedContext);
  if (!value) throw new Error('useSaved, SavedProvider içinde kullanılmalıdır.');
  return value;
}
