import React, { useState, useEffect } from 'react';
import { db } from './database';
import { StudentList } from './components/StudentList';
import { SettingsView } from './components/SettingsView';
import { AssessmentWizard } from './components/AssessmentWizard';
import { Portfolio } from './components/Portfolio';
import { 
  User, 
  Settings, 
  Download, 
  Upload, 
  Anchor, 
  Home, 
  Folder,
  Plus,
  X,
  Check
} from 'lucide-react';

const PSYCHOGENESIS_LEVELS = {
  'ps-indiferenciado': {
    name: 'Pré-Silábico (Indiferenciado)',
    description: 'Não diferencia desenho de escrita',
    intervention: 'Uso de crachás e listas'
  },
  'ps-realismo-nominal': {
    name: 'Pré-Silábico (Realismo Nominal)',
    description: 'Usa critérios de realismo nominal',
    intervention: 'Textos de memória, comparar palavras grandes/pequenas'
  },
  'ps-repertorio-fixo': {
    name: 'Pré-Silábico (Repertório Fixo)',
    description: 'Usa repertório fixo de grafias',
    intervention: 'Alfabeto móvel e bingo de letras'
  },
  'ps-variacao': {
    name: 'Pré-Silábico (Com Variação)',
    description: 'Inicia variação na escrita',
    intervention: 'Consciência fonológica (rimas/aliterações)'
  },
  'silabico-sem-valor': {
    name: 'Silábico (Sem Valor)',
    description: 'Escrita silábica sem valor sonoro convencional',
    intervention: 'Análise de palavras (contar pedacinhos)'
  },
  'silabico-valor-vogal': {
    name: 'Silábico com Valor (Vogais)',
    description: 'Silábico com valor sonoro nas vogais',
    intervention: 'Banco de palavras (comparar PATO/GATO)'
  },
  'silabico-valor-consoante': {
    name: 'Silábico com Valor (Consoantes)',
    description: 'Silábico com valor sonoro em consoantes',
    intervention: 'Cruzadinhas e lacunas'
  },
  'silabico-alfabetico': {
    name: 'Silábico-Alfabético',
    description: 'Transição entre silábico e alfabético',
    intervention: 'Reescrita e ditado interativo'
  },
  'alfabetico-fonetico': {
    name: 'Alfabético (Fonético)',
    description: 'Escrita alfabética fonética',
    intervention: 'Leitura e comparação com escrita convencional'
  },
  'alfabetico-ortografico': {
    name: 'Alfabético (Ortográfico)',
    description: 'Escrita alfabética ortográfica',
    intervention: 'Produção textual e revisão'
  }
};

