import React, { useState } from "react";
import './../styles/ColorHarmonizer.scss';
const ColorHarmonizer: React.FC = () => {
    const [hue, setHue] = useState<number>(180);
    const getHarmonies = (h: number) => [
        {type:'base', val:`hsl(${h}, 100%, 50%)`},
        {type:'complementary', val:`hsl(${(h + 180) % 360}, 70%, 50%)`},
        {type:'triada A', val:`hsl(${(h + 120) % 360}, 70%, 50%)`},
        {type:'triada B', val:`hsl(${(h + 240) % 360}, 70%, 50%)`}
    ];
    return (
        <section className="harmonies">
            <input type="range" min="0" max="360" value={hue} onChange={e => setHue(Number(e.target.value))} />
            <div className="grid">
                {getHarmonies(hue).map((c) => (
                    <div
                        key={c.type}
                        className="card"
                        style={{ backgroundColor: c.val }}
                    >
                        <span>{c.type}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ColorHarmonizer;
