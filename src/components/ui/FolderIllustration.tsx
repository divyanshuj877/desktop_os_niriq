/** A simple, calm folder illustration — deliberately not fancy, per UI_SPEC.md. */
export function FolderIllustration({ className }: { className?: string }) {
  return (
    <svg
      width="88"
      height="72"
      viewBox="0 0 88 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="14" width="80" height="54" rx="6" fill="#F4F4F5" />
      <path
        d="M4 20a6 6 0 0 1 6-6h20l7 8h35a6 6 0 0 1 6 6v4H4v-12z"
        fill="#EAF2FF"
      />
      <rect x="4" y="24" width="80" height="44" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
      <circle cx="44" cy="46" r="9" fill="#F4F4F5" />
      <path
        d="M40.5 46.3 43 48.8l4.5-5"
        stroke="#2563EB"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
