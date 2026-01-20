import { useRef, useState, useEffect } from "react";
import useSystemStore from "../store/useSystemStore";
import "../styles/icon.css";

export default function Icon({ icon, onOpen, onRename, onDelete, onMove }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(icon.title);
  const [contextMenu, setContextMenu] = useState(null);
  const isSelected = useSystemStore(state => state.focusedWindowId === icon.id);

  const touchStartTime = useRef(0);
  const touchStartPos = useRef({ x: 0, y: 0 });
  const longPressTimer = useRef(null);
  const isDragging = useRef(false);
  const lastTapTime = useRef(0);
  const contextMenuRef = useRef(null);

  // Close context menu when clicking outside
  useEffect(() => {
    if (!contextMenu) return;

    const handleClickOutside = (e) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target)) {
        setContextMenu(null);
      }
    };

    const handleTouchOutside = (e) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target)) {
        setContextMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleTouchOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleTouchOutside);
    };
  }, [contextMenu]);

  const handleMouseDown = (e) => {
    if (e.button === 0) {
      const startX = e.clientX - icon.x;
      const startY = e.clientY - icon.y;

      const onMouseMove = (moveEvent) => {
        if (onMove) onMove(icon.id, moveEvent.clientX - startX, moveEvent.clientY - startY);
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    }
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartTime.current = Date.now();
    touchStartPos.current = { x: touch.clientX, y: touch.clientY };
    isDragging.current = false;

    // Long press timer for drag
    longPressTimer.current = setTimeout(() => {
      isDragging.current = true;
      // Haptic feedback if available
      if (navigator.vibrate) navigator.vibrate(50);
    }, 500);
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) {
      clearTimeout(longPressTimer.current);
      return;
    }

    e.preventDefault();
    const touch = e.touches[0];
    const startX = touchStartPos.current.x - icon.x;
    const startY = touchStartPos.current.y - icon.y;

    if (onMove) {
      onMove(icon.id, touch.clientX - startX, touch.clientY - startY);
    }
  };

  const handleTouchEnd = (e) => {
    clearTimeout(longPressTimer.current);

    if (isDragging.current) {
      isDragging.current = false;
      return;
    }

    const now = Date.now();
    const timeSinceLastTap = now - lastTapTime.current;

    // Double tap detection (within 400ms)
    if (timeSinceLastTap < 400 && timeSinceLastTap > 0) {
      // Double tap - open app
      e.preventDefault();
      onOpen(icon);
      lastTapTime.current = 0;
      setContextMenu(null);
    } else {
      // Single tap - wait to see if it's a double tap
      lastTapTime.current = now;
      const touch = e.changedTouches[0];
      const menuX = touch.clientX;
      const menuY = touch.clientY;

      setTimeout(() => {
        // If no second tap came, show context menu
        if (Date.now() - lastTapTime.current >= 400) {
          setContextMenu({ x: menuX, y: menuY });
        }
      }, 400);
    }
  };

  const onDoubleClick = () => {
    onOpen(icon);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleEditSubmit = () => {
    if (editValue.trim() && onRename) {
      onRename(icon.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const getIconImage = () => {
    switch (icon.type) {
      case 'computer': return "https://win98icons.alexmeub.com/icons/png/computer_explorer_cool-0.png";
      case 'about': return "https://win98icons.alexmeub.com/icons/png/computer_explorer_cool-0.png";
      case 'projects': return "https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png";
      case 'skills': return "https://win98icons.alexmeub.com/icons/png/gears-0.png";
      case 'terminal': return "https://win98icons.alexmeub.com/icons/png/console_prompt-0.png";
      case 'trash': return "https://win98icons.alexmeub.com/icons/png/recycle_bin_full-4.png";
      case 'miner': return "https://win98icons.alexmeub.com/icons/png/game_mine-0.png";
      default: return "https://win98icons.alexmeub.com/icons/png/directory_closed-5.png";
    }
  };

  return (
    <div
      className={`icon-wrapper ${isSelected ? 'selected' : ''}`}
      style={{ left: icon.x, top: icon.y, position: 'absolute' }}
      onMouseDown={handleMouseDown}
      onDoubleClick={onDoubleClick}
      onContextMenu={handleContextMenu}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="icon-main">
        <img src={getIconImage()} alt="" className="icon-img" draggable="false" />
        {isEditing ? (
          <input
            className="icon-title-edit"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={(e) => e.key === 'Enter' && handleEditSubmit()}
            autoFocus
            onFocus={(e) => e.target.select()}
          />
        ) : (
          <div className="icon-title">{icon.title}</div>
        )}
      </div>

      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="context-menu border-raised"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <div className="menu-item-simple" onClick={() => { onOpen(icon); setContextMenu(null); }}>
            Open
          </div>
          <div className="menu-divider-simple" />
          <div className="menu-item-simple" onClick={() => { setIsEditing(true); setContextMenu(null); }}>
            Rename
          </div>
          <div className="menu-item-simple" onClick={() => { onDelete(icon.id); setContextMenu(null); }}>
            Delete
          </div>
          <div className="menu-divider-simple" />
          <div className="menu-item-simple disabled">
            Properties
          </div>
        </div>
      )}
    </div>
  );
}
