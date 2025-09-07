import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building2 } from 'lucide-react';

interface College {
  id: string;
  name: string;
  code: string;
}

interface CollegeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const CollegeSelector: React.FC<CollegeSelectorProps> = ({
  value,
  onChange,
  placeholder = "All Colleges",
  className = "",
}) => {
  const colleges: College[] = [
    { id: 'all', name: 'All Colleges', code: '' },
    { id: '1', name: 'MIT College of Engineering', code: 'MIT001' },
    { id: '2', name: 'Delhi Technical University', code: 'DTU002' },
    { id: '3', name: 'Chennai Institute of Technology', code: 'CIT003' },
    { id: '4', name: 'Bangalore University', code: 'BU004' },
    { id: '5', name: 'Pune Institute of Technology', code: 'PIT005' },
  ];

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={className}>
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder={placeholder} />
        </div>
      </SelectTrigger>
      <SelectContent>
        {colleges.map((college) => (
          <SelectItem key={college.id} value={college.id}>
            <div className="flex items-center justify-between w-full">
              <span>{college.name}</span>
              {college.code && (
                <span className="text-muted-foreground text-sm ml-2">
                  {college.code}
                </span>
              )}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CollegeSelector;