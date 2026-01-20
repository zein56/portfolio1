import { useState, useEffect, useRef } from 'react';
import { personalInfo, projects, skills } from "../data/mockData";
import "../styles/terminal.css";

const INITIAL_OUTPUT = [
    'Microsoft(R) Windows 95',
    '(C)Copyright Microsoft Corp 1981-1995.',
    '',
    `C:\\WINDOWS> cd ${personalInfo.name.toUpperCase()}`,
    `C:\\WINDOWS\\${personalInfo.name.toUpperCase()}>`,
    'Type "HELP" for a list of commands.',
    '',
];

export default function Terminal() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState(INITIAL_OUTPUT);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [output]);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            const newOutput = [...output, `C:\\WINDOWS\\${personalInfo.name.toUpperCase()}> ${input}`];

            switch (cmd) {
                case 'help':
                    newOutput.push('Available commands: HELP, CLS, DIR, VER, ABOUT, SKILLS, PROJECTS, CONTACT, SYSTEM');
                    break;
                case 'cls':
                    setOutput([]);
                    setInput('');
                    return;
                case 'ver':
                    newOutput.push('Windows 95 [Version 4.00.950]');
                    break;
                case 'dir':
                    newOutput.push(' Volume in drive C has no label.');
                    newOutput.push(' Volume Serial Number is 1234-5678');
                    newOutput.push('');
                    newOutput.push(' Directory of C:\\WINDOWS\\' + personalInfo.name.toUpperCase());
                    newOutput.push('');
                    newOutput.push('ABOUT    TXT            1,234 01-20-26  5:25p');
                    newOutput.push('SKILLS   TXT            2,456 01-20-26  5:25p');
                    newOutput.push('PROJS    EXE            4,567 01-20-26  5:25p');
                    newOutput.push('       3 file(s)          8,257 bytes');
                    newOutput.push('       0 dir(s)     123,456,789 bytes free');
                    break;
                case 'about':
                    newOutput.push(`${personalInfo.name} - ${personalInfo.title}`);
                    newOutput.push('-------------------------');
                    newOutput.push(personalInfo.bio);
                    break;
                case 'skills':
                    newOutput.push('Technical Proficiencies:');
                    skills.forEach(s => {
                        newOutput.push(`- ${s.name.padEnd(20)} [${'#'.repeat(Math.round(s.level / 10))}${' '.repeat(10 - Math.round(s.level / 10))}] ${s.level}%`);
                    });
                    break;
                case 'projects':
                    newOutput.push('Recent Works:');
                    projects.forEach(p => {
                        newOutput.push(`> ${p.title.toUpperCase()}.EXE`);
                        newOutput.push(`  Description: ${p.description.substring(0, 60)}...`);
                        newOutput.push(`  Stack: ${p.techStack.join(', ')}`);
                        newOutput.push('');
                    });
                    break;
                case 'contact':
                    newOutput.push(`Email:   ${personalInfo.email}`);
                    newOutput.push(`GitHub:  ${personalInfo.github}`);
                    newOutput.push(`LinkedIn: ${personalInfo.linkedin}`);
                    break;
                case 'system':
                    newOutput.push('System Information:');
                    newOutput.push(`OS Name:                   Microsoft Windows 95`);
                    newOutput.push(`OS Version:                4.00.950`);
                    newOutput.push(`Registered Owner:          ${personalInfo.name}`);
                    newOutput.push(`Processor:                 Intel Pentium 133 MHz`);
                    newOutput.push(`Total Physical Memory:     32 MB`);
                    break;
                case '':
                    break;
                default:
                    newOutput.push(`Bad command or file name: ${cmd}`);
            }

            setOutput(newOutput);
            setInput('');
        }
    };

    return (
        <div className="terminal-container" onClick={() => document.getElementById('term-input').focus()}>
            <div className="terminal-output" ref={scrollRef}>
                {output.map((line, i) => (
                    <div key={i} className="terminal-line">{line}</div>
                ))}
            </div>
            <div className="terminal-input-line">
                <span className="terminal-prompt">$</span>
                <input
                    id="term-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    autoComplete="off"
                    autoFocus
                />
            </div>
        </div>
    );
}
