import "../styles/context.css";

export default function ContextMenu({ x, y, onAutoArrange, onRefresh, onCreateNew, menuPosition, onClose }) {
  const handleCreateNew = (type) => {
    onCreateNew(type, { x, y });
    onClose();
  };

  const handleAction = (action) => {
    if (action) action();
    onClose();
  };

  return (
    <div className="context-menu border-raised" style={{ left: x, top: y }} onMouseLeave={onClose}>
      <div className="menu-item-simple" onClick={() => handleAction(onAutoArrange)}>
        Arrange Icons
      </div>
      <div className="menu-item-simple disabled">
        Line up Icons
      </div>
      <div className="menu-item-simple" onClick={() => handleAction(onRefresh)}>
        Refresh
      </div>
      <div className="menu-divider-simple" />
      <div className="menu-item-simple disabled">
        Paste
      </div>
      <div className="menu-item-simple disabled">
        Paste Shortcut
      </div>
      <div className="menu-divider-simple" />
      <div className="menu-item-simple has-sub-simple" onClick={(e) => e.stopPropagation()}>
        New
        <div className="submenu-simple border-raised">
          <div className="menu-item-simple" onClick={() => handleCreateNew('folder')}>
            Folder
          </div>
          <div className="menu-divider-simple" />
          <div className="menu-item-simple" onClick={() => handleCreateNew('textfile')}>
            Text Document
          </div>
        </div>
      </div>
      <div className="menu-divider-simple" />
      <div className="menu-item-simple">
        Properties
      </div>
    </div>
  );
}