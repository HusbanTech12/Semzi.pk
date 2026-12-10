/** Shared Semzi branding for Clerk sign-in / sign-up widgets. */
export const semziClerkAppearance = {
  variables: {
    colorPrimary: "#8E6A38",
    colorBackground: "#FFFBF5",
    colorText: "#1C1612",
    colorTextSecondary: "#5C5146",
    colorInputBackground: "#F6EFE4",
    colorInputText: "#1C1612",
    colorDanger: "#B4432E",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-dm-sans), DM Sans, system-ui, sans-serif",
    fontFamilyButtons: "var(--font-dm-sans), DM Sans, system-ui, sans-serif",
  },
  elements: {
    rootBox: "w-full",
    card: "shadow-none border border-[#D6C5A8]/70 bg-[#FFFBF5]",
    headerTitle: "font-serif text-[#1C1612]",
    headerSubtitle: "text-[#5C5146]",
    socialButtonsBlockButton:
      "border border-[#D6C5A8] hover:bg-[#E8DCC8]/60 min-h-11",
    formButtonPrimary:
      "bg-[#C9A36B] hover:bg-[#8E6A38] text-[#1C1612] min-h-11 shadow-none",
    formFieldInput:
      "bg-[#F6EFE4] border-[#D6C5A8] min-h-11 focus:border-[#8E6A38]",
    footerActionLink: "text-[#8E6A38] hover:text-[#C9A36B]",
    identityPreviewEditButton: "text-[#8E6A38]",
  },
} as const;
