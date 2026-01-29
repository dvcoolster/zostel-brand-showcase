import React, { useState, useMemo } from 'react';
import {
  allIcons,
  iconCategories,
  iconMeta,
  IconCategory,
  IconName,
  searchIcons,
  iconBackgroundColors,
} from './icons';
import { amenityIconBackgrounds } from './icons/amenities';
import { SearchIcon } from './icons/ui';

interface IconGalleryProps {
  className?: string;
}

const IconGallery: React.FC<IconGalleryProps> = ({ className = '' }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<IconCategory | 'all'>('all');
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  // Filter icons based on search and category
  const filteredIcons = useMemo(() => {
    let icons: IconName[] = [];

    if (activeCategory === 'all') {
      icons = Object.keys(allIcons) as IconName[];
    } else {
      icons = iconCategories[activeCategory] as IconName[];
    }

    if (search) {
      const searchResults = searchIcons(search);
      icons = icons.filter((icon) => searchResults.includes(icon));
    }

    return icons;
  }, [search, activeCategory]);

  // Copy icon code to clipboard
  const copyIconCode = async (iconName: IconName) => {
    const componentName = iconName
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('') + 'Icon';

    const code = `import { ${componentName} } from '@zostel/icons';

// Standard usage
<${componentName} size={24} color="#2b2b2a" />

// With brand-style colored background
<${componentName} size={24} color="#2b2b2a" showBackground backgroundColor="#FFE566" />`;

    await navigator.clipboard.writeText(code);
    setCopiedIcon(iconName);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  // Get category color for icon background
  const getCategoryForIcon = (iconName: IconName): IconCategory => {
    for (const [category, icons] of Object.entries(iconCategories)) {
      if ((icons as readonly string[]).includes(iconName)) {
        return category as IconCategory;
      }
    }
    return 'ui';
  };

  // Get vibrant background color for each icon (brand manual style)
  const getIconBackgroundColor = (iconName: IconName, category: IconCategory): string => {
    // Amenity icons have specific assigned colors from brand manual page 27
    if (category === 'amenities' && iconName in amenityIconBackgrounds) {
      return amenityIconBackgrounds[iconName as keyof typeof amenityIconBackgrounds];
    }

    // For other categories, use rotating colors from their palette
    const categoryColors = iconMeta[category].bgColors || [iconMeta[category].color];
    const iconIndex = (iconCategories[category] as readonly string[]).indexOf(iconName);
    return categoryColors[iconIndex % categoryColors.length];
  };

  return (
    <div className={className}>
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <SearchIcon
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zostel-grey/50"
          />
          <input
            type="text"
            placeholder="Search icons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-zostel-beige focus:border-zostel-orange focus:outline-none transition-colors"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
              activeCategory === 'all'
                ? 'bg-zostel-grey text-white'
                : 'bg-zostel-beige text-zostel-grey hover:bg-zostel-grey/20'
            }`}
          >
            All ({Object.keys(allIcons).length})
          </button>
          {(Object.keys(iconMeta) as IconCategory[]).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === category
                  ? 'text-white'
                  : 'bg-zostel-beige text-zostel-grey hover:opacity-80'
              }`}
              style={{
                backgroundColor:
                  activeCategory === category
                    ? iconMeta[category].color
                    : undefined,
              }}
            >
              {iconMeta[category].label} ({iconMeta[category].count})
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-zostel-grey/60 mb-6">
        Showing {filteredIcons.length} icon{filteredIcons.length !== 1 ? 's' : ''}
      </p>

      {/* Icon Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredIcons.map((iconName) => {
          const IconComponent = allIcons[iconName];
          const category = getCategoryForIcon(iconName);
          const isCopied = copiedIcon === iconName;
          const bgColor = getIconBackgroundColor(iconName, category);

          return (
            <button
              key={iconName}
              onClick={() => copyIconCode(iconName)}
              className="group relative bg-white rounded-xl p-4 border-2 border-transparent hover:border-zostel-orange transition-all zostel-hover-lift"
            >
              {/* Icon on colored circular background (brand manual style) */}
              <div className="flex items-center justify-center h-20 mb-3">
                <div
                  className="flex items-center justify-center rounded-full transition-transform group-hover:scale-110"
                  style={{
                    width: 56,
                    height: 56,
                    backgroundColor: bgColor,
                  }}
                >
                  <IconComponent
                    size={28}
                    color="#2b2b2a"
                    strokeWidth={2}
                  />
                </div>
              </div>

              {/* Name */}
              <p className="text-xs text-zostel-grey/70 text-center truncate">
                {iconName}
              </p>

              {/* Copy overlay */}
              <div
                className={`absolute inset-0 flex items-center justify-center rounded-xl bg-zostel-orange text-white font-bold text-sm transition-opacity ${
                  isCopied ? 'opacity-100' : 'opacity-0 group-hover:opacity-90'
                }`}
              >
                {isCopied ? 'Copied!' : 'Click to copy'}
              </div>
            </button>
          );
        })}
      </div>

      {/* No results */}
      {filteredIcons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-zostel-grey/60">
            No icons found matching "{search}"
          </p>
        </div>
      )}

      {/* Usage instructions */}
      <div className="mt-12 bg-zostel-grey text-white rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-4">Usage</h3>
        <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`// Import individual icons
import { MountainsIcon, TentIcon, WifiIcon } from './components/icons';
import { iconBackgroundColors } from './components/icons';

// Standard dark icon
<MountainsIcon size={24} color="#2b2b2a" />

// With brand-style colored circular background (per brand manual)
<WifiIcon
  size={24}
  color="#2b2b2a"
  showBackground
  backgroundColor="#CC99DD"
/>

// Using preset background colors
<TentIcon
  size={32}
  color="#2b2b2a"
  showBackground
  backgroundColor={iconBackgroundColors.green}
/>`}</code>
        </pre>
      </div>
    </div>
  );
};

export default IconGallery;
