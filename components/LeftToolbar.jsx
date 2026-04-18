import React from 'react';
import {
  Activity,
  Bot,
  ClipboardSignature,
  ListTodo,
  MessageSquare,
  MousePointer2,
  Radar,
  Settings,
  Sparkles,
  Users,
  Zap,
  ZoomIn
} from 'lucide-react';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function ToolIcon({ title, active = false, onClick, className = '', children }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={cx(
        'relative group p-2 rounded-xl transition-all duration-200',
        active
          ? 'bg-zinc-100 dark:bg-zinc-800 shadow-sm dark:shadow-[0_0_10px_rgba(255,255,255,0.05)]'
          : 'hover:bg-zinc-100 dark:hover:bg-zinc-900',
        className
      )}
    >
      <span
        className={cx(
          'block transition-opacity duration-200',
          active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
        )}
      >
        {children}
      </span>
    </button>
  );
}

export default function LeftToolbar({ view, setView, onAdd }) {
  const safeSetView = typeof setView === 'function' ? setView : () => {};
  const safeOnAdd = typeof onAdd === 'function' ? onAdd : () => {};

  return (
    <aside className="fixed left-0 top-0 z-40 h-full w-16 border-r border-zinc-200 bg-white/80 backdrop-blur-md transition-colors dark:border-zinc-900 dark:bg-zinc-950/50">
      <div className="flex h-full flex-col items-center py-4">
        <button
          type="button"
          title="FlowKit"
          className="mb-6 h-8 w-8 cursor-pointer rounded-xl border border-zinc-200 bg-zinc-100 shadow-inner shadow-black/5 dark:border-white/5 dark:bg-zinc-800 dark:shadow-white/5"
        >
          <Bot size={18} className="mx-auto text-zinc-600 dark:text-zinc-400" />
        </button>

        <div className="mb-auto flex flex-col gap-4">
          <ToolIcon
            title="Seleccionar"
            active={view === 'canvas'}
            onClick={() => safeSetView('canvas')}
          >
            <MousePointer2 size={20} />
          </ToolIcon>

          <ToolIcon title="Zoom" active={view === 'zoom'} onClick={() => safeSetView('zoom')}>
            <ZoomIn size={20} />
          </ToolIcon>

          <div className="my-1 h-px w-8 bg-zinc-200 dark:bg-zinc-800" />

          <ToolIcon title="Mensaje" onClick={() => safeOnAdd('MENSAJE')}>
            <MessageSquare size={20} className="text-blue-400" />
          </ToolIcon>

          <ToolIcon title="Pregunta IA" onClick={() => safeOnAdd('PREGUNTA_IA')}>
            <Sparkles size={20} className="text-purple-400" />
          </ToolIcon>

          <ToolIcon title="Detección" onClick={() => safeOnAdd('DETECCION')}>
            <Radar size={20} className="text-emerald-400" />
          </ToolIcon>

          <ToolIcon title="Opciones" onClick={() => safeOnAdd('OPCIONES')}>
            <ListTodo size={20} className="text-amber-400" />
          </ToolIcon>

          <ToolIcon title="Captura" onClick={() => safeOnAdd('CAPTURA')}>
            <ClipboardSignature size={20} className="text-rose-400" />
          </ToolIcon>

          <ToolIcon title="Acción" onClick={() => safeOnAdd('ACCION')}>
            <Zap size={20} className="text-cyan-400" />
          </ToolIcon>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <ToolIcon
            title="Analytics"
            active={view === 'heatmap'}
            onClick={() => safeSetView('heatmap')}
            className={view === 'heatmap' ? 'text-amber-500 dark:text-amber-400' : ''}
          >
            <Activity size={20} />
          </ToolIcon>

          <ToolIcon
            title="Monitor"
            active={view === 'sessions'}
            onClick={() => safeSetView('sessions')}
            className={view === 'sessions' ? 'text-emerald-500 dark:text-emerald-400' : ''}
          >
            <Users size={20} />
          </ToolIcon>

          <ToolIcon title="Ajustes" active={view === 'settings'} onClick={() => safeSetView('settings')}>
            <Settings size={20} />
          </ToolIcon>
        </div>
      </div>
    </aside>
  );
}
