import {MIBO} from '~/lib/mibo';

export function AnnouncementBar() {
  if (!MIBO.announcement) return null;
  return <p className="mibo-announcement">{MIBO.announcement}</p>;
}
