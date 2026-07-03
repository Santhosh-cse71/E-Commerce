import { Loader, AlertCircle } from 'lucide-react';

export function Loader_Component() {
  return (
    <div className="flex justify-center items-center p-8">
      <Loader className="animate-spin text-blue-600" size={32} />
    </div>
  );
}

export function ErrorMessage({ message, onDismiss }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
      <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
      <div className="flex-1">
        <p className="text-red-800 font-medium">{message}</p>
        {onDismiss && (
          <button onClick={onDismiss} className="text-red-600 hover:text-red-800 text-sm mt-2">
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-12">
      <Icon className="mx-auto text-gray-400 mb-4" size={48} />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      {action && action}
    </div>
  );
}
