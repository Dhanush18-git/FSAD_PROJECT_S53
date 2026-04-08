import { useRef } from 'react';
import { HiCloudUpload, HiX } from 'react-icons/hi';

export default function FileUpload({ file, onChange, accept = '.pdf,.jpg,.jpeg,.png,.gif,.webp', label = 'Upload Certificate' }) {
  const inputRef = useRef(null);

  return (
    <div>
      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1">{label}</label>
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-dark-200 dark:border-dark-600 rounded-xl p-6 text-center cursor-pointer hover:border-primary-400 dark:hover:border-primary-500 transition-colors"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={(e) => onChange(e.target.files[0])}
          className="hidden"
        />
        {file ? (
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm text-dark-600 dark:text-dark-300 truncate max-w-xs">{file.name}</span>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
              className="text-red-500 hover:text-red-700"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <HiCloudUpload className="w-10 h-10 text-dark-300 dark:text-dark-500" />
            <p className="text-sm text-dark-500 dark:text-dark-400">Click to upload or drag and drop</p>
            <p className="text-xs text-dark-400 dark:text-dark-500">PDF, PNG, JPG up to 10MB</p>
          </div>
        )}
      </div>
    </div>
  );
}
