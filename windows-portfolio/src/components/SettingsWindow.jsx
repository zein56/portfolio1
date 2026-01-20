import useSystemStore from "../store/useSystemStore";
import "../styles/settings.css";

const WALLPAPERS = [
  { id: 'win95', name: 'Windows 95 Teal', url: '#008080', type: 'color' },
  { id: 'clouds', name: 'Clouds', url: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=2000&auto=format&fit=crop', type: 'image' },
  { id: 'gray', name: 'Windows Gray', url: '#c0c0c0', type: 'color' },
  { id: 'black', name: 'Solid Black', url: '#000000', type: 'color' },
];

export default function SettingsWindow() {
  const { wallpaper, setWallpaper, setAlert } = useSystemStore();

  const handleNotImplemented = (feature) => {
    setAlert({
      title: "System Error",
      message: `The ${feature} feature is currently unavailable. Contact your system administrator.`,
      type: "error"
    });
  };

  return (
    <div className="settings-container-classic">
      <div className="display-tabs">
        <div className="tab active border-raised-top">Background</div>
        <div className="tab inactive border-raised-top" onClick={() => handleNotImplemented('Screen Saver')}>Screen Saver</div>
        <div className="tab inactive border-raised-top" onClick={() => handleNotImplemented('Appearance')}>Appearance</div>
        <div className="tab inactive border-raised-top" onClick={() => handleNotImplemented('Settings')}>Settings</div>
        <div className="tab-bar-line" />
      </div>

      <div className="tab-content border-raised">
        <div className="preview-monitor-container">
          <div className="monitor-frame">
            <div className="monitor-screen" style={wallpaper.startsWith('#') ? { backgroundColor: wallpaper } : { backgroundImage: `url(${wallpaper})`, backgroundSize: 'cover' }}>
              <div className="preview-window border-raised">
                <div className="preview-header" />
                <div className="preview-body" />
              </div>
            </div>
          </div>
        </div>

        <div className="settings-controls-classic">
          <div className="control-group">
            <label>Pattern:</label>
            <div className="classic-list-box border-sunken" onClick={() => handleNotImplemented('Pattern selection')}>
              <div className="list-item">(None)</div>
              <div className="list-item">Bricks</div>
              <div className="list-item">Buttons</div>
              <div className="list-item">Carpets</div>
            </div>
          </div>

          <div className="control-group">
            <label>Wallpaper:</label>
            <div className="classic-list-box border-sunken">
              {WALLPAPERS.map(wp => (
                <div
                  key={wp.id}
                  className={`list-item ${wallpaper === wp.url ? 'selected' : ''}`}
                  onClick={() => setWallpaper(wp.url)}
                >
                  {wp.name}
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions-classic">
            <button className="btn-win95" onClick={() => handleNotImplemented('Wallpaper browsing')}>Browse...</button>
            <div className="display-mode-classic">
              <label>Display:</label>
              <div className="radio-group" onClick={() => handleNotImplemented('Display mode selection')}>
                <input type="radio" checked readOnly /> <span>Tile</span>
                <input type="radio" readOnly /> <span>Center</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dialog-buttons">
        <button className="btn-win95" onClick={() => handleNotImplemented('Save settings')}>OK</button>
        <button className="btn-win95" onClick={() => handleNotImplemented('Cancel settings')}>Cancel</button>
        <button className="btn-win95" onClick={() => handleNotImplemented('Apply settings')}>Apply</button>
      </div>
    </div>
  );
}