function App() {
  const [currentView, setCurrentView] = useState('students');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [settings, setSettings] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewStudentForm, setShowNewStudentForm] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');

  useEffect(() => {
    loadData();
    setupPWA();
    
    // Verificar se já está instalado
    const checkIfInstalled = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      const isPWA = window.navigator.standalone === true || isStandalone;
      
      if (isPWA) {
        setShowInstallButton(false);
      }
    };
    
    checkIfInstalled();
  }, []);

  const loadData = async () => {
    try {
      const allStudents = await db.students.toArray();
      const allAssessments = await db.assessments.toArray();
      const appSettings = await db.settings.get(1);
      
      setStudents(allStudents);
      setAssessments(allAssessments);
      setSettings(appSettings?.global_config || null);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const setupPWA = () => {
    // Verificar se está rodando em HTTPS ou localhost
    const isSecureContext = window.isSecureContext || location.hostname === 'localhost';
    
    console.log('PWA Setup - Secure Context:', isSecureContext);
    console.log('PWA Setup - Hostname:', location.hostname);
    console.log('PWA Setup - Protocol:', location.protocol);
    
    // Verificar se já está instalado (multiple display modes)
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const isFullscreen = window.matchMedia('(display-mode: fullscreen)').matches;
    const isMinimalUI = window.matchMedia('(display-mode: minimal-ui)').matches;
    const isInstalled = isStandalone || isFullscreen || isMinimalUI;
    
    console.log('PWA Setup - Modo display:', {
      standalone: isStandalone,
      fullscreen: isFullscreen,
      minimalUI: isMinimalUI,
      installed: isInstalled
    });
    
    // Detectar se foi iniciado da PWA
    const isPWA = window.matchMedia('(display-mode: standalone)').matches || 
                  window.navigator.standalone === true ||
                  document.referrer.includes('android-app://');
    
    console.log('PWA Setup - Iniciado como PWA:', isPWA);
    
    // Service Worker setup
    if ('serviceWorker' in navigator && isSecureContext) {
      navigator.serviceWorker.register('/sw.js').then(registration => {
        console.log('Service Worker registrado com sucesso:', registration.scope);
        
        // Check for updates
        registration.addEventListener('updatefound', () => {
          console.log('Nova versão do Service Worker encontrada');
          const newWorker = registration.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              console.log('Nova versão disponível - recarregando...');
              window.location.reload();
            }
          });
        });
      }).catch(error => {
        console.error('Erro ao registrar Service Worker:', error);
      });
    }
    
    // PWA Install prompt
    if (!isInstalled && isSecureContext) {
      // Escutar evento de instalação nativo
      window.addEventListener('beforeinstallprompt', (e) => {
        console.log('PWA Install Prompt detectado:', e);
        e.preventDefault();
        setInstallPrompt(e);
        setShowInstallButton(true);
        
        // Salvar o prompt para uso posterior
        window.deferredPrompt = e;
      });
      
      // Detectar suporte a instalação
      const supportsInstall = 'beforeinstallprompt' in window;
      console.log('PWA Setup - Suporte a instalação:', supportsInstall);
    }
    
    // Fallback manual mais inteligente
    if (!isInstalled && isSecureContext) {
      setTimeout(() => {
        console.log('PWA Setup - Fallback timeout ativado');
        if (!installPrompt && !showInstallButton) {
          // Verificar diferentes critérios para mostrar botão
          const userEngaged = document.hasFocus();
          const scrolled = window.scrollY > 0;
          const timeOnPage = performance.now() > 2000;
          
          if (userEngaged || scrolled || timeOnPage) {
            console.log('PWA Setup - Mostrando botão de instalação manual');
            setShowInstallButton(true);
          }
        }
      }, 5000);
    }
    
    // Listener para mudança de display mode
    window.addEventListener('appinstalled', () => {
      console.log('PWA instalada com sucesso!');
      setInstallPrompt(null);
      setShowInstallButton(false);
      
      // Mostrar notificação de sucesso
      setTimeout(() => {
        alert('🎉 PROA instalado com sucesso!\n\nEncontre o app na sua tela inicial.');
      }, 1000);
    });
  };

  const handleInstallApp = async () => {
    console.log('PWA Install - Tentando instalar...');
    console.log('PWA Install - InstallPrompt disponível:', !!installPrompt);
    
    // Tentar usar o prompt nativo primeiro
    if (installPrompt) {
      try {
        console.log('PWA Install - Usando prompt nativo');
        const result = await installPrompt.prompt();
        console.log('PWA Install - Resultado:', result);
        
        // Limpar o prompt após uso
        setInstallPrompt(null);
        setShowInstallButton(false);
        window.deferredPrompt = null;
        
        // Verificar resultado
        if (result.outcome === 'accepted') {
          console.log('PWA Install - Instalação aceita');
          // Esperar um pouco antes de mostrar mensagem
          setTimeout(() => {
            alert('🎉 PROA instalado com sucesso!\n\nO app agora aparece na sua tela inicial como um aplicativo nativo.');
          }, 2000);
        } else {
          console.log('PWA Install - Instalação recusada pelo usuário');
          setShowInstallButton(true); // Mostrar botão novamente se recusou
        }
        return;
      } catch (error) {
        console.error('PWA Install - Erro no prompt nativo:', error);
      }
    }
    
    // Fallback para instalação manual
    console.log('PWA Install - Usando fallback manual');
    showManualInstallInstructions();
  };
  
  const showManualInstallInstructions = () => {
    const userAgent = navigator.userAgent;
    let instructions = '';
    
    if (/Android/i.test(userAgent)) {
      instructions = `📱 INSTALAR NO ANDROID (como app nativo):

MÉTODO 1 - Navegador Chrome:
1. Clique no menu ⋮ (três pontos) → "Instalar aplicativo"
2. Confirme "Instalar"
3. O app aparece na sua tela inicial!

MÉTODO 2 - Qualquer navegador:
1. Clique no menu ⋮ → "Adicionar à tela inicial"
2. Nome: PROA
3. Confirme "Adicionar"

✅ Depois de instalado: 
- Abra diretamente da tela inicial
- Funciona offline completamente
- Sem barra de endereço do navegador
- Aparência de app nativo`;
      
    } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
      instructions = `🍎 INSTALAR NO IPHONE/IPAD (como app nativo):

1. Clique no botão de compartilhar ⬆️ (barra inferior)
2. Role para baixo até "Adicionar à Tela de Início"
3. Nome: PROA
4. Confirme "Adicionar"

✅ Depois de instalado:
- Toque no ícone PROA na tela inicial
- Funciona offline
- Acesso rápido como app nativo
- Interface fullscreen`;
      
    } else {
      instructions = `💻 INSTALAR NO DESKTOP (como app nativo):

MÉTODO 1 - Chrome/Edge:
1. Clique no ícone de instalação 🔽 na barra de endereço
2. Clique "Instalar"
3. Confirme o nome: PROA

MÉTODO 2 - Menu:
1. Menu ⋯ → "Instalar PROA como aplicativo"
2. Confirme a instalação

✅ Depois de instalado:
- Acesso pelo Menu Iniciar/Applications
- Funciona offline
- Janela dedicada (sem navegador)
- Atalho na área de trabalho`;
    }
    
    alert(instructions);
  };

  const handleAddStudent = async () => {
    if (newStudentName.trim()) {
      try {
        const id = await db.students.add({
          name: newStudentName.trim(),
          created_at: new Date().toISOString()
        });
        await loadData();
        setNewStudentName('');
        setShowNewStudentForm(false);
      } catch (error) {
        console.error('Erro ao adicionar aluno:', error);
      }
    }
  };

  const handleDeleteStudent = async (studentId) => {
    if (confirm('Tem certeza que deseja excluir este aluno e todas as avaliações?')) {
      try {
        await db.students.delete(studentId);
        await db.assessments.where('studentId').equals(studentId).delete();
        await loadData();
        if (selectedStudent?.id === studentId) {
          setSelectedStudent(null);
          setCurrentView('students');
        }
      } catch (error) {
        console.error('Erro ao excluir aluno:', error);
      }
    }
  };

  const handleExportData = async () => {
    try {
      const allStudents = await db.students.toArray();
      const allAssessments = await db.assessments.toArray();
      const appSettings = await db.settings.get(1);
      
      const exportData = {
        students: allStudents,
        assessments: allAssessments,
        settings: appSettings,
        exportDate: new Date().toISOString()
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `proa-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao exportar dados:', error);
    }
  };

  const handleImportData = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        const text = await file.text();
        const importData = JSON.parse(text);
        
        await db.clear();
        await db.students.bulkAdd(importData.students || []);
        await db.assessments.bulkAdd(importData.assessments || []);
        if (importData.settings) {
          await db.settings.add(importData.settings);
        }
        
        await loadData();
        alert('Dados importados com sucesso!');
      } catch (error) {
        console.error('Erro ao importar dados:', error);
        alert('Erro ao importar dados. Verifique o formato do arquivo.');
      }
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderHeader = () => (
    <header className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <Anchor className="w-8 h-8" />
          <div>
            <h1 className="text-xl font-bold">PROA</h1>
            <p className="text-xs opacity-90">Prática de Orientação na Alfabetização</p>
          </div>
        </div>
        <button
          onClick={() => setCurrentView('settings')}
          className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
      
      {settings && (
        <div className="text-sm opacity-90 border-t border-blue-500 pt-2">
          <p>{settings.school} - Prof. {settings.teacher}</p>
          {settings.class && <p>Turma: {settings.class}</p>}
        </div>
      )}
      
      {showInstallButton && (
        <div className="mt-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-pulse">
          <button
            onClick={handleInstallApp}
            className="w-full hover:from-yellow-300 hover:to-yellow-400 transition-all transform hover:scale-105"
          >
            📱 <span className="font-bold">Instalar Aplicativo</span>
            <span className="block text-xs mt-1 opacity-90">Adicionar à tela inicial do celular</span>
          </button>
        </div>
      )}
    </header>
  );

  const renderFooter = () => (
    <footer className="bg-gray-100 p-4 text-center text-xs text-gray-600 border-t">
      <p className="font-medium">Da sala de aula para a sala de aula...</p>
      <p>Concebido e desenvolvido por Prof. Sérgio</p>
      <p className="mt-2 text-xs">
        Referências: Ferreiro & Teberosky (1985), Magda Soares (2003), Amália Simonetti (2020)
      </p>
    </footer>
  );

  const renderBottomBar = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 flex justify-around z-50">
      <button
        onClick={() => setCurrentView('students')}
        className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm ${
          currentView === 'students' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
        }`}
      >
        <Home className="w-4 h-4" />
        <span>Início</span>
      </button>
      <button
        onClick={() => setCurrentView('portfolio')}
        disabled={!selectedStudent}
        className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm ${
          currentView === 'portfolio' ? 'bg-blue-100 text-blue-600' : 
          !selectedStudent ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        <Folder className="w-4 h-4" />
        <span>Portfólio</span>
      </button>
      <button
        onClick={handleExportData}
        className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm text-gray-600"
      >
        <Download className="w-4 h-4" />
        <span>Exportar</span>
      </button>
      <label className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm text-gray-600 cursor-pointer">
        <Upload className="w-4 h-4" />
        <span>Importar</span>
        <input
          type="file"
          accept=".json"
          onChange={handleImportData}
          className="hidden"
        />
      </label>
    </div>
  );

  const renderStudentList = () => (
    <div className="pb-40">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <input
            type="text"
            placeholder="Buscar aluno..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => setShowNewStudentForm(true)}
            className="ml-2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {showNewStudentForm && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Nome do aluno..."
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddStudent()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                onClick={handleAddStudent}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setShowNewStudentForm(false);
                  setNewStudentName('');
                }}
                className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {filteredStudents.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <User className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Nenhum aluno encontrado</p>
            {students.length === 0 && (
              <p className="text-sm mt-1">Adicione seu primeiro aluno para começar</p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedStudent(student);
                  setCurrentView('assessment');
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User className="w-8 h-8 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">{student.name}</h3>
                      <p className="text-xs text-gray-500">
                        Criado em {new Date(student.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStudent(student);
                        setCurrentView('portfolio');
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Folder className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteStudent(student.id);
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {renderHeader()}
      
      <main className="flex-1">
        {currentView === 'students' && renderStudentList()}
        {currentView === 'settings' && (
          <SettingsView
            settings={settings}
            onSettingsChange={setSettings}
            onBack={() => setCurrentView('students')}
            onSave={loadData}
          />
        )}
        {currentView === 'assessment' && selectedStudent && (
          <AssessmentWizard
            student={selectedStudent}
            levels={PSYCHOGENESIS_LEVELS}
            onComplete={() => {
              loadData();
              setCurrentView('students');
            }}
            onBack={() => setCurrentView('students')}
          />
        )}
        {currentView === 'portfolio' && selectedStudent && (
          <Portfolio
            student={selectedStudent}
            settings={settings}
            levels={PSYCHOGENESIS_LEVELS}
            assessments={assessments.filter(a => a.studentId === selectedStudent.id)}
            onBack={() => setCurrentView('students')}
          />
        )}
      </main>
      
      {renderBottomBar()}
      {renderFooter()}
    </div>
  );
}

export default App;