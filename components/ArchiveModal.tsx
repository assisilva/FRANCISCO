
import React from 'react';
import { Archive, AlertTriangle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  salesCount: number;
}

export const ArchiveModal: React.FC<Props> = ({ isOpen, onClose, onConfirm, salesCount }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-800 animate-in zoom-in duration-200">
        <div className="p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mb-4 border border-amber-500/20">
            <Archive className="w-8 h-8 text-amber-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-100 mb-2">Fechar Mês e Arquivar?</h3>
          <p className="text-slate-500 text-sm mb-6">
            Esta ação irá arquivar os <span className="font-bold text-amber-400">{salesCount}</span> registros atuais e zerar o painel para o novo mês.
          </p>
          <div className="bg-slate-800/50 p-3 rounded-lg text-left text-xs text-slate-500 flex items-start gap-2 border border-slate-800 mb-6">
            <AlertTriangle className="w-6 h-4 text-amber-500 mt-0.5 flex-shrink-0"/>
            <span>Os dados serão salvos em um histórico, mas esta ação não pode ser desfeita. Prossiga com cautela.</span>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl transition-all uppercase text-xs tracking-widest border border-slate-700"
            >
              Cancelar
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-lg shadow-amber-600/20 transition-all uppercase text-xs tracking-widest"
            >
              Confirmar e Zerar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
