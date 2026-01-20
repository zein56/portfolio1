import { useEffect, useRef } from "react";
import useSystemStore from "../store/useSystemStore";
import "../styles/start.css";

export default function StartMenu() {
  const { setStartMenuOpen, openWindow, setAlert } = useSystemStore();
  const ref = useRef(null);

  const handleAction = (type, title) => {
    openWindow({ id: `${type}-window`, title, type });
    setStartMenuOpen(false);
  };

  const handleUnavailable = (feature) => {
    setAlert({
      title: "Windows",
      message: `The ${feature} feature is not available in this demo.`,
      type: "error"
    });
    setStartMenuOpen(false);
  };

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target) && !e.target.closest('.start-button')) {
        setStartMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [setStartMenuOpen]);

  return (
    <div className="start-menu-container border-raised" ref={ref}>
      <div className="start-menu-sidebar">
        <div className="sidebar-text">
          <span>Windows</span> <b>95</b>
        </div>
      </div>
      <div className="start-menu-items">
        <div className="menu-item-classic" onClick={() => handleAction('miner', 'Minesweeper')}>
          <img src="https://win98icons.alexmeub.com/icons/png/game_mine-0.png" alt="" />
          <span>Minesweeper</span>
        </div>
        <div className="menu-item-classic" onClick={() => handleAction('terminal', 'MS-DOS Prompt')}>
          <img src="https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" alt="" />
          <span>MS-DOS Prompt</span>
        </div>
        <div className="menu-divider-classic" />
        <div className="menu-item-classic" onClick={() => handleAction('projects', 'Programs')}>
          <img src="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png" alt="" />
          <span>Programs</span>
          <div className="arrow-right" />
        </div>
        <div className="menu-item-classic" onClick={() => handleAction('dashboard', 'Documents')}>
          <img src="https://win98icons.alexmeub.com/icons/png/directory_closed-5.png" alt="" />
          <span>Documents</span>
        </div>
        <div className="menu-divider-classic" />
        <div className="menu-item-classic" onClick={() => handleAction('settings', 'Settings')}>
          <img src="https://win98icons.alexmeub.com/icons/png/settings_gear-0.png" alt="" />
          <span>Settings</span>
        </div>
        <div className="menu-item-classic" onClick={() => handleUnavailable('Find')}>
          <img src="https://win98icons.alexmeub.com/icons/png/search_file-2.png" alt="" />
          <span>Find</span>
        </div>
        <div className="menu-item-classic" onClick={() => handleAction('about', 'Help')}>
          <img src="https://win98icons.alexmeub.com/icons/png/help_book_big-0.png" alt="" />
          <span>Help</span>
        </div>
        <div className="menu-item-classic" onClick={() => handleUnavailable('Run')}>
          <img src="https://win98icons.alexmeub.com/icons/png/run-0.png" alt="" />
          <span>Run...</span>
        </div>
        <div className="menu-divider-classic" />
        <div className="menu-item-classic" onClick={() => window.location.reload()}>
          <img src="https://win98icons.alexmeub.com/icons/png/shut_down_normal-0.png" alt="" />
          <span>Shut Down...</span>
        </div>
      </div>
    </div>
  );
}
