
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, Category, SiteConfig, DEFAULT_CATEGORIES, DEFAULT_PROJECTS, DEFAULT_SITE_CONFIG } from '../types';
import { supabase } from '../lib/supabaseClient';

interface StoreContextType {
  projects: Project[];
  categories: Category[];
  siteConfig: SiteConfig;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  updateProject: (project: Project) => void;
  addCategory: (name: string) => void;
  deleteCategory: (id: string) => void;
  updateSiteConfig: (config: SiteConfig) => Promise<void>;
  refreshData: () => Promise<void>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedAuth = localStorage.getItem('shah_auth');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (password: string) => {
    if (password === 'commatoze') {
      setIsAuthenticated(true);
      localStorage.setItem('shah_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('shah_auth');
  };

  const fetchData = async () => {
    try {
      // 1. Fetch Projects
      const { data: projData, error: projError } = await supabase
        .from('projects')
        .select('*')
        .order('date', { ascending: false });

      if (projData && !projError) {
        setProjects(projData.map((p: any) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          description: p.description,
          imageUrl: p.image_url,
          date: p.date
        })));
      } else {
        setProjects(DEFAULT_PROJECTS);
      }

      // 2. Fetch Categories
      const { data: catData } = await supabase.from('categories').select('*');
      if (catData && catData.length > 0) {
        setCategories(catData);
      } else {
        setCategories(DEFAULT_CATEGORIES);
      }

      // 3. Fetch Site Config
      const { data: configData, error: configError } = await supabase.from('site_config').select('*').eq('id', 1).single();
      if (configData && !configError) {
        setSiteConfig({
          heroHeadline: configData.hero_headline || DEFAULT_SITE_CONFIG.heroHeadline,
          heroSubheadline: configData.hero_subheadline || DEFAULT_SITE_CONFIG.heroSubheadline,
          contactEmail: configData.contact_email || DEFAULT_SITE_CONFIG.contactEmail,
          instagramHandle: configData.instagram_handle || DEFAULT_SITE_CONFIG.instagramHandle,
          whatsappNumber: configData.whatsapp_number || DEFAULT_SITE_CONFIG.whatsappNumber
        });
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProject = async (project: Project) => {
    await supabase.from('projects').insert([{
      id: project.id,
      title: project.title,
      category: project.category,
      description: project.description,
      image_url: project.imageUrl,
      date: project.date
    }]);
    await fetchData();
  };

  const deleteProject = async (id: string) => {
    await supabase.from('projects').delete().eq('id', id);
    await fetchData();
  };

  const updateProject = async (project: Project) => {
    await supabase.from('projects').update({
      title: project.title,
      category: project.category,
      description: project.description,
      image_url: project.imageUrl,
      date: project.date
    }).eq('id', project.id);
    await fetchData();
  };

  const addCategory = async (name: string) => {
    const newCat = { id: name.toLowerCase().replace(/\s+/g, '-'), name };
    await supabase.from('categories').insert([newCat]);
    await fetchData();
  };

  const deleteCategory = async (id: string) => {
    await supabase.from('categories').delete().eq('id', id);
    await fetchData();
  };

  const updateSiteConfig = async (config: SiteConfig) => {
    // We use upsert to create the row if it doesn't exist (ID 1)
    const { error } = await supabase.from('site_config').upsert({
        id: 1,
        hero_headline: config.heroHeadline,
        hero_subheadline: config.heroSubheadline,
        contact_email: config.contactEmail,
        instagram_handle: config.instagramHandle,
        whatsapp_number: config.whatsappNumber
    });
    if (error) throw error;
    await fetchData();
  };

  return (
    <StoreContext.Provider value={{
      projects,
      categories,
      siteConfig,
      isAuthenticated,
      login,
      logout,
      addProject,
      deleteProject,
      updateProject,
      addCategory,
      deleteCategory,
      updateSiteConfig,
      refreshData: fetchData
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
