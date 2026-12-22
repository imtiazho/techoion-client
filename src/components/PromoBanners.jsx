import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

export default function PromoBanners({ hero, categories }) {
  const [slide, setSlide] = useState(0);
  const has = slug => categories.some(category => category.slug === slug);
  const slides = [{
    eyebrow: hero?.eyebrow || 'THE TECHORION EDIT',
    title: hero?.title || 'Power your\nnext move.',
    description: hero?.description || 'Discover laptops, components and accessories built for every kind of setup.',
    label: hero?.linkLabel || 'Shop laptops',
    link: hero?.link || '/products?category=laptop',
    image: hero?.image || '/images/laptop.svg', theme: 'violet'
  }];
  if (has('monitor')) slides.push({ eyebrow: 'DISPLAY COLLECTION', title: 'See every\ndetail.', description: 'Explore monitors for work, creation and gaming.', label: 'Shop monitors', link: '/products?category=monitor', image: '/images/monitor.svg', theme: 'blue' });
  if (has('components')) slides.push({ eyebrow: 'PC COMPONENTS', title: 'Build your\nsetup.', description: 'Find processors, motherboards and memory for your next build.', label: 'Shop components', link: '/products?category=components', image: '/images/motherboard.svg', theme: 'teal' });
  const current = slides[slide % slides.length];
  function move(direction) { setSlide(value => (value + direction + slides.length) % slides.length); }
  return <section className="promo-layout" aria-label="Store promotions">
    <div className={'main-promo promo-' + current.theme}>
      <div className="promo-pattern" aria-hidden="true" />
      <div className="promo-copy">
        <span className="promo-kicker"><Sparkles size={15} /> {current.eyebrow}</span>
        <h1>{current.title.split('\n').map((line, index) => <span key={index} className={index ? 'promo-emphasis' : ''}>{line}</span>)}</h1><p>{current.description}</p>
        <Link className="promo-cta" to={current.link}>{current.label} <ArrowRight size={16} /></Link>
      </div>
      <div className="promo-product" aria-hidden="true">
        <img className="promo-main-image" src={current.image} alt="" />
        {current.theme === 'violet' && <><img className="promo-accessory" src="/images/headphones.svg" alt="" /><img className="promo-keyboard" src="/images/keyboard.svg" alt="" /></>}
      </div>
      {slides.length > 1 && <>
        <button className="promo-arrow left" onClick={() => move(-1)} aria-label="Previous banner"><ChevronLeft size={21} /></button>
        <button className="promo-arrow right" onClick={() => move(1)} aria-label="Next banner"><ChevronRight size={21} /></button>
        <div className="slide-dots">{slides.map((item, index) => <button key={item.theme} className={index === slide % slides.length ? 'active' : ''} onClick={() => setSlide(index)} aria-label={'Show banner ' + (index + 1)} aria-current={index === slide % slides.length ? 'true' : undefined} />)}</div>
      </>}
    </div>
    <div className="side-promos">
      <Link className="side-promo gaming-promo" to={has('gaming') ? '/products?category=gaming' : '/products'}>
        <div><span>TECHORION PICKS</span><strong>Gaming gear</strong><small>Explore collection <ArrowRight size={13} /></small></div>
        <img src="/images/keyboard.svg" alt="" />
      </Link>
      <Link className="side-promo builder-banner" to="/pc-builder">
        <div><span>CONFIGURE YOUR SETUP</span><strong>PC Builder</strong><small>Build your PC <ArrowRight size={13} /></small></div>
        <img src="/images/motherboard.svg" alt="" />
      </Link>
    </div>
  </section>;
}
