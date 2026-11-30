import { MessageCircle, Palette } from 'lucide-react';
import { generalInquiry, whatsappUrl } from '../../lib/whatsapp';
import { ChipFan } from './ChipFan';

interface HeroProps {
  onTryColors: () => void;
}

export function Hero({ onTryColors }: HeroProps) {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-banner">
          <img
            src="/catalog/proceso-pintura-ilustrativo.jpg"
            alt="Pintor aplicando pintura automotriz con pistola sobre la carrocería"
            width="1200"
            height="1800"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-copy">
            <span className="hero-kicker">Pinturas e insumos automotrices · Valledupar</span>
            <h1 id="hero-title">
              <span className="hero-welcome-line">¡Bienvenido!</span>
              <strong className="hero-brand-line">COLORCENTER</strong>
            </h1>
            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={whatsappUrl(generalInquiry())}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Consultar productos
              </a>
              <a className="btn btn-primary" href="#simulador" onClick={onTryColors}>
                <Palette size={18} aria-hidden="true" />
                Probar colores
              </a>
            </div>
            <small className="hero-photo-credit">Foto ilustrativa · Gustavo Fring / Pexels</small>
          </div>
        </div>
      </div>
      <div className="wrap palette-showcase">
        <div className="palette-showcase-copy">
          <span className="palette-kicker">Inspírate con el color</span>
          <h2>Encuentra el tono que imaginas</h2>
          <p>Muestras orientativas para explorar el próximo color de tu vehículo.</p>
        </div>
        <ChipFan />
      </div>
    </section>
  );
}
