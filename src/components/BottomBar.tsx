import type { UserProfile } from '../types/sale';
import { Avatar, GarageIcon, Icon } from './Icons';
export function BottomBar({view, onlySaved, onBrowse, onMap, onSaved, onOpenAdd, onOpenProfile, user}: {
  view: 'list' | 'map';
  onlySaved: boolean;
  onBrowse: () => void;
  onMap: () => void;
  onSaved: () => void;
  onOpenAdd: () => void;
  onOpenProfile: () => void;
  user: UserProfile | null;
}) {
  return (
    <nav className="bottom-bar" aria-label="Main navigation">
      <button type="button" aria-label="Garage sales" aria-pressed={view === 'list' && !onlySaved} onClick={onBrowse}><GarageIcon size={24} /></button>
      <button type="button" aria-label="Map" aria-pressed={view === 'map'} onClick={onMap}><Icon name="map" size={24} /></button>
      <button type="button" className="btn btn-primary" aria-label="List a sale" onClick={onOpenAdd}><Icon name="plus" size={24} /></button>
      <button type="button" aria-label="Saved sales" aria-pressed={view === 'list' && onlySaved} onClick={onSaved}><Icon name="heart" size={24} /></button>
      <button type="button" aria-label={user ? `Account, ${user.name}` : 'Account'} onClick={onOpenProfile}><Avatar user={user} size={23} /></button>
    </nav>
  );
}
