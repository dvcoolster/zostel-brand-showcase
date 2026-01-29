import React, { useState } from 'react';

/**
 * SVG Icon Gallery
 * Displays SVG icons from the public folder with copy functionality
 */

interface IconItem {
  name: string;
  path: string;
  category: string;
}

// Define all new icons with their paths
const newIcons: IconItem[] = [
  // World Cities (68 icons)
  { name: 'Tokyo', path: '/icons/cities/tokyo.svg', category: 'cities' },
  { name: 'Paris', path: '/icons/cities/paris.svg', category: 'cities' },
  { name: 'London', path: '/icons/cities/london.svg', category: 'cities' },
  { name: 'New York', path: '/icons/cities/new-york.svg', category: 'cities' },
  { name: 'Sydney', path: '/icons/cities/sydney.svg', category: 'cities' },
  { name: 'Dubai', path: '/icons/cities/dubai.svg', category: 'cities' },
  { name: 'Rome', path: '/icons/cities/rome.svg', category: 'cities' },
  { name: 'Singapore', path: '/icons/cities/singapore.svg', category: 'cities' },
  { name: 'Rio', path: '/icons/cities/rio.svg', category: 'cities' },
  { name: 'Bangkok', path: '/icons/cities/bangkok.svg', category: 'cities' },
  { name: 'Barcelona', path: '/icons/cities/barcelona.svg', category: 'cities' },
  { name: 'Amsterdam', path: '/icons/cities/amsterdam.svg', category: 'cities' },
  { name: 'Cairo', path: '/icons/cities/cairo.svg', category: 'cities' },
  { name: 'Istanbul', path: '/icons/cities/istanbul.svg', category: 'cities' },
  { name: 'Beijing', path: '/icons/cities/beijing.svg', category: 'cities' },
  { name: 'San Francisco', path: '/icons/cities/san-francisco.svg', category: 'cities' },
  { name: 'Bali', path: '/icons/cities/bali.svg', category: 'cities' },
  { name: 'Prague', path: '/icons/cities/prague.svg', category: 'cities' },
  { name: 'Athens', path: '/icons/cities/athens.svg', category: 'cities' },
  { name: 'Seoul', path: '/icons/cities/seoul.svg', category: 'cities' },
  { name: 'Lisbon', path: '/icons/cities/lisbon.svg', category: 'cities' },
  { name: 'Hong Kong', path: '/icons/cities/hong-kong.svg', category: 'cities' },
  { name: 'Vienna', path: '/icons/cities/vienna.svg', category: 'cities' },
  { name: 'Kuala Lumpur', path: '/icons/cities/kuala-lumpur.svg', category: 'cities' },
  { name: 'Marrakech', path: '/icons/cities/marrakech.svg', category: 'cities' },
  { name: 'Cape Town', path: '/icons/cities/cape-town.svg', category: 'cities' },
  { name: 'Hanoi', path: '/icons/cities/hanoi.svg', category: 'cities' },
  { name: 'Kyoto', path: '/icons/cities/kyoto.svg', category: 'cities' },
  { name: 'Budapest', path: '/icons/cities/budapest.svg', category: 'cities' },
  { name: 'Cusco', path: '/icons/cities/cusco.svg', category: 'cities' },
  { name: 'Tokyo Tower', path: '/icons/cities/tokyo-tower.svg', category: 'cities' },
  { name: 'Havana', path: '/icons/cities/havana.svg', category: 'cities' },
  { name: 'Petra', path: '/icons/cities/petra.svg', category: 'cities' },
  { name: 'Santorini', path: '/icons/cities/santorini.svg', category: 'cities' },
  { name: 'Angkor Wat', path: '/icons/cities/angkor-wat.svg', category: 'cities' },
  { name: 'Berlin', path: '/icons/cities/berlin.svg', category: 'cities' },
  { name: 'Moscow', path: '/icons/cities/moscow.svg', category: 'cities' },
  { name: 'Toronto', path: '/icons/cities/toronto.svg', category: 'cities' },
  { name: 'Shanghai', path: '/icons/cities/shanghai.svg', category: 'cities' },
  { name: 'Mexico City', path: '/icons/cities/mexico-city.svg', category: 'cities' },
  { name: 'Buenos Aires', path: '/icons/cities/buenos-aires.svg', category: 'cities' },
  { name: 'Lima', path: '/icons/cities/lima.svg', category: 'cities' },
  { name: 'Copenhagen', path: '/icons/cities/copenhagen.svg', category: 'cities' },
  { name: 'Edinburgh', path: '/icons/cities/edinburgh.svg', category: 'cities' },
  { name: 'Melbourne', path: '/icons/cities/melbourne.svg', category: 'cities' },
  { name: 'Rishikesh', path: '/icons/cities/rishikesh.svg', category: 'cities' },
  { name: 'Manali', path: '/icons/cities/manali.svg', category: 'cities' },
  { name: 'Leh', path: '/icons/cities/leh.svg', category: 'cities' },
  { name: 'Goa', path: '/icons/cities/goa.svg', category: 'cities' },
  { name: 'Hampi', path: '/icons/cities/hampi.svg', category: 'cities' },
  { name: 'Alleppey', path: '/icons/cities/alleppey.svg', category: 'cities' },
  { name: 'Jerusalem', path: '/icons/cities/jerusalem.svg', category: 'cities' },
  { name: 'Tel Aviv', path: '/icons/cities/tel-aviv.svg', category: 'cities' },
  { name: 'Nairobi', path: '/icons/cities/nairobi.svg', category: 'cities' },
  { name: 'Zanzibar', path: '/icons/cities/zanzibar.svg', category: 'cities' },
  { name: 'Queenstown', path: '/icons/cities/queenstown.svg', category: 'cities' },
  { name: 'Fiji', path: '/icons/cities/fiji.svg', category: 'cities' },
  { name: 'Auckland', path: '/icons/cities/auckland.svg', category: 'cities' },
  { name: 'Varanasi', path: '/icons/cities/varanasi.svg', category: 'cities' },
  { name: 'Jaipur', path: '/icons/cities/jaipur.svg', category: 'cities' },
  { name: 'Udaipur', path: '/icons/cities/udaipur.svg', category: 'cities' },
  { name: 'Jaisalmer', path: '/icons/cities/jaisalmer.svg', category: 'cities' },
  { name: 'Darjeeling', path: '/icons/cities/darjeeling.svg', category: 'cities' },
  { name: 'Shimla', path: '/icons/cities/shimla.svg', category: 'cities' },
  { name: 'Kodaikanal', path: '/icons/cities/kodaikanal.svg', category: 'cities' },
  { name: 'Ooty', path: '/icons/cities/ooty.svg', category: 'cities' },
  { name: 'Munnar', path: '/icons/cities/munnar.svg', category: 'cities' },
  { name: 'Coorg', path: '/icons/cities/coorg.svg', category: 'cities' },
  { name: 'Phuket', path: '/icons/cities/phuket.svg', category: 'cities' },
  { name: 'Chiang Mai', path: '/icons/cities/chiang-mai.svg', category: 'cities' },
  { name: 'Siem Reap', path: '/icons/cities/siem-reap.svg', category: 'cities' },
  { name: 'Osaka', path: '/icons/cities/osaka.svg', category: 'cities' },
  { name: 'Manila', path: '/icons/cities/manila.svg', category: 'cities' },
  { name: 'Jakarta', path: '/icons/cities/jakarta.svg', category: 'cities' },
  { name: 'Taipei', path: '/icons/cities/taipei.svg', category: 'cities' },
  { name: 'Stockholm', path: '/icons/cities/stockholm.svg', category: 'cities' },
  { name: 'Oslo', path: '/icons/cities/oslo.svg', category: 'cities' },
  { name: 'Helsinki', path: '/icons/cities/helsinki.svg', category: 'cities' },

  // Travel Vibes (24 icons)
  { name: 'Paragliding', path: '/icons/vibes/paragliding.svg', category: 'vibes' },
  { name: 'Surfing', path: '/icons/vibes/surfing.svg', category: 'vibes' },
  { name: 'Yoga', path: '/icons/vibes/yoga.svg', category: 'vibes' },
  { name: 'Bonfire', path: '/icons/vibes/bonfire.svg', category: 'vibes' },
  { name: 'Party', path: '/icons/vibes/party.svg', category: 'vibes' },
  { name: 'Music', path: '/icons/vibes/music.svg', category: 'vibes' },
  { name: 'Beer', path: '/icons/vibes/beer.svg', category: 'vibes' },
  { name: 'Dancing', path: '/icons/vibes/dancing.svg', category: 'vibes' },
  { name: 'Backpacking', path: '/icons/vibes/backpacking.svg', category: 'vibes' },
  { name: 'Hostel', path: '/icons/vibes/hostel.svg', category: 'vibes' },
  { name: 'Friends', path: '/icons/vibes/friends.svg', category: 'vibes' },
  { name: 'Stargazing', path: '/icons/vibes/stargazing.svg', category: 'vibes' },
  { name: 'Local Market', path: '/icons/vibes/local-market.svg', category: 'vibes' },
  { name: 'Live Music', path: '/icons/vibes/live-music.svg', category: 'vibes' },
  { name: 'Hot Spring', path: '/icons/vibes/hot-spring.svg', category: 'vibes' },
  { name: 'Picnic', path: '/icons/vibes/picnic.svg', category: 'vibes' },
  { name: 'Festival', path: '/icons/vibes/festival.svg', category: 'vibes' },
  { name: 'Sunrise', path: '/icons/vibes/sunrise.svg', category: 'vibes' },
  { name: 'Sunset', path: '/icons/vibes/sunset.svg', category: 'vibes' },
  { name: 'Beach', path: '/icons/vibes/beach.svg', category: 'vibes' },
  { name: 'Temple', path: '/icons/vibes/temple.svg', category: 'vibes' },

  // Transport (12 icons)
  { name: 'Train', path: '/icons/transport/train.svg', category: 'transport' },
  { name: 'Bus', path: '/icons/transport/bus.svg', category: 'transport' },
  { name: 'Bicycle', path: '/icons/transport/bicycle.svg', category: 'transport' },
  { name: 'Scooter', path: '/icons/transport/scooter.svg', category: 'transport' },
  { name: 'Boat', path: '/icons/transport/boat.svg', category: 'transport' },
  { name: 'Tuk Tuk', path: '/icons/transport/tuk-tuk.svg', category: 'transport' },
  { name: 'Kayak', path: '/icons/transport/kayak.svg', category: 'transport' },
  { name: 'Airplane', path: '/icons/transport/airplane.svg', category: 'transport' },
  { name: 'Rickshaw', path: '/icons/transport/rickshaw.svg', category: 'transport' },
  { name: 'Hot Air Balloon', path: '/icons/transport/hot-air-balloon.svg', category: 'transport' },
  { name: 'Ferry', path: '/icons/transport/ferry.svg', category: 'transport' },
  { name: 'Campervan', path: '/icons/transport/campervan.svg', category: 'transport' },

  // Activities (20 icons)
  { name: 'Hiking', path: '/icons/activities/hiking.svg', category: 'activities' },
  { name: 'Photography', path: '/icons/activities/photography.svg', category: 'activities' },
  { name: 'Cooking', path: '/icons/activities/cooking.svg', category: 'activities' },
  { name: 'Diving', path: '/icons/activities/diving.svg', category: 'activities' },
  { name: 'Bird Watching', path: '/icons/activities/bird-watching.svg', category: 'activities' },
  { name: 'Stargazing', path: '/icons/activities/stargazing.svg', category: 'activities' },
  { name: 'Fishing', path: '/icons/activities/fishing.svg', category: 'activities' },
  { name: 'Rafting', path: '/icons/activities/rafting.svg', category: 'activities' },
  { name: 'Rock Climbing', path: '/icons/activities/rock-climbing.svg', category: 'activities' },
  { name: 'Snorkeling', path: '/icons/activities/snorkeling.svg', category: 'activities' },
  { name: 'Camping', path: '/icons/activities/camping.svg', category: 'activities' },
  { name: 'Cooking Class', path: '/icons/activities/cooking-class.svg', category: 'activities' },
  { name: 'Wildlife Safari', path: '/icons/activities/wildlife-safari.svg', category: 'activities' },
  { name: 'Pub Crawl', path: '/icons/activities/pub-crawl.svg', category: 'activities' },
  { name: 'City Tour', path: '/icons/activities/city-tour.svg', category: 'activities' },
  { name: 'Food Tour', path: '/icons/activities/food-tour.svg', category: 'activities' },
  { name: 'Boat Tour', path: '/icons/activities/boat-tour.svg', category: 'activities' },
  { name: 'Cycling Tour', path: '/icons/activities/cycling-tour.svg', category: 'activities' },
  { name: 'Language Exchange', path: '/icons/activities/language-exchange.svg', category: 'activities' },
  { name: 'Trekking', path: '/icons/activities/trekking.svg', category: 'activities' },

  // Accommodation (10 icons)
  { name: 'Dorm Bed', path: '/icons/accommodation/dorm-bed.svg', category: 'accommodation' },
  { name: 'Private Room', path: '/icons/accommodation/private-room.svg', category: 'accommodation' },
  { name: 'Common Room', path: '/icons/accommodation/common-room.svg', category: 'accommodation' },
  { name: 'Rooftop', path: '/icons/accommodation/rooftop.svg', category: 'accommodation' },
  { name: 'Reception', path: '/icons/accommodation/reception.svg', category: 'accommodation' },
  { name: 'Luggage Storage', path: '/icons/accommodation/luggage-storage.svg', category: 'accommodation' },
  { name: 'Laundry', path: '/icons/accommodation/laundry.svg', category: 'accommodation' },
  { name: 'Kitchen', path: '/icons/accommodation/kitchen.svg', category: 'accommodation' },
  { name: 'Cafe', path: '/icons/accommodation/cafe.svg', category: 'accommodation' },
  { name: 'Pool', path: '/icons/accommodation/pool.svg', category: 'accommodation' },

  // Weather (10 icons)
  { name: 'Sunny', path: '/icons/weather/sunny.svg', category: 'weather' },
  { name: 'Cloudy', path: '/icons/weather/cloudy.svg', category: 'weather' },
  { name: 'Rainy', path: '/icons/weather/rainy.svg', category: 'weather' },
  { name: 'Stormy', path: '/icons/weather/stormy.svg', category: 'weather' },
  { name: 'Snowy', path: '/icons/weather/snowy.svg', category: 'weather' },
  { name: 'Foggy', path: '/icons/weather/foggy.svg', category: 'weather' },
  { name: 'Windy', path: '/icons/weather/windy.svg', category: 'weather' },
  { name: 'Moon', path: '/icons/weather/moon.svg', category: 'weather' },
  { name: 'Starry Night', path: '/icons/weather/starry-night.svg', category: 'weather' },
  { name: 'Hot', path: '/icons/weather/hot.svg', category: 'weather' },
];

const categories = [
  { id: 'all', label: 'All', color: '#2b2b2a' },
  { id: 'cities', label: 'World Cities', color: '#f15824', count: 78 },
  { id: 'vibes', label: 'Travel Vibes', color: '#FF0066', count: 24 },
  { id: 'transport', label: 'Transport', color: '#0066CC', count: 12 },
  { id: 'activities', label: 'Activities', color: '#00AA77', count: 19 },
  { id: 'accommodation', label: 'Accommodation', color: '#FFAA00', count: 10 },
  { id: 'weather', label: 'Weather', color: '#99DDFF', count: 10 },
];

const categoryColors: Record<string, string[]> = {
  cities: ['#f15824', '#FFAA00', '#FF5500', '#FF0066', '#9955CC'],
  vibes: ['#FF0066', '#FFCC77', '#FF1199', '#f15824', '#FFAA00'],
  transport: ['#0066CC', '#99DDFF', '#33CCCC', '#6688CC'],
  activities: ['#00AA77', '#CCFF00', '#99DD00', '#88DD44'],
  accommodation: ['#FFAA00', '#FFCC77', '#f15824', '#FF9900'],
  weather: ['#99DDFF', '#6688CC', '#FFAA00', '#5A5A5A'],
};

interface SVGIconGalleryProps {
  className?: string;
}

const SVGIconGallery: React.FC<SVGIconGalleryProps> = ({ className = '' }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filteredIcons = newIcons.filter((icon) => {
    const matchesCategory = activeCategory === 'all' || icon.category === activeCategory;
    const matchesSearch = icon.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyIconPath = async (icon: IconItem) => {
    const code = `<img src="${icon.path}" alt="${icon.name}" width="24" height="24" />`;
    await navigator.clipboard.writeText(code);
    setCopiedIcon(icon.name);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  const getIconBgColor = (icon: IconItem, index: number): string => {
    const colors = categoryColors[icon.category] || ['#F0EDDE'];
    return colors[index % colors.length];
  };

  return (
    <div className={className}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-zostel-grey mb-2">New Icon Collections</h2>
        <p className="text-zostel-grey/70">
          {newIcons.length} new icons across 4 categories. Click any icon to copy its HTML code.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zostel-grey/50"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search new icons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-zostel-beige focus:border-zostel-orange focus:outline-none transition-colors"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'bg-zostel-beige text-zostel-grey hover:opacity-80'
              }`}
              style={{
                backgroundColor: activeCategory === cat.id ? cat.color : undefined,
              }}
            >
              {cat.label}
              {cat.count && ` (${cat.count})`}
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
        {filteredIcons.map((icon, index) => {
          const isCopied = copiedIcon === icon.name;
          const bgColor = getIconBgColor(icon, index);

          return (
            <button
              key={icon.path}
              onClick={() => copyIconPath(icon)}
              className="group relative bg-white rounded-xl p-4 border-2 border-transparent hover:border-zostel-orange transition-all hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon on colored circular background */}
              <div className="flex items-center justify-center h-20 mb-3">
                <div
                  className="flex items-center justify-center rounded-full transition-transform group-hover:scale-110"
                  style={{
                    width: 56,
                    height: 56,
                    backgroundColor: bgColor,
                  }}
                >
                  <img
                    src={icon.path}
                    alt={icon.name}
                    width={28}
                    height={28}
                    className="w-7 h-7"
                  />
                </div>
              </div>

              {/* Name */}
              <p className="text-xs text-zostel-grey/70 text-center truncate">
                {icon.name}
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
          <p className="text-zostel-grey/60">No icons found matching "{search}"</p>
        </div>
      )}
    </div>
  );
};

export default SVGIconGallery;
