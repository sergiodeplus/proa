import React, { useState, useEffect } from 'react';
import { db } from '../database';
import { User, Plus, X, Check, Search, Folder, Trash2 } from 'lucide-react';

export const StudentList = ({ 
  students, 
  assessments, 
  onSelectStudent, 
  onDeleteStudent, 
  onViewPortfolio,
  onRefresh 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewStudentForm, setShowNewStudentForm] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [loading, setLoading] = useState(false);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = async () => {
    if (newStudentName.trim()) {
      setLoading(true);
      try {
        await db.students.add({
          name: newStudentName.trim(),
          created_at: new Date().toISOString()
        });
        await onRefresh();
        setNewStudentName('');
        setShowNewStudentForm(false);
      } catch (error) {
        console.error('Erro ao adicionar aluno:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const getAssessmentCount = (studentId) => {
    return assessments.filter(a => a.studentId === studentId).length;
  };

  const getLastAssessment = (studentId) => {
    const studentAssessments = assessments.filter(a => a.studentId === studentId);
    if (studentAssessments.length === 0) return null;
    return studentAssessments.sort((a, b) => 
      new Date(b.date) - new Date(a.date)
    )[0];
  };

  return (
    <div className="pb-24">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar aluno..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setShowNewStudentForm(true)}
            className="ml-2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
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
                disabled={loading}
                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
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
            <p className="text-lg">
              {searchTerm ? 'Nenhum aluno encontrado' : 'Nenhum aluno cadastrado'}
            </p>
            {!searchTerm && students.length === 0 && (
              <p className="text-sm mt-2">Adicione seu primeiro aluno para começar</p>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredStudents.map((student) => {
              const assessmentCount = getAssessmentCount(student.id);
              const lastAssessment = getLastAssessment(student.id);
              
              return (
                <div
                  key={student.id}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => onSelectStudent(student)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <div className="text-xs text-gray-500 space-y-1">
                          <p>Criado em {new Date(student.created_at).toLocaleDateString('pt-BR')}</p>
                          {assessmentCount > 0 && (
                            <p>{assessmentCount} avaliação{assessmentCount > 1 ? 'ões' : ''}</p>
                          )}
                          {lastAssessment && (
                            <p>Última: {new Date(lastAssessment.date).toLocaleDateString('pt-BR')}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {assessmentCount > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewPortfolio(student);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Ver Portfólio"
                        >
                          <Folder className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('Tem certeza que deseja excluir este aluno e todas as avaliações?')) {
                            onDeleteStudent(student.id);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir Aluno"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        
        {students.length > 0 && (
          <div className="mt-4 text-center text-sm text-gray-500">
            {filteredStudents.length} de {students.length} aluno{students.length > 1 ? 's' : ''}
          </div>
        )}
      </div>
    </div>
  );
};