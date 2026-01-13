
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Plus, Trash2, Edit2, X, LayoutGrid, Settings, FolderOpen, LogOut, Save, HardDrive, Upload, Loader2, Database, AlertTriangle, CheckCircle2, Info, Image as ImageIcon, Instagram, MessageCircle, Mail, Type, Eye } from 'lucide-react';
import { Project, SiteConfig } from '../types';
import { supabase } from '../lib/supabaseClient';

const AdminDashboard = () => {
  const { 
    projects, categories, siteConfig,
    addProject, deleteProject, updateProject,
    deleteCategory, addCategory, updateSiteConfig,
    logout
  } = useStore();
  
  const [activeTab, setActiveTab] = useState<'projects' | 'categories' | 'settings'>('projects');
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  const [newCategoryName, setNewCategoryName] = useState('');
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    title: '', category: '', description: '', imageUrl: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [configForm, setConfigForm] = useState<SiteConfig>(siteConfig);
  const [settingsMessage, setSettingsMessage] = useState<{ text: string, type: 'success' | 'error' | 'info' } | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync internal config form when store config changes
  useEffect(() => {
    setConfigForm(siteConfig);
  }, [siteConfig]);

  // Connection settings from localStorage or defaults
  const [dbUrl, setDbUrl] = useState(localStorage.getItem('sb_url') || 'https://qmgosryncsmafzeiqtek.supabase.co');
  const [dbKey, setDbKey] = useState(localStorage.getItem('sb_key') || 'sb_publishable_laikhElu5SeFFnDgKGFECw_Ro2wHZjn');
  const [dbBucket, setDbBucket] = useState(localStorage.getItem('sb_bucket') || 'portfolio-images');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("File size exceeds 10MB limit.");
      return;
    }

    setIsImageUploading(true);
    
    const localReader = new FileReader();
    localReader.onloadend = () => {
      setPreviewUrl(localReader.result as string);
    };
    localReader.readAsDataURL(file);

    try {
      const bucketName = dbBucket;
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
          .from(bucketName)
          .upload(fileName, file, {
              cacheControl: '3600',
              upsert: false
          });

      if (uploadError) throw uploadError;

      if (uploadData) {
          const { data: urlData } = supabase.storage.from(bucketName).getPublicUrl(uploadData.path);
          const finalUrl = urlData.publicUrl;
          setProjectForm(prev => ({ ...prev, imageUrl: finalUrl }));
          setPreviewUrl(finalUrl); 
      }
    } catch (error: any) {
      console.error("Supabase Storage Error:", error);
      let message = error.message || "Unknown error";
      if (message.includes("Bucket not found")) {
        message = `Bucket "${dbBucket}" not found. Create it in Supabase Storage and set to 'Public'.`;
      }
      alert(`Upload Failed: ${message}`);
      setPreviewUrl(projectForm.imageUrl || null);
    } finally {
      setIsImageUploading(false);
    }
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.category) {
        alert("Title and Category are required.");
        return;
    }

    if (!projectForm.imageUrl) {
        alert("Please upload an image first.");
        return;
    }

    setIsSaving(true);
    try {
        if (editingProject) {
            await updateProject({ ...editingProject, ...projectForm as Project });
        } else {
            await addProject({
              id: Date.now().toString(),
              title: projectForm.title!,
              category: projectForm.category!,
              description: projectForm.description || '',
              imageUrl: projectForm.imageUrl!,
              date: projectForm.date || new Date().toISOString().split('T')[0]
            });
        }
        setIsProjectModalOpen(false);
    } catch (err: any) {
        alert("Database Error: " + err.message);
    } finally {
        setIsSaving(false);
    }
  };

  const saveConnections = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('sb_url', dbUrl.trim());
    localStorage.setItem('sb_key', dbKey.trim());
    localStorage.setItem('sb_bucket', dbBucket.trim());
    setSettingsMessage({ text: '✅ Connections updated! Reloading...', type: 'success' });
    setTimeout(() => window.location.reload(), 1500);
  };

  const handleUpdateSiteConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateSiteConfig(configForm);
      setSettingsMessage({ text: '✅ Site configuration synced to Supabase!', type: 'success' });
    } catch (err: any) {
      setSettingsMessage({ text: `Error: ${err.message}`, type: 'error' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setSettingsMessage(null), 3000);
    }
  };

  const openModal = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setProjectForm(project);
      setPreviewUrl(project.imageUrl);
    } else {
      setEditingProject(null);
      setProjectForm({ 
        title: '', 
        category: '', 
        description: '', 
        imageUrl: '', 
        date: new Date().toISOString().split('T')[0] 
      });
      setPreviewUrl(null);
    }
    setIsProjectModalOpen(true);
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden text-white font-sans">
      <aside className="w-64 bg-zinc-950 border-r border-zinc-900 flex flex-col pt-20 hidden md:flex">
        <nav className="flex-1 space-y-1 px-3">
          <Link to="/" className="w-full flex items-center px-4 py-3 text-sm rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors mb-2">
            <Eye size={18} className="mr-3 text-indigo-400" /> View Website
          </Link>
          <div className="h-px bg-zinc-900 mx-2 mb-4" />
          
          <button onClick={() => setActiveTab('projects')} className={`w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors ${activeTab === 'projects' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:text-white'}`}>
            <LayoutGrid size={18} className="mr-3" /> Projects
          </button>
          <button onClick={() => setActiveTab('categories')} className={`w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors ${activeTab === 'categories' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:text-white'}`}>
            <FolderOpen size={18} className="mr-3" /> Categories
          </button>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-zinc-900 text-white' : 'text-zinc-400 hover:text-white'}`}>
            <Settings size={18} className="mr-3" /> Settings
          </button>
        </nav>
        <div className="p-4 border-t border-zinc-900">
          <button onClick={logout} className="w-full flex items-center px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
            <LogOut size={18} className="mr-3" /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto pt-20 pb-10 px-6">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'projects' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">Project Management</h2>
                <button onClick={() => openModal()} className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
                  <Plus size={18} /> New Project
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(p => (
                  <div key={p.id} className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden group">
                    <div className="aspect-video relative overflow-hidden bg-black">
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button onClick={() => openModal(p)} className="p-2 bg-white text-black rounded-full hover:bg-zinc-200 transition-colors shadow-lg">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => { if(confirm('Delete?')) deleteProject(p.id); }} className="p-2 bg-red-600 text-white rounded-full hover:bg-red-500 transition-colors shadow-lg">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">{p.category}</span>
                      <h3 className="text-white font-bold mt-0.5 truncate">{p.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-white mb-8">Categories</h2>
              <form onSubmit={(e) => { e.preventDefault(); if(newCategoryName.trim()) { addCategory(newCategoryName.trim()); setNewCategoryName(''); }}} className="flex gap-4 mb-8">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="e.g. Logo Design"
                  className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
                <button type="submit" className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-zinc-200 transition-colors">Add</button>
              </form>
              <div className="space-y-2">
                {categories.map(c => (
                  <div key={c.id} className="flex items-center justify-between p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
                    <span className="text-white font-medium">{c.name}</span>
                    <button onClick={() => { if(confirm(`Delete "${c.name}"?`)) deleteCategory(c.id); }} className="text-zinc-500 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-3xl pb-20">
              <h2 className="text-2xl font-bold text-white mb-8">System Settings</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Column 1: Connection */}
                <div className="space-y-8">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-4">
                      <Database size={20} className="text-indigo-400" />
                      <h3 className="text-lg font-bold text-white">Infrastructure</h3>
                    </div>
                    <form onSubmit={saveConnections} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Project URL</label>
                        <input type="text" value={dbUrl} onChange={(e) => setDbUrl(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Anon Key</label>
                        <input type="password" value={dbKey} onChange={(e) => setDbKey(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Storage Bucket</label>
                        <input type="text" value={dbBucket} onChange={(e) => setDbBucket(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                      </div>
                      <button type="submit" className="w-full bg-white text-black font-bold py-2 rounded-lg hover:bg-zinc-200">Sync Infrastructure</button>
                    </form>
                  </div>
                </div>

                {/* Column 2: Content Sync */}
                <div className="space-y-8">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-4">
                      <Settings size={20} className="text-indigo-400" />
                      <h3 className="text-lg font-bold text-white">Site Identity</h3>
                    </div>
                    <form onSubmit={handleUpdateSiteConfig} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-1"><Type size={12}/> Hero Headline</label>
                        <input type="text" value={configForm.heroHeadline} onChange={(e) => setConfigForm({...configForm, heroHeadline: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Hero Sub-headline</label>
                        <textarea rows={3} value={configForm.heroSubheadline} onChange={(e) => setConfigForm({...configForm, heroSubheadline: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-1"><Mail size={12}/> Email</label>
                          <input type="text" value={configForm.contactEmail} onChange={(e) => setConfigForm({...configForm, contactEmail: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-1"><Instagram size={12}/> Instagram</label>
                          <input type="text" value={configForm.instagramHandle} onChange={(e) => setConfigForm({...configForm, instagramHandle: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1 flex items-center gap-1"><MessageCircle size={12}/> WhatsApp</label>
                          <input type="text" value={configForm.whatsappNumber} onChange={(e) => setConfigForm({...configForm, whatsappNumber: e.target.value})} className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm" />
                        </div>
                      </div>
                      <button type="submit" disabled={isSaving} className="w-full bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-500 disabled:opacity-50">
                        {isSaving ? 'Syncing...' : 'Sync Site Identity'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              {settingsMessage && (
                <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 p-4 rounded-lg flex items-center gap-3 shadow-2xl ${settingsMessage.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                  {settingsMessage.type === 'success' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                  <span className="text-sm font-bold">{settingsMessage.text}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {isProjectModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-zinc-900">
              <h2 className="text-xl font-bold">{editingProject ? 'Edit Project' : 'New Project'}</h2>
              <button onClick={() => setIsProjectModalOpen(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleProjectSubmit} className="p-8 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Title</label>
                  <input type="text" required value={projectForm.title} onChange={(e) => setProjectForm({...projectForm, title: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Category</label>
                  <select required value={projectForm.category} onChange={(e) => setProjectForm({...projectForm, category: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2">
                    <option value="">Select</option>
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <textarea placeholder="Description" rows={3} value={projectForm.description} onChange={(e) => setProjectForm({...projectForm, description: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2" />
              <div className="flex gap-6 items-center">
                <div className="w-32 h-32 bg-black border-2 border-dashed border-zinc-800 rounded-xl overflow-hidden relative">
                  {isImageUploading && <div className="absolute inset-0 bg-black/70 flex items-center justify-center"><Loader2 className="animate-spin" /></div>}
                  {previewUrl ? <img src={previewUrl} className="w-full h-full object-cover" /> : <ImageIcon size={32} className="text-zinc-800 mx-auto mt-10" />}
                </div>
                <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-white text-black px-6 py-2 rounded-lg font-bold">Upload Image</button>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
              </div>
              <div className="flex justify-end gap-4 pt-6 border-t border-zinc-900">
                <button type="button" onClick={() => setIsProjectModalOpen(false)} className="px-6">Discard</button>
                <button type="submit" disabled={isSaving || isImageUploading} className="bg-indigo-600 px-10 py-3 rounded-xl font-bold">
                  {isSaving ? 'Saving...' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
