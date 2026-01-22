import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface ContentItem {
  id: string;
  title: string;
  script: string;
  createdDate: string;
  postingDate: string;
  postingTime: string;
  status: string;
}

export interface GeneralIdea {
  id: string;
  title: string;
  description: string;
}

interface ContentContextType {
  linkedinContent: ContentItem[];
  reelsContent: ContentItem[];
  instaPostContent: ContentItem[];
  generalIdeas: GeneralIdea[];
  isLoading: boolean;
  addLinkedinContent: (item: Omit<ContentItem, 'id' | 'createdDate'>) => Promise<void>;
  updateLinkedinContent: (id: string, item: Partial<ContentItem>) => Promise<void>;
  deleteLinkedinContent: (id: string) => Promise<void>;
  addReelsContent: (item: Omit<ContentItem, 'id' | 'createdDate'>) => Promise<void>;
  updateReelsContent: (id: string, item: Partial<ContentItem>) => Promise<void>;
  deleteReelsContent: (id: string) => Promise<void>;
  addInstaPostContent: (item: Omit<ContentItem, 'id' | 'createdDate'>) => Promise<void>;
  updateInstaPostContent: (id: string, item: Partial<ContentItem>) => Promise<void>;
  deleteInstaPostContent: (id: string) => Promise<void>;
  addGeneralIdea: (item: Omit<GeneralIdea, 'id'>) => Promise<void>;
  updateGeneralIdea: (id: string, item: Partial<GeneralIdea>) => Promise<void>;
  deleteGeneralIdea: (id: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [linkedinContent, setLinkedinContent] = useState<ContentItem[]>([]);
  const [reelsContent, setReelsContent] = useState<ContentItem[]>([]);
  const [instaPostContent, setInstaPostContent] = useState<ContentItem[]>([]);
  const [generalIdeas, setGeneralIdeas] = useState<GeneralIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      // Fetch LinkedIn content
      const { data: linkedinData, error: linkedinError } = await supabase
        .from('linkedin_content')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (linkedinError) throw linkedinError;
      setLinkedinContent(linkedinData?.map(item => ({
        id: item.id,
        title: item.title,
        script: item.script || '',
        createdDate: item.created_date,
        postingDate: item.posting_date,
        postingTime: item.posting_time,
        status: item.status
      })) || []);

      // Fetch Reels content
      const { data: reelsData, error: reelsError } = await supabase
        .from('reels_content')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (reelsError) throw reelsError;
      setReelsContent(reelsData?.map(item => ({
        id: item.id,
        title: item.title,
        script: item.script || '',
        createdDate: item.created_date,
        postingDate: item.posting_date,
        postingTime: item.posting_time,
        status: item.status
      })) || []);

      // Fetch Insta Post content
      const { data: instaData, error: instaError } = await supabase
        .from('insta_post_content')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (instaError) throw instaError;
      setInstaPostContent(instaData?.map(item => ({
        id: item.id,
        title: item.title,
        script: item.script || '',
        createdDate: item.created_date,
        postingDate: item.posting_date,
        postingTime: item.posting_time,
        status: item.status
      })) || []);

      // Fetch General Ideas
      const { data: ideasData, error: ideasError } = await supabase
        .from('general_ideas')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (ideasError) throw ideasError;
      setGeneralIdeas(ideasData?.map(item => ({
        id: item.id,
        title: item.title,
        description: item.description || ''
      })) || []);

    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: 'Error',
        description: 'Failed to load data from database',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // LinkedIn Content
  const addLinkedinContent = async (item: Omit<ContentItem, 'id' | 'createdDate'>) => {
    const { error } = await supabase
      .from('linkedin_content')
      .insert({
        title: item.title,
        script: item.script,
        posting_date: item.postingDate,
        posting_time: item.postingTime,
        status: item.status
      });
    
    if (error) {
      console.error('Error adding LinkedIn content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const updateLinkedinContent = async (id: string, item: Partial<ContentItem>) => {
    const updateData: Record<string, unknown> = {};
    if (item.title !== undefined) updateData.title = item.title;
    if (item.script !== undefined) updateData.script = item.script;
    if (item.postingDate !== undefined) updateData.posting_date = item.postingDate;
    if (item.postingTime !== undefined) updateData.posting_time = item.postingTime;
    if (item.status !== undefined) updateData.status = item.status;

    const { error } = await supabase
      .from('linkedin_content')
      .update(updateData)
      .eq('id', id);
    
    if (error) {
      console.error('Error updating LinkedIn content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const deleteLinkedinContent = async (id: string) => {
    const { error } = await supabase
      .from('linkedin_content')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting LinkedIn content:', error);
      throw error;
    }
    await fetchAllData();
  };

  // Reels Content
  const addReelsContent = async (item: Omit<ContentItem, 'id' | 'createdDate'>) => {
    const { error } = await supabase
      .from('reels_content')
      .insert({
        title: item.title,
        script: item.script,
        posting_date: item.postingDate,
        posting_time: item.postingTime,
        status: item.status
      });
    
    if (error) {
      console.error('Error adding Reels content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const updateReelsContent = async (id: string, item: Partial<ContentItem>) => {
    const updateData: Record<string, unknown> = {};
    if (item.title !== undefined) updateData.title = item.title;
    if (item.script !== undefined) updateData.script = item.script;
    if (item.postingDate !== undefined) updateData.posting_date = item.postingDate;
    if (item.postingTime !== undefined) updateData.posting_time = item.postingTime;
    if (item.status !== undefined) updateData.status = item.status;

    const { error } = await supabase
      .from('reels_content')
      .update(updateData)
      .eq('id', id);
    
    if (error) {
      console.error('Error updating Reels content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const deleteReelsContent = async (id: string) => {
    const { error } = await supabase
      .from('reels_content')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting Reels content:', error);
      throw error;
    }
    await fetchAllData();
  };

  // Insta Post Content
  const addInstaPostContent = async (item: Omit<ContentItem, 'id' | 'createdDate'>) => {
    const { error } = await supabase
      .from('insta_post_content')
      .insert({
        title: item.title,
        script: item.script,
        posting_date: item.postingDate,
        posting_time: item.postingTime,
        status: item.status
      });
    
    if (error) {
      console.error('Error adding Insta Post content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const updateInstaPostContent = async (id: string, item: Partial<ContentItem>) => {
    const updateData: Record<string, unknown> = {};
    if (item.title !== undefined) updateData.title = item.title;
    if (item.script !== undefined) updateData.script = item.script;
    if (item.postingDate !== undefined) updateData.posting_date = item.postingDate;
    if (item.postingTime !== undefined) updateData.posting_time = item.postingTime;
    if (item.status !== undefined) updateData.status = item.status;

    const { error } = await supabase
      .from('insta_post_content')
      .update(updateData)
      .eq('id', id);
    
    if (error) {
      console.error('Error updating Insta Post content:', error);
      throw error;
    }
    await fetchAllData();
  };

  const deleteInstaPostContent = async (id: string) => {
    const { error } = await supabase
      .from('insta_post_content')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting Insta Post content:', error);
      throw error;
    }
    await fetchAllData();
  };

  // General Ideas
  const addGeneralIdea = async (item: Omit<GeneralIdea, 'id'>) => {
    const { error } = await supabase
      .from('general_ideas')
      .insert({
        title: item.title,
        description: item.description
      });
    
    if (error) {
      console.error('Error adding General Idea:', error);
      throw error;
    }
    await fetchAllData();
  };

  const updateGeneralIdea = async (id: string, item: Partial<GeneralIdea>) => {
    const updateData: Record<string, unknown> = {};
    if (item.title !== undefined) updateData.title = item.title;
    if (item.description !== undefined) updateData.description = item.description;

    const { error } = await supabase
      .from('general_ideas')
      .update(updateData)
      .eq('id', id);
    
    if (error) {
      console.error('Error updating General Idea:', error);
      throw error;
    }
    await fetchAllData();
  };

  const deleteGeneralIdea = async (id: string) => {
    const { error } = await supabase
      .from('general_ideas')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting General Idea:', error);
      throw error;
    }
    await fetchAllData();
  };

  return (
    <ContentContext.Provider value={{
      linkedinContent,
      reelsContent,
      instaPostContent,
      generalIdeas,
      isLoading,
      addLinkedinContent,
      updateLinkedinContent,
      deleteLinkedinContent,
      addReelsContent,
      updateReelsContent,
      deleteReelsContent,
      addInstaPostContent,
      updateInstaPostContent,
      deleteInstaPostContent,
      addGeneralIdea,
      updateGeneralIdea,
      deleteGeneralIdea,
      refreshData: fetchAllData,
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = (): ContentContextType => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
