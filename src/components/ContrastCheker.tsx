import { useState } from "react";
import './../styles/ContrastCheker.scss';
const ContrastChecker: React.FC = () => {
    const [bgColor, setBgColor1] = useState<string>('#000000');
    return (
        <section className="contrast-tool">
            <h3>prueba color </h3>
            <input type="color" 
            value={bgColor} 
            onChange={e => setBgColor1(e.target.value)} />
            <div className="preview-box" style={{ backgroundColor: bgColor }}>
                <p style={{ color: '#000000' }}>Texto de ejemplo</p>
                <p style={{ color: '#ffffff' }}>Texto de ejemplo</p>
            </div>
        </section>
    );
};

export default ContrastChecker;