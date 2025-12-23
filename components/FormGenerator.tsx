
import React, { useState } from 'react';
import { FormConfig, FormField, FieldType } from '../types';

interface FormGeneratorProps {
  onSave: (form: FormConfig) => void;
}

const FormGenerator: React.FC<FormGeneratorProps> = ({ onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);

  const addField = (type: FieldType) => {
    const newField: FormField = {
      id: Math.random().toString(36).substr(2, 9),
      label: 'New Field',
      type,
      required: false,
      options: type === FieldType.SELECT ? ['Option 1', 'Option 2'] : undefined
    };
    setFields([...fields, newField]);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const removeField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  const handleSave = () => {
    if (!title) return alert('Please enter a form title');
    if (fields.length === 0) return alert('Please add at least one field');
    
    onSave({
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      fields,
      createdAt: Date.now()
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Form Builder</h2>
        <p className="text-slate-500">Create a custom data collection form.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-4">Base Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Form Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Employee Onboarding"
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the purpose of this form..."
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-24 resize-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-4">Fields</h3>
            <div className="space-y-4">
              {fields.map((field, idx) => (
                <div key={field.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-4 animate-in fade-in zoom-in duration-300">
                  <span className="bg-indigo-100 text-indigo-600 font-bold px-2 py-1 rounded text-xs mt-1">{idx + 1}</span>
                  <div className="flex-1 space-y-3">
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        value={field.label} 
                        onChange={e => updateField(field.id, { label: e.target.value })}
                        className="flex-1 px-3 py-1.5 rounded-md border border-slate-300 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
                        placeholder="Field Label"
                      />
                      <select 
                        value={field.type} 
                        onChange={e => updateField(field.id, { type: e.target.value as FieldType })}
                        className="px-3 py-1.5 rounded-md border border-slate-300 text-sm outline-none"
                      >
                        {Object.values(FieldType).map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    {field.type === FieldType.SELECT && (
                      <div className="flex gap-2 items-center">
                        <label className="text-xs text-slate-500">Options (comma separated):</label>
                        <input 
                          type="text" 
                          value={field.options?.join(', ')} 
                          onChange={e => updateField(field.id, { options: e.target.value.split(',').map(s => s.trim()) })}
                          className="flex-1 px-3 py-1 rounded border border-slate-300 text-xs outline-none"
                        />
                      </div>
                    )}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={field.required} 
                        onChange={e => updateField(field.id, { required: e.target.checked })}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-xs font-medium text-slate-600 uppercase tracking-wide">Required Field</span>
                    </label>
                  </div>
                  <button onClick={() => removeField(field.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))}
              {fields.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                  <p className="text-slate-400">Add fields from the right panel to start building.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-8">
            <h3 className="text-lg font-semibold mb-4">Add Content</h3>
            <div className="grid grid-cols-2 gap-2">
              <AddButton onClick={() => addField(FieldType.TEXT)} label="Text Field" />
              <AddButton onClick={() => addField(FieldType.NUMBER)} label="Number" />
              <AddButton onClick={() => addField(FieldType.EMAIL)} label="Email" />
              <AddButton onClick={() => addField(FieldType.SELECT)} label="Dropdown" />
              <AddButton onClick={() => addField(FieldType.RATING)} label="Rating 1-5" />
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={handleSave}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Deploy Form
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddButton: React.FC<{ onClick: () => void; label: string }> = ({ onClick, label }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
  >
    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:scale-110 transition-transform">
      <span className="text-indigo-600 font-bold">+</span>
    </div>
    <span className="text-xs font-semibold text-slate-600">{label}</span>
  </button>
);

export default FormGenerator;
