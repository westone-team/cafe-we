import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { SectionContent, MenuItem, SiteSettings } from '@/src/admin/types';
import { INITIAL_SECTIONS, INITIAL_MENU, INITIAL_SETTINGS } from '@/src/admin/constants';

interface SiteDataContextType {
  sections: SectionContent[];
  menuItems: MenuItem[];
  dailyMenuIds: string[];
  settings: SiteSettings;
  updateSection: (section: SectionContent) => void;
  updateMenuItems: (items: MenuItem[]) => void;
  updateDailyMenuIds: (ids: string[]) => void;
  updateSettings: (settings: SiteSettings) => void;
  getSection: (id: string) => SectionContent | undefined;
  getDailyMenuItems: () => MenuItem[];
}

const SiteDataContext = createContext<SiteDataContextType | null>(null);

export const useSiteData = () => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used within SiteDataProvider');
  return ctx;
};

export const SiteDataProvider = ({ children }: { children: ReactNode }) => {
  const [sections, setSections] = useState<SectionContent[]>(INITIAL_SECTIONS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [dailyMenuIds, setDailyMenuIds] = useState<string[]>(['1', '2', '3']);
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);

  const updateSection = useCallback((section: SectionContent) => {
    setSections(prev => prev.map(s => s.id === section.id ? section : s));
  }, []);

  const getSection = useCallback((id: string) => {
    return sections.find(s => s.id === id);
  }, [sections]);

  const getDailyMenuItems = useCallback(() => {
    return dailyMenuIds
      .map(id => menuItems.find(m => m.id === id))
      .filter((m): m is MenuItem => m !== undefined);
  }, [dailyMenuIds, menuItems]);

  return (
    <SiteDataContext.Provider value={{
      sections,
      menuItems,
      dailyMenuIds,
      settings,
      updateSection,
      updateMenuItems: setMenuItems,
      updateDailyMenuIds: setDailyMenuIds,
      updateSettings: setSettings,
      getSection,
      getDailyMenuItems,
    }}>
      {children}
    </SiteDataContext.Provider>
  );
};
