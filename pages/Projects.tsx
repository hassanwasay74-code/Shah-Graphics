
import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Tag, LayoutGrid, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProjectCard from '../components/ProjectCard';
import { Project } from '../types';

const Projects = () => {
  const { projects, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sync category from URL
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    } else {
        setSelectedCategory('All');
    }
    
    // Check if a specific project ID is in URL to open modal immediately
    const projectId = searchParams.get('id');
    if (projectId) {
        const found = projects.find(p => p.id === projectId);
        if (found) setSelectedProject(found);
    }
  }, [searchParams, projects]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
        searchParams.delete('category');
    } else {
        searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredProjects = useMemo(() => {
    return selectedCategory === 'All' 
      ? projects 
      : projects.filter(p => p.category === selectedCategory);
  }, [selectedCategory, projects]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Creative Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto"
          >
            A curated showcase of professional thumbnails, brand identities, and visual masterpieces.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          <button
            onClick={() => handleCategoryChange('All')}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              selectedCategory === 'All' 
                ? 'bg-white text-black shadow-lg shadow-white/10' 
                : 'bg-zinc-900 text-zinc-500 hover:text-white hover:bg-zinc-800'
            }`}
          >
            All Work
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.name)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                selectedCategory === cat.name 
                  ? 'bg-white text-black shadow-lg shadow-white/10' 
                  : 'bg-zinc-900 text-zinc-500 hover:text-white hover:bg-zinc-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {selectedCategory === 'All' ? (
              <motion.div 
                key="all-grouped"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-32"
              >
                {categories.map((cat) => {
                  const catProjects = projects.filter(p => p.category === cat.name);
                  if (catProjects.length === 0) return null;

                  return (
                    <section key={cat.id} className="relative">
                      {/* Section Header - Quantity badge removed as requested */}
                      <div className="flex items-center justify-between gap-6 mb-12">
                        <div className="flex items-center gap-4">
                            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                {cat.name}
                            </h2>
                        </div>
                        <div className="h-px bg-gradient-to-r from-zinc-800 to-transparent flex-1 hidden md:block"></div>
                        <button 
                            onClick={() => handleCategoryChange(cat.name)}
                            className="text-xs font-bold text-zinc-500 hover:text-white flex items-center gap-1 group transition-colors"
                        >
                            View Category <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>

                      {/* Category Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {catProjects.map((project) => (
                          <ProjectCard 
                            key={project.id} 
                            project={project} 
                            onClick={(p) => setSelectedProject(p)} 
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div 
                key="single-category"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onClick={(p) => setSelectedProject(p)} 
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-32 flex flex-col items-center gap-4">
              <LayoutGrid size={48} className="text-zinc-800" />
              <p className="text-zinc-500 font-medium tracking-wide">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row relative shadow-[0_0_100px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 p-3 bg-zinc-900/80 rounded-full text-white hover:bg-white hover:text-black transition-all shadow-2xl backdrop-blur-md"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-3/5 bg-black flex items-center justify-center p-6 md:p-12 overflow-hidden">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title}
                  className="max-h-full max-w-full object-contain rounded-xl shadow-2xl transition-transform hover:scale-[1.02] duration-700" 
                />
              </div>

              <div className="w-full md:w-2/5 p-8 md:p-12 overflow-y-auto bg-zinc-950 border-t md:border-t-0 md:border-l border-zinc-900">
                <div className="flex items-center gap-2 mb-8">
                  <span className="px-4 py-1.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-indigo-500/20">
                    {selectedProject.category}
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black text-white mb-8 leading-tight">{selectedProject.title}</h2>
                
                <div className="space-y-10">
                  <div>
                    <h3 className="text-zinc-500 text-[10px] uppercase font-black mb-4 flex items-center gap-3 tracking-widest">
                        <Tag size={16} /> PROJECT OVERVIEW
                    </h3>
                    <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-6 pt-6 border-t border-zinc-900">
                    <div className="flex items-center gap-4 text-zinc-500">
                      <Calendar size={18} />
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest">Date Published</p>
                        <p className="text-sm font-bold text-white">{new Date(selectedProject.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
