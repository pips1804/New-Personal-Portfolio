import { AdminNavList } from './AdminNavList';

export const AdminSidebar = () => {
  return (
    <aside className="hidden md:flex flex-col w-52 lg:w-56 shrink-0 self-start glass-card p-3 gap-0.5">
      <div className="px-2 pt-0.5 pb-3 shrink-0">
        <span className="font-display text-xl tracking-tight">Jhon Paul</span>
        <p className="text-[10px] uppercase tracking-widest text-text-muted">
          Portfolio Admin
        </p>
      </div>
      <AdminNavList />
    </aside>
  );
};
