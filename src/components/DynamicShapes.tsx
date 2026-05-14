import React, { useState, useEffect } from "react";
import './../styles/DynamicShapes.scss';

const DynamicShapes: React.FC = () => {
    
    const [manualHue, setManualHue] = useState<number>(200);
    const [autoHue, setAutoHue] = useState<number>(0);

    
    useEffect(() => {
        const intervalId = setInterval(() => {
            
            setAutoHue(Math.floor(Math.random() * 360));
        }, 2000);

        
        return () => clearInterval(intervalId);
    }, []);

    
    const getColors = (h: number) => [
        `hsl(${h}, 100%, 50%)`,               
        `hsl(${(h + 90) % 360}, 70%, 50%)`,  
        `hsl(${(h + 180) % 360}, 70%, 50%)`,  
        `hsl(${(h + 270) % 360}, 70%, 50%)`   
    ];

    return (
        <section className="dynamic-shapes">
            <h3>Figuras Dinámicas</h3>
            
            <div className="slider-box">
                <label>Controlador de la primera figura</label>
                <input 
                    type="range" 
                    min="0" max="360" 
                    value={manualHue} 
                    onChange={e => setManualHue(Number(e.target.value))} 
                />
            </div>

            <div className="shapes-grid">
                <div className="shape-card">
                    <p>Fórmula Manual</p>
                    <div className="square-shape">
                        {getColors(manualHue).map((color, i) => (
                            <div key={i} className="color-section" style={{ backgroundColor: color }}></div>
                        ))}
                    </div>
                </div>

                <div className="shape-card">
                    <p>Automático (2s)</p>
                    <div className="square-shape auto-transition">
                        {getColors(autoHue).map((color, i) => (
                            <div key={i} className="color-section" style={{ backgroundColor: color }}></div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DynamicShapes;