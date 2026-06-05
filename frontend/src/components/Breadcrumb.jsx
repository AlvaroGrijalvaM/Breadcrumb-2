import RightArrowImg from '../assets/right-icon.png';

export default function Breadcrumb({categoryFilter, levelFilter, onCategoryChange, onLevelChange}){
  const segments=[
    {key: 'all', label: 'Todos', active: !categoryFilter && !levelFilter, onClick: () => {onCategoryChange?.(null); onLevelChange?.(null);}},
  ];

  if (categoryFilter){
    segments.push({key: 'category', label: categoryFilter, active: !levelFilter, onClick: () => {onLevelChange?.(null);}});
  };

  if (levelFilter){
    segments.push({key: 'level', label: levelFilter, active: true, onClick: null});
  };

  return(
    <nav className="breadcrumb" aria-label="Ruta de navegación">
      <ol className="breadcrumb_list">
        {segments.map((segment, index) => (
          <li key={segment.key} className={`breadcrumb_item${segment.active ? ' breadcrumb_item--active' : ''}`}>
            {index > 0 && (
              <img src={RightArrowImg} className="breadcrumb_separator" alt="" aria-hidden="true"/>
            )}
            {segment.active ? (
              <span className="breadcrumb_label" aria-current="page">{segment.label}</span>
            ) : segment.onClick ? (
              <button type="button" className="breadcrumb_action" onClick={segment.onClick}>
                <span className="breadcrumb_label">{segment.label}</span>
              </button>
            ) : (
              <span className="breadcrumb_label">{segment.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}