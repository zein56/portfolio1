import { useState } from "react";
import "../styles/window-content.css";

export default function FindWindow({ icons, onOpenItem }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = () => {
        const found = [];
        const searchRecursive = (items, path = "") => {
            items.forEach(item => {
                if (item.title.toLowerCase().includes(query.toLowerCase())) {
                    found.push({ ...item, path: path || "Desktop" });
                }
                if (item.children && item.children.length > 0) {
                    searchRecursive(item.children, `${path}/${item.title}`);
                }
            });
        };
        searchRecursive(icons);
        setResults(found);
    };

    return (
        <div className="content-find" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
                <input
                    type="text"
                    className="win95-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Named:"
                    style={{ flex: 1 }}
                />
                <button className="win95-button" onClick={handleSearch}>Find Now</button>
            </div>
            <div className="border-sunken" style={{ background: 'white', flex: 1, overflow: 'auto', minHeight: '150px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                    <thead style={{ background: 'var(--win95-gray)', position: 'sticky', top: 0 }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '4px', border: '1px solid var(--win95-dark-gray)' }}>Name</th>
                            <th style={{ textAlign: 'left', padding: '4px', border: '1px solid var(--win95-dark-gray)' }}>In Folder</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.map(res => (
                            <tr key={res.id} onClick={() => onOpenItem(res)} style={{ cursor: 'pointer' }}>
                                <td style={{ padding: '4px', border: '1px solid var(--win95-light-gray)' }}>{res.title}</td>
                                <td style={{ padding: '4px', border: '1px solid var(--win95-light-gray)' }}>{res.path}</td>
                            </tr>
                        ))}
                        {results.length === 0 && query && (
                            <tr>
                                <td colSpan="2" style={{ padding: '8px', textAlign: 'center', color: 'var(--win95-dark-gray)' }}>0 file(s) found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
