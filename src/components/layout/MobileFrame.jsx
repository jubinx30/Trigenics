/**
 * Centers the application inside a sleek mobile device frame on tablet/desktop viewports,
 * while remaining full-bleed on native mobile screens.
 */
export function MobileFrame({ children }) {
  return (
    <div className="min-h-svh w-full bg-white flex items-center justify-center sm:fixed sm:inset-0 sm:w-auto sm:min-h-0 sm:p-4 md:p-6">
      <div className="mx-auto w-full min-h-svh sm:min-h-0 sm:h-[852px] sm:max-h-[calc(100svh-2rem)] sm:w-[412px] sm:rounded-[44px] sm:border-[10px] sm:border-[#111827] sm:bg-[#111827] sm:shadow-[0_24px_60px_-12px_rgba(17,24,39,0.28)] flex flex-col overflow-x-clip sm:overflow-hidden sm:[transform:translateZ(0)]">
        <div
          id="app-scroll-container"
          className="no-scrollbar relative flex-1 w-full bg-app-bg sm:rounded-[34px] overflow-x-clip sm:overflow-y-auto sm:overflow-x-hidden flex flex-col"
        >
          {children}
        </div>
      </div>
    </div>
  )
}
