# PROA - Prática de Orientação na Alfabetização

Uma Progressive Web App (PWA) completa para auxiliar professores no diagnóstico da psicogênese da língua escrita e sugerir intervenções didáticas práticas.

## 🎯 Objetivo

O PROA foi desenvolvido para auxiliar professores no diagnóstico da psicogênese da língua escrita, baseado nas obras de Emilia Ferreiro, Ana Teberosky e Magda Soares, e sugerir intervenções didáticas práticas fundamentadas em Amália Simonetti.

## 🏗️ Stack Tecnológico

- **Framework**: React (Vite)
- **Estilização**: Tailwind CSS
- **Ícones**: Lucide React
- **Banco de Dados**: Dexie.js (IndexedDB)
- **Geração de PDF**: jsPDF
- **PWA**: vite-plugin-pwa

## 📱 Funcionalidades

### 🎓 Base Pedagógica
- **10 Níveis da Psicogênese**: Pré-Silábico a Alfabético Ortográfico
- **Árvore de Decisão**: Fluxo não-linear para diagnóstico preciso
- **Intervenções Didáticas**: Sugestões práticas para cada nível
- **Referências Bibliográficas**: Ferreiro/Teberosky, Magda Soares, Amália Simonetti

### 💾 Banco de Dados Offline
- **Alunos**: Cadastro e gerenciamento de estudantes
- **Avaliações**: Registro completo com fotos e observações
- **Configurações**: Dados institucionais (escola, professor, turma)
- **Backup/Importação**: Exportação e importação de dados em JSON

### 📊 Relatórios
- **Portfólio Completo**: Timeline das avaliações com filtro temporal
- **PDF Profissional**: Relatórios formatados para impressão
- **Fotos Incorporadas**: Anexo de atividades avaliativas
- **Referências Bibliográficas**: Citação automática em relatórios

### 📲 PWA Features
- **Offline-First**: Funciona completamente sem internet
- **Instalação**: Pode ser instalado no celular/tablet
- **Responsivo**: Otimizado para dispositivos móveis
- **Sync Automático**: Sincronização quando online

## 🚀 Instalação Local

```bash
# Clonar repositório
git clone https://github.com/sergiodeplus/proa.git
cd proa

# Instalar dependências
npm install

# Iniciar desenvolvimento
npm run dev

# Build para produção
npm run build

# Servir produção local
npm run serve
```

## 📱 Como Usar

### 1. Configuração Inicial
- Acesse o menu Configurações (⚙️)
- Preencha dados da escola, professor e turma
- Salve para usar nos relatórios

### 2. Cadastro de Alunos
- Na tela inicial, adicione novos alunos
- Use a busca para localizar alunos existentes
- Acesse o portfólio de cada aluno

### 3. Avaliação
- Selecione um aluno e inicie nova avaliação
- Responda às perguntas da árvore de decisão
- Adicione fotos e observações da atividade
- Salve a avaliação automaticamente

### 4. Relatórios
- Acesse o portfólio do aluno
- Filtre por período desejado
- Gere PDF completo com todas as avaliações
- Exporte/Importe dados para backup

## 🎓 Níveis da Psicogênese

### Pré-Silábico
- **Indiferenciado**: Não diferencia desenho de escrita
- **Realismo Nominal**: Usa critérios de realismo nominal  
- **Repertório Fixo**: Usa repertório fixo de grafias
- **Com Variação**: Inicia variação na escrita

### Silábico
- **Sem Valor**: Escrita silábica sem valor sonoro
- **Valor (Vogais)**: Silábico com valor nas vogais
- **Valor (Consoantes)**: Silábico com valor em consoantes

### Transição
- **Silábico-Alfabético**: Transição entre sistemas

### Alfabético
- **Fonético**: Escrita alfabética fonética
- **Ortográfico**: Escrita com convenções ortográficas

## 📊 Estrutura do Projeto

```
proa/
├── src/
│   ├── components/
│   │   ├── StudentList.jsx      # Lista de alunos
│   │   ├── SettingsView.jsx     # Configurações
│   │   ├── AssessmentWizard.jsx  # Avaliação
│   │   └── Portfolio.jsx        # Portfólio e PDF
│   ├── App.jsx                  # Componente principal
│   ├── main.jsx                 # Entry point
│   └── database.js              # Dexie.js config
├── public/
│   ├── ícones PWA
│   └── sw.js                   # Service Worker
├── vite.config.js              # Configuração PWA
└── package.json
```

## 🔧 Desenvolvimento

### Variáveis de Ambiente
O projeto não requer variáveis de ambiente para funcionar.

### Scripts Disponíveis
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview do build
- `npm run serve` - Servir build localmente

## 📱 Deploy

O projeto está pronto para deploy em qualquer plataforma estática:

- **Vercel**, **Netlify**, **GitHub Pages**
- Requer HTTPS para funcionamento completo da PWA
- Configuração automática via Vite PWA plugin

## 📚 Referências Bibliográficas

- FERREIRO, Emilia; TEBEROSKY, Ana. **Psicogênese da Língua Escrita**. Artmed, 1985.
- SOARES, Magda. **Alfabetização e Letramento**. Contexto, 2003.  
- SIMONETTI, Amália. **Proposta Didática para Alfabetizar Letrando**. 2020.

## 📄 Licença

MIT License - livre para uso educacional e comercial.

## 👨‍🏫 Autor

Desenvolvido por Prof. Sérgio - "Da sala de aula para a sala de aula..."