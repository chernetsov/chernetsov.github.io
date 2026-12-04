import { profile } from '@/lib/cv';

export function Avatar({ size = 44 }: { size?: number }) {
  const inner = size - 8;
  return (
    <span className="avatar">
      <img src={profile.photo} alt="" width={inner} height={inner} style={{ width: inner, height: inner }} className="object-cover" />
    </span>
  );
}
