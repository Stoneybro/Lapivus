const drawings = {
  sourcing: <><ellipse cx="16" cy="8" rx="9.5" ry="4"/><path d="M6.5 8v7c0 5.3 19 5.3 19 0V8M6.5 15v7c0 5.3 19 5.3 19 0v-7"/></>,
  partnerships: <><path d="m3 12 13-7.5L29 12M5 13h22M7.5 16v8m5.5-8v8m6-8v8m5.5-8v8M4 27h24"/></>,
  facilitation: <><path d="m7.5 10.5 15-3m-13 6 10 9m5-13-2 11"/><circle cx="6.5" cy="11" r="3.5"/><circle cx="25" cy="7" r="3.5"/><circle cx="21.5" cy="24.5" r="4"/></>,
};
export type ServiceKind = keyof typeof drawings;
export function ServiceIcon({ kind }: { kind: ServiceKind }) {
  return <svg className="service-icon" aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">{drawings[kind]}</svg>;
}
