import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Filter, ChevronDown } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
  value: string;
}

interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
}

interface FilterDropdownProps {
  filters: FilterGroup[];
  selectedFilters: Record<string, string[]>;
  onFilterChange: (groupId: string, optionValue: string, checked: boolean) => void;
  onClearFilters: () => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  filters,
  selectedFilters,
  onFilterChange,
  onClearFilters,
}) => {
  const hasActiveFilters = Object.values(selectedFilters).some(values => values.length > 0);
  const activeFilterCount = Object.values(selectedFilters).reduce(
    (count, values) => count + values.length, 
    0
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filter
          {hasActiveFilters && (
            <span className="ml-1 rounded-full bg-primary text-primary-foreground text-xs px-1.5 py-0.5">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex items-center justify-between">
          Filters
          {hasActiveFilters && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClearFilters}
              className="h-auto p-1 text-xs"
            >
              Clear All
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {filters.map((group, groupIndex) => (
          <div key={group.id}>
            <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
              {group.label}
            </DropdownMenuLabel>
            {group.options.map((option) => (
              <DropdownMenuCheckboxItem
                key={option.id}
                checked={selectedFilters[group.id]?.includes(option.value) || false}
                onCheckedChange={(checked) => 
                  onFilterChange(group.id, option.value, checked)
                }
              >
                {option.label}
              </DropdownMenuCheckboxItem>
            ))}
            {groupIndex < filters.length - 1 && <DropdownMenuSeparator />}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FilterDropdown;