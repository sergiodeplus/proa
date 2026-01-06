import Dexie from 'dexie';

export const db = new Dexie('EloLetradoDB');

db.version(1).stores({
  students: '++id, name, created_at',
  assessments: '++id, studentId, date, level, notes, photo',
  settings: 'id'
});

export const saveAssessment = async (assessment) => {
  try {
    const id = await db.assessments.add({
      ...assessment,
      date: new Date().toISOString()
    });
    return id;
  } catch (error) {
    console.error('Erro ao salvar avaliação:', error);
    throw error;
  }
};

export const saveSettings = async (settings) => {
  try {
    await db.settings.put({
      id: 1,
      global_config: settings
    });
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    throw error;
  }
};

export const getSettings = async () => {
  try {
    const settings = await db.settings.get(1);
    return settings?.global_config || null;
  } catch (error) {
    console.error('Erro ao buscar configurações:', error);
    return null;
  }
};