
import React, { useState, useRef, useEffect } from 'react';
import { Search, Calendar, Filter, ChevronDown, X } from 'lucide-react';

interface Suggestion {
  id: string;
  label: string;
}

interface FilterField {
  id: string;
  label: string;
  type: 'select' | 'text' | 'date' | 'autosuggest';
  options?: string[];
  suggestions?: Suggestion[];
}

interface FilterBarProps {
  fields: FilterField[];
  onFilterChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ fields, onFilterChange }) => {
  const [filterValues, setFilterValues] = useState<any>({});
  const [activeSuggestions, setActiveSuggestions] = useState<{ [key: string]: Suggestion[] }>({});
  const [showDropdown, setShowDropdown] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (fieldId: string, value: string) => {
    const field = fields.find(f => f.id === fieldId);
    const newValues = { ...filterValues, [fieldId]: value };
    setFilterValues(newValues);
    
    if (field?.type === 'autosuggest' && field.suggestions) {
      const filtered = field.suggestions.filter(s => 
        s.label.toLowerCase().includes(value.toLowerCase())
      );
      setActiveSuggestions({ ...activeSuggestions, [fieldId]: value ? filtered : [] });
      setShowDropdown(fieldId);
    }
    
    onFilterChange(newValues);
  };

  const selectSuggestion = (fieldId: string, suggestion: Suggestion) => {
    const newValues = { ...filterValues, [fieldId]: suggestion.label };
    setFilterValues(newValues);
    setShowDropdown(null);
    onFilterChange(newValues);
  };

  const clearFilters = () => {
    setFilterValues({});
    onFilterChange({});
  };

  return (
    <div className="card border-0 shadow-sm rounded-4 mb-4" ref={containerRef}>
      <div className="card-body p-3">
        <div className="row g-3 align-items-center">
          <div className="col-auto">
            <div className="p-2 bg-light rounded-3 text-primary">
              <Filter size={18} />
            </div>
          </div>
          
          {fields.map((field) => (
            <div key={field.id} className="col-12 col-md-auto" style={{ minWidth: '180px' }}>
              <div className="position-relative">
                {field.type === 'select' ? (
                  <select 
                    className="form-select form-select-sm border-light-subtle rounded-3 bg-light"
                    value={filterValues[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                  >
                    <option value="">{field.label}</option>
                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : field.type === 'date' ? (
                  <div className="input-group input-group-sm">
                    <span className="input-group-text bg-light border-light-subtle"><Calendar size={14} /></span>
                    <input 
                      type="date" 
                      className="form-control border-light-subtle bg-light" 
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="input-group input-group-sm position-relative">
                    <span className="input-group-text bg-light border-light-subtle"><Search size={14} /></span>
                    <input 
                      type="text" 
                      className="form-control border-light-subtle bg-light" 
                      placeholder={field.label}
                      value={filterValues[field.id] || ''}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      onFocus={() => field.type === 'autosuggest' && setShowDropdown(field.id)}
                    />
                    
                    {field.type === 'autosuggest' && showDropdown === field.id && activeSuggestions[field.id]?.length > 0 && (
                      <div className="position-absolute top-100 start-0 w-100 mt-1 bg-white border rounded-3 shadow-lg overflow-hidden z-3">
                        {activeSuggestions[field.id].map(s => (
                          <button
                            key={s.id}
                            className="btn btn-sm w-100 text-start px-3 py-2 border-0 rounded-0 hover-bg-light small"
                            onClick={() => selectSuggestion(field.id, s)}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="col-auto ms-md-auto">
            <button 
              className="btn btn-sm btn-link text-muted text-decoration-none small d-flex align-items-center gap-1"
              onClick={clearFilters}
            >
              <X size={14} /> Clear
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .hover-bg-light:hover { background-color: #f8f9fa; color: #0d6efd; }
      `}</style>
    </div>
  );
};

export default FilterBar;
