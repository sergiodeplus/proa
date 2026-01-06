import React, { useState } from 'react';
import { saveSettings } from '../database';
import { ArrowLeft, Save, School, User, Users, BookOpen } from 'lucide-react';

export const SettingsView = ({ settings, onSettingsChange, onBack, onSave }) => {
  const [formData, setFormData] = useState({
    school: settings?.school || '',
    teacher: settings?.teacher || '',
    class: settings?.class || '',
    unit: settings?.unit || ''
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSettings(formData);
      onSettingsChange(formData);
      await onSave();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-24">
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Configurações</h1>
            <p className="text-xs opacity-90">Dados institucionais</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
          <div className="text-center mb-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <School className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Configurações da Escola</h2>
            <p className="text-sm text-gray-600 mt-1">
              Preencha os dados institucionais que aparecerão nos relatórios
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <School className="w-4 h-4" />
                <span>Nome da Escola</span>
              </label>
              <input
                type="text"
                value={formData.school}
                onChange={handleInputChange('school')}
                placeholder="Ex: Escola Municipal Professor João da Silva"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4" />
                <span>Nome do Professor(a)</span>
              </label>
              <input
                type="text"
                value={formData.teacher}
                onChange={handleInputChange('teacher')}
                placeholder="Ex: Maria Santos"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <Users className="w-4 h-4" />
                <span>Turma</span>
              </label>
              <input
                type="text"
                value={formData.class}
                onChange={handleInputChange('class')}
                placeholder="Ex: 2º Ano A"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Unidade Didática</span>
              </label>
              <input
                type="text"
                value={formData.unit}
                onChange={handleInputChange('unit')}
                placeholder="Ex: Unidade 1 - Sistema de Escrita Alfabética"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Salvar Configurações</span>
                </>
              )}
            </button>
            
            <button
              onClick={onBack}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
          </div>

          {saved && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg text-green-700 text-sm text-center">
              Configurações salvas com sucesso!
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-medium text-blue-900 mb-2">Dicas de Uso</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Preencha todos os campos para gerar relatórios completos</li>
            <li>• Os dados aparecerão no cabeçalho dos relatórios PDF</li>
            <li>• Você pode alterar as configurações a qualquer momento</li>
            <li>• As informações ficam salvas no dispositivo mesmo offline</li>
          </ul>
        </div>
      </div>
    </div>
  );
};