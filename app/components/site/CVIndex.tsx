'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/app/components/Icon';
import { experience, profile } from '@/lib/cv';
import { CareerTree } from './CareerTree';

export function CVIndex() {
  const [active, setActive] = useState<string>(experience[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const edu = document.getElementById('education');
      if (atBottom || (edu && edu.getBoundingClientRect().top <= 140)) {
        setActive('education');
        return;
      }
      let current = experience[0].id;
      for (const r of experience) {
        const el = document.getElementById(r.id);
        if (el && el.getBoundingClientRect().top <= 140) current = r.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside className="cv-index card hidden p-4 lg:sticky lg:top-[104px] lg:block">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="eyebrow">Contents</p>
        <span className="badge" title={`${experience.length} roles`}>
          {experience.length}
        </span>
      </div>
      <div className="subpanel p-1.5">
        <CareerTree hrefFor={(r) => `#${r.id}`} selectedId={active} />
        <hr className="groove mx-2 my-1.5" />
        <a href="#education" className="tree-row" data-selected={active === 'education' || undefined}>
          <Icon name="cap" size={17} className="shrink-0 text-[var(--faint)]" />
          <span className="flex-1">Education</span>
        </a>
      </div>
      <a href={profile.pdf} download className="btn-outline mt-3 w-full justify-between">
        Download PDF
        <Icon name="download" size={16} />
      </a>
    </aside>
  );
}
