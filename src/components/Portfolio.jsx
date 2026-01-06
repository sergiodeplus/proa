import React, { useState, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import { 
  ArrowLeft, 
  Download, 
  Calendar, 
  FileText, 
  User,
  Filter,
  Camera
} from 'lucide-react';

export const Portfolio = ({ student, settings, levels, assessments, onBack }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [generatingPDF, setGeneratingPDF] = useState(false);

  const filteredAssessments = useMemo(() => {
    let filtered = [...assessments].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (startDate) {
      filtered = filtered.filter(a => new Date(a.date) >= new Date(startDate));
    }
    
    if (endDate) {
      filtered = filtered.filter(a => new Date(a.date) <= new Date(endDate));
    }
    
    return filtered;
  }, [assessments, startDate, endDate]);

  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const generatePDF = async () => {
    setGeneratingPDF(true);
    
    try {
      const pdf = new jsPDF();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;
      const lineHeight = 7;
      const margin = 20;

      pdf.setFont('helvetica');

      // Cabeçalho institucional
      if (settings) {
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text(settings.school || 'Escola', pageWidth / 2, yPosition, { align: 'center' });
        yPosition += lineHeight;
        
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Professor(a): ${settings.teacher || ''}`, pageWidth / 2, yPosition, { align: 'center' });
        yPosition += lineHeight;
        
        if (settings.class) {
          pdf.text(`Turma: ${settings.class}`, pageWidth / 2, yPosition, { align: 'center' });
          yPosition += lineHeight;
        }
        
        if (settings.unit) {
          pdf.text(`Unidade: ${settings.unit}`, pageWidth / 2, yPosition, { align: 'center' });
          yPosition += lineHeight;
        }
      }

      yPosition += 10;

      // Dados do aluno e período
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Relatório de Portfólio', margin, yPosition);
      yPosition += lineHeight;

      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Aluno(a): ${student.name}`, margin, yPosition);
      yPosition += lineHeight;
      
      const periodText = startDate || endDate 
        ? `Período: ${startDate ? formatDate(startDate) : 'Início'} até ${endDate ? formatDate(endDate) : 'Hoje'}`
        : `Período: Todas as avaliações`;
      pdf.text(periodText, margin, yPosition);
      yPosition += lineHeight;
      
      pdf.text(`Data do Relatório: ${formatDate(new Date().toISOString())}`, margin, yPosition);
      yPosition += 15;

      // Avaliações
      if (filteredAssessments.length === 0) {
        pdf.setFontSize(12);
        pdf.text('Nenhuma avaliação encontrada no período selecionado.', margin, yPosition);
      } else {
        for (let i = 0; i < filteredAssessments.length; i++) {
          const assessment = filteredAssessments[i];
          const level = levels[assessment.level];
          
          // Verifica se precisa de nova página
          if (yPosition > pageHeight - 80) {
            pdf.addPage();
            yPosition = 20;
          }
          
          // Cabeçalho da avaliação
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`${formatDate(assessment.date)} - ${level?.name || assessment.level}`, margin, yPosition);
          yPosition += lineHeight + 3;
          
          // Descrição do nível
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          const descriptionLines = pdf.splitTextToSize(level?.description || '', pageWidth - margin * 2);
          descriptionLines.forEach(line => {
            pdf.text(line, margin, yPosition);
            yPosition += lineHeight;
          });
          
          // Intervenção
          yPosition += 3;
          pdf.setFont('helvetica', 'bold');
          pdf.text('Sugestão de Intervenção:', margin, yPosition);
          yPosition += lineHeight;
          
          pdf.setFont('helvetica', 'normal');
          const interventionLines = pdf.splitTextToSize(level?.intervention || '', pageWidth - margin * 2);
          interventionLines.forEach(line => {
            pdf.text(line, margin, yPosition);
            yPosition += lineHeight;
          });
          
          // Observações
          if (assessment.notes) {
            yPosition += 3;
            pdf.setFont('helvetica', 'bold');
            pdf.text('Observações:', margin, yPosition);
            yPosition += lineHeight;
            
            pdf.setFont('helvetica', 'normal');
            const notesLines = pdf.splitTextToSize(assessment.notes, pageWidth - margin * 2);
            notesLines.forEach(line => {
              pdf.text(line, margin, yPosition);
              yPosition += lineHeight;
            });
          }
          
          // Foto (se houver)
          if (assessment.photo) {
            try {
              yPosition += 5;
              if (yPosition > pageHeight - 60) {
                pdf.addPage();
                yPosition = 20;
              }
              
              pdf.setFont('helvetica', 'bold');
              pdf.text('Registro Fotográfico:', margin, yPosition);
              yPosition += lineHeight;
              
              const imgWidth = 60;
              const imgHeight = 40;
              pdf.addImage(assessment.photo, 'JPEG', margin, yPosition, imgWidth, imgHeight);
              yPosition += imgHeight + 10;
            } catch (error) {
              console.error('Erro ao adicionar imagem:', error);
            }
          }
          
          yPosition += 10;
          
          // Linha separadora
          if (i < filteredAssessments.length - 1) {
            pdf.setDrawColor(200, 200, 200);
            pdf.line(margin, yPosition, pageWidth - margin, yPosition);
            yPosition += 10;
          }
        }
      }

      // Rodapé com referências
      pdf.addPage();
      yPosition = pageHeight - 40;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'italic');
      pdf.text('Referências Bibliográficas:', margin, yPosition);
      yPosition += lineHeight;
      pdf.text('• FERREIRO, Emilia; TEBEROSKY, Ana. Psicogênese da Língua Escrita. Artmed, 1985.', margin, yPosition);
      yPosition += lineHeight;
      pdf.text('• SOARES, Magda. Alfabetização e Letramento. Contexto, 2003.', margin, yPosition);
      yPosition += lineHeight;
      pdf.text('• SIMONETTI, Amália. Proposta Didática para Alfabetizar Letrando. 2020.', margin, yPosition);

      // Salvar PDF
      const fileName = `portfolio-${student.name.replace(/\s+/g, '-')}-${formatDate(new Date().toISOString())}.pdf`;
      pdf.save(fileName);
      
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setGeneratingPDF(false);
    }
  };

  return (
    <div className="pb-40">
      {/* Cabeçalho */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Portfólio</h1>
              <p className="text-xs opacity-90">{student.name}</p>
            </div>
          </div>
          <button
            onClick={generatePDF}
            disabled={generatingPDF || filteredAssessments.length === 0}
            className="bg-yellow-500 text-blue-900 px-3 py-1 rounded-lg text-sm font-medium hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
          >
            <Download className="w-4 h-4" />
            <span>{generatingPDF ? 'Gerando...' : 'PDF'}</span>
          </button>
        </div>
        
        {/* Dados institucionais */}
        {settings && (
          <div className="mt-3 text-sm border-t border-blue-500 pt-2">
            <p>{settings.school}</p>
            <p>Prof. {settings.teacher} {settings.class && `- ${settings.class}`}</p>
          </div>
        )}
      </div>

      {/* Filtros */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filtro Temporal</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">De:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Até:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        {(startDate || endDate) && (
          <button
            onClick={clearFilters}
            className="mt-2 text-xs text-blue-600 hover:text-blue-800"
          >
            Limpar filtros
          </button>
        )}
        
        <div className="mt-3 text-xs text-gray-500">
          {filteredAssessments.length} avaliação{filteredAssessments.length !== 1 ? 'ões' : ''} encontradas
        </div>
      </div>

      {/* Lista de avaliações */}
      <div className="p-4">
        {filteredAssessments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-lg">Nenhuma avaliação encontrada</p>
            <p className="text-sm mt-1">
              {startDate || endDate 
                ? 'Tente ajustar o filtro temporal' 
                : 'Este aluno ainda não possui avaliações'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAssessments.map((assessment) => {
              const level = levels[assessment.level];
              
              return (
                <div
                  key={assessment.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                >
                  {/* Cabeçalho da avaliação */}
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 border-b border-blue-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">
                            {formatDate(assessment.date)}
                          </span>
                        </div>
                        <h3 className="font-semibold text-blue-900">
                          {level?.name || assessment.level}
                        </h3>
                      </div>
                    </div>
                  </div>
                  
                  {/* Conteúdo da avaliação */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Descrição:</h4>
                      <p className="text-sm text-gray-600">{level?.description || 'Nível identificado'}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Sugestão de Intervenção:</h4>
                      <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                        <p className="text-sm text-yellow-800">{level?.intervention}</p>
                      </div>
                    </div>
                    
                    {assessment.notes && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-1">Observações:</h4>
                        <p className="text-sm text-gray-600 italic">{assessment.notes}</p>
                      </div>
                    )}
                    
                    {assessment.photo && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Camera className="w-4 h-4 text-gray-600" />
                          <h4 className="text-sm font-medium text-gray-900">Registro Fotográfico:</h4>
                        </div>
                        <img
                          src={assessment.photo}
                          alt="Atividade do aluno"
                          className="max-h-48 rounded-lg border border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => window.open(assessment.photo, '_blank')}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};