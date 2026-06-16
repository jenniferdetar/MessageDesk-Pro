'use client';

import { MessageTemplate } from './types';

const CATEGORY_COLORS: Record<string, string> = {
  Marketing: 'bg-purple-100 text-purple-700',
  Support: 'bg-blue-100 text-blue-700',
  Sales: 'bg-green-100 text-green-700',
  Onboarding: 'bg-yellow-100 text-yellow-700',
  Reminders: 'bg-orange-100 text-orange-700',
  General: 'bg-gray-100 text-gray-700',
};

interface TemplateCardProps {
  template: MessageTemplate;
  onEdit: (template: MessageTemplate) => void;
  onDelete: (id: string) => void;
  onCopy: (content: string) => void;
}

export function TemplateCard({ template, onEdit, onDelete, onCopy }: TemplateCardProps) {
  const charCount = template.content.length;
  const smsSegments = Math.ceil(charCount / 160);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">{template.name}</h3>
        <span
          className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[template.category]}`}
        >
          {template.category}
        </span>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{template.content}</p>

      {template.variables.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {template.variables.map((v) => (
            <span
              key={v}
              className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-mono"
            >
              {`{{${v}}}`}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100">
        <span>
          {charCount} chars · {smsSegments} SMS segment{smsSegments !== 1 ? 's' : ''}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onCopy(template.content)}
            className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
            title="Copy content"
          >
            <CopyIcon />
          </button>
          <button
            onClick={() => onEdit(template)}
            className="p-1.5 rounded hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 transition-colors"
            title="Edit template"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onDelete(template.id)}
            className="p-1.5 rounded hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
            title="Delete template"
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function CopyIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}
