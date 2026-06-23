import React from 'react';

interface CardProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Card({ title, icon, children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-slate-100 bg-slate-50">
        {icon && <span className="text-lg">{icon}</span>}
        <h2 className="font-semibold text-slate-800 text-sm tracking-wide">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
