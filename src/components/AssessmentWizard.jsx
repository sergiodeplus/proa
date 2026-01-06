import React, { useState } from 'react';
import { saveAssessment } from '../database';
import { 
  ArrowLeft, 
  Camera, 
  FileText, 
  CheckCircle,
  AlertCircle,
  User
} from 'lucide-react';

export const AssessmentWizard = ({ student, levels, onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState('diferencia');
  const [responses, setResponses] = useState({});
  const [notes, setNotes] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState(null);

  const handleResponse = (question, answer) => {
    setResponses(prev => ({ ...prev, [question]: answer }));
    goToNextStep(question, answer);
  };

  const goToNextStep = (question, answer) => {
    switch (question) {
      case 'diferencia':
        if (answer === 'nao') {
          setResult('ps-indiferenciado');
          setCurrentStep('result');
        } else {
          setCurrentStep('leitura');
        }
        break;
        
      case 'leitura':
        if (answer === 'global') {
          setCurrentStep('presilabico');
        } else {
          setCurrentStep('valorSonoro');
        }
        break;
        
      case 'presilabico':
        if (answer === 'realismo') {
          setResult('ps-realismo-nominal');
        } else if (answer === 'fixo') {
          setResult('ps-repertorio-fixo');
        } else {
          setResult('ps-variacao');
        }
        setCurrentStep('result');
        break;
        
      case 'valorSonoro':
        if (answer === 'nao') {
          setResult('silabico-sem-valor');
          setCurrentStep('result');
        } else {
          setCurrentStep('qualidadeSonora');
        }
        break;
        
      case 'qualidadeSonora':
        if (answer === 'vogais') {
          setResult('silabico-valor-vogal');
        } else if (answer === 'consoantes') {
          setResult('silabico-valor-consoante');
        } else if (answer === 'transicao') {
          setResult('silabico-alfabetico');
        } else {
          setCurrentStep('alfabetico');
        }
        if (answer !== 'transicao') {
          setCurrentStep('result');
        }
        break;
        
      case 'alfabetico':
        if (answer === 'fonetico') {
          setResult('alfabetico-fonetico');
        } else {
          setResult('alfabetico-ortografico');
        }
        setCurrentStep('result');
        break;
    }
  };

  const handlePhotoCapture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target.result;
        setPhoto(base64);
        setPhotoPreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAssessment = async () => {
    if (!result) return;
    
    setSaving(true);
    try {
      await saveAssessment({
        studentId: student.id,
        level: result,
        notes: notes,
        photo: photo,
        responses: responses
      });
      onComplete();
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error);
    } finally {
      setSaving(false);
    }
  };

  const renderQuestion = () => {
    switch (currentStep) {
      case 'diferencia':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              O aluno diferencia desenho de escrita?
            </h3>
            <p className="text-sm text-gray-600">
              Observe se o aluno compreende que escrita serve para ler e desenho serve para outra coisa.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('diferencia', 'sim')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Sim</div>
                <div className="text-sm text-gray-600">Compreende a diferença entre desenho e escrita</div>
              </button>
              <button
                onClick={() => handleResponse('diferencia', 'nao')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Não</div>
                <div className="text-sm text-gray-600">Ainda não diferencia desenho de escrita</div>
              </button>
            </div>
          </div>
        );

      case 'leitura':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Como o aluno lê/escreve?
            </h3>
            <p className="text-sm text-gray-600">
              Analise a forma como o aluno aborda a escrita durante as atividades.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('leitura', 'segmentada')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Leitura Segmentada</div>
                <div className="text-sm text-gray-600">Faz correspondência entre partes da escrita e da fala</div>
              </button>
              <button
                onClick={() => handleResponse('leitura', 'global')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Leitura Global</div>
                <div className="text-sm text-gray-600">Lê a palavra como um todo, sem segmentação</div>
              </button>
            </div>
          </div>
        );

      case 'presilabico':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Qual característica pré-silábica?
            </h3>
            <p className="text-sm text-gray-600">
              Identifique o critério utilizado pelo aluno na escrita.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('presilabico', 'realismo')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Realismo Nominal</div>
                <div className="text-sm text-gray-600">Palavras maiores exigem mais letras para escrever</div>
              </button>
              <button
                onClick={() => handleResponse('presilabico', 'fixo')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Repertório Fixo</div>
                <div className="text-sm text-gray-600">Usa as mesmas grafias para diferentes palavras</div>
              </button>
              <button
                onClick={() => handleResponse('presilabico', 'variacao')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Com Variação</div>
                <div className="text-sm text-gray-600">Inicia a variar as grafias entre palavras</div>
              </button>
            </div>
          </div>
        );

      case 'valorSonoro':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Tem valor sonoro convencional?
            </h3>
            <p className="text-sm text-gray-600">
              Verifique se o aluno atribui valor sonoro às letras.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('valorSonoro', 'sim')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Sim</div>
                <div className="text-sm text-gray-600">Faz correspondência entre letras e sons</div>
              </button>
              <button
                onClick={() => handleResponse('valorSonoro', 'nao')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Não</div>
                <div className="text-sm text-gray-600">Ainda não atribui valor sonoro às letras</div>
              </button>
            </div>
          </div>
        );

      case 'qualidadeSonora':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Qual a qualidade do valor sonoro?
            </h3>
            <p className="text-sm text-gray-600">
              Analise a consistência e qualidade da correspondência fonográfica.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('qualidadeSonora', 'vogais')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Apenas Vogais</div>
                <div className="text-sm text-gray-600">Representa corretamente apenas os sons vocálicos</div>
              </button>
              <button
                onClick={() => handleResponse('qualidadeSonora', 'consoantes')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Vogais + Consoantes</div>
                <div className="text-sm text-gray-600">Representa vogais e algumas consoantes</div>
              </button>
              <button
                onClick={() => handleResponse('qualidadeSonora', 'transicao')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Em Transição</div>
                <div className="text-sm text-gray-600">Entre silábico e alfabético, com hipossegmentação</div>
              </button>
              <button
                onClick={() => handleResponse('qualidadeSonora', 'completo')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Completo</div>
                <div className="text-sm text-gray-600">Correspondência completa, mas faltam convenções</div>
              </button>
            </div>
          </div>
        );

      case 'alfabetico':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Nível alfabético: fonético ou ortográfico?
            </h3>
            <p className="text-sm text-gray-600">
              Verifique se a escrita segue as convenções ortográficas.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleResponse('alfabetico', 'fonetico')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Fonético</div>
                <div className="text-sm text-gray-600">Escreve como fala, sem convenções ortográficas</div>
              </button>
              <button
                onClick={() => handleResponse('alfabetico', 'ortografico')}
                className="w-full p-4 text-left bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="font-medium">Ortográfico</div>
                <div className="text-sm text-gray-600">Usa convenções ortográficas corretamente</div>
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderResult = () => {
    if (!result || !levels[result]) return null;
    
    const level = levels[result];
    
    return (
      <div className="space-y-6">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Avaliação Concluída</h3>
          <p className="text-gray-600">Nível identificado: {student.name}</p>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2">{level.name}</h4>
          <p className="text-blue-700 text-sm mb-3">{level.description}</p>
          <div className="bg-white p-3 rounded border border-blue-300">
            <p className="text-sm font-medium text-blue-900 mb-1">Sugestão de Intervenção:</p>
            <p className="text-sm text-blue-700">{level.intervention}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FileText className="inline w-4 h-4 mr-1" />
              Observações (opcional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Registre observações importantes sobre a avaliação..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Camera className="inline w-4 h-4 mr-1" />
              Foto da Atividade (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoCapture}
              className="hidden"
              id="photo-input"
            />
            <label
              htmlFor="photo-input"
              className="block w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 cursor-pointer text-center"
            >
              {photoPreview ? (
                <img src={photoPreview} alt="Preview" className="max-h-48 mx-auto rounded" />
              ) : (
                <div className="text-gray-500">
                  <Camera className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">Clique para tirar ou selecionar uma foto</p>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="flex space-x-3 pt-4 border-t">
          <button
            onClick={handleSaveAssessment}
            disabled={saving}
            className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Salvar Avaliação</span>
              </>
            )}
          </button>
          <button
            onClick={() => {
              setCurrentStep('diferencia');
              setResult(null);
              setResponses({});
              setNotes('');
              setPhoto(null);
              setPhotoPreview('');
            }}
            className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Refazer
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="pb-40">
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
              <h1 className="text-xl font-bold">Avaliação</h1>
              <p className="text-xs opacity-90">Aluno: {student.name}</p>
            </div>
          </div>
          <div className="bg-blue-500 px-3 py-1 rounded-full text-sm">
            {currentStep === 'result' ? 'Resultado' : 'Passo 1 de 6'}
          </div>
        </div>
      </div>

      <div className="p-4">
        {currentStep === 'result' ? (
          renderResult()
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            {renderQuestion()}
          </div>
        )}
      </div>

      {currentStep !== 'result' && (
        <div className="px-4 pb-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Progresso da Avaliação</span>
            <span>Passo {currentStep === 'diferencia' ? 1 : 
                      currentStep === 'leitura' ? 2 :
                      currentStep === 'presilabico' ? 3 :
                      currentStep === 'valorSonoro' ? 4 :
                      currentStep === 'qualidadeSonora' ? 5 : 6} de 6</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${(currentStep === 'diferencia' ? 1 :
                         currentStep === 'leitura' ? 2 :
                         currentStep === 'presilabico' ? 3 :
                         currentStep === 'valorSonoro' ? 4 :
                         currentStep === 'qualidadeSonora' ? 5 : 6) * 16.67}%` 
              }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};