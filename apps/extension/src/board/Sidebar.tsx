import { useRef, type RefObject } from 'react';
import { useDndContext } from '@dnd-kit/core';
import type { Workspace } from '@atelier/core';
import { Dabs } from '../ui/components/Dabs';
import { AccountEntry } from './AccountDialog';
import { DataMenu } from './DataMenu';
import { SyncStatus } from './SyncStatus';
import { OpenTabsPanel } from './OpenTabsPanel';
import { WorkspaceList } from './WorkspaceList';

/**
 * A drag that starts in the open sidebar (a tab from Open now, a workspace) keeps it open until the drop.
 * The dragged card covers the pointer, so the sidebar would lose its hover, close and slide the board left
 * under the pointer, away from where dnd-kit measured the drop targets.
 */
function useHeldOpen(): { ref: RefObject<HTMLElement | null>; held: boolean } {
  const { active, activatorEvent } = useDndContext();
  const ref = useRef<HTMLElement>(null);
  const target = active ? activatorEvent?.target : null;
  const held = target instanceof Node && (ref.current?.contains(target) ?? false);
  return { ref, held };
}

export function Sidebar({ workspaces, selectedId, onSelect }: { workspaces: Workspace[]; selectedId: string; onSelect(id: string): void }) {
  const hold = useHeldOpen();
  return (
    // On wide windows the sidebar rests as a thin strip and widens on hover or keyboard focus.
    <aside
      ref={hold.ref}
      className={hold.held ? 'atl-sidebar atl-sidebar-held' : 'atl-sidebar'}
    >
      <div className="atl-sidebar-rail" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="atl-sidebar-inner">
      <div className="atl-brand">
        <span className="atl-brand-name">Atelier</span>
        <Dabs />
      </div>
      <WorkspaceList workspaces={workspaces} selectedId={selectedId} onSelect={onSelect} />
      <OpenTabsPanel workspaceId={selectedId} />
      <DataMenu />
      <AccountEntry />
      <SyncStatus />
      </div>
    </aside>
  );
}
