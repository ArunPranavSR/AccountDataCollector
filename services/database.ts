
import { createClient } from '@supabase/supabase-js';
import { FormConfig, FormResponse } from '../types';

// Your specific Project Credentials
const PROJECT_ID = 'rsionddoduzyszcwkrmr';
const DEFAULT_URL = `https://${PROJECT_ID}.supabase.co`;
const DEFAULT_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzaW9uZGRvZHV6eXN6Y3drcm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0Njc5MDcsImV4cCI6MjA4MjA0MzkwN30.5mqqqlNvWH22wRv5CRorC4qWDMPg6AE06gsk0W07TZk';

// Uses Environment Variables if set, otherwise falls back to your hardcoded credentials
export const supabaseUrl = process.env.SUPABASE_URL || DEFAULT_URL;
export const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || DEFAULT_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const db = {
  setMasterKey: async (key: string) => {
    const { error } = await supabase
      .from('settings')
      .upsert({ key: 'master_key', value: btoa(key) });
    if (error) throw error;
    // Also save locally for session persistence
    localStorage.setItem('admin_session', btoa(key));
  },

  checkMasterKey: async (key: string): Promise<boolean> => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('value')
        .eq('key', 'master_key')
        .single();
      
      if (error || !data) return false;
      return data.value === btoa(key);
    } catch (e) {
      return false;
    }
  },

  hasMasterKey: async (): Promise<boolean> => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('key')
        .eq('key', 'master_key');
      if (error) return false;
      return (data?.length || 0) > 0;
    } catch (e) {
      return false;
    }
  },

  getForms: async (): Promise<FormConfig[]> => {
    const { data, error } = await supabase
      .from('forms')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as FormConfig[];
  },

  saveForm: async (form: FormConfig) => {
    const { error } = await supabase
      .from('forms')
      .upsert(form);
    if (error) throw error;
  },

  getResponses: async (formId?: string): Promise<FormResponse[]> => {
    let query = supabase
      .from('responses')
      .select('*')
      .order('submitted_at', { ascending: false });
    
    if (formId) {
      query = query.eq('form_id', formId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as FormResponse[];
  },

  saveResponse: async (response: FormResponse) => {
    const { error } = await supabase
      .from('responses')
      .insert({
        id: response.id,
        form_id: response.formId,
        data: response.data,
        submitted_at: response.submittedAt
      });
    if (error) throw error;
  },

  subscribeToUpdates: (callback: (formId: string) => void) => {
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'responses' },
        (payload) => {
          callback(payload.new.form_id);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
};
