/**
 * Shared sidebar state for the application shell.
 *
 * - `collapsed`: desktop (lg+) icon-rail mode.
 * - `mobileOpen`: off-canvas drawer visibility below lg.
 */
export function useSidebar() {
  const collapsed = useState<boolean>('sidebar:collapsed', () => false)
  const mobileOpen = useState<boolean>('sidebar:mobile-open', () => false)

  const toggleCollapsed = () => {
    collapsed.value = !collapsed.value
  }
  const openMobile = () => {
    mobileOpen.value = true
  }
  const closeMobile = () => {
    mobileOpen.value = false
  }

  return { collapsed, mobileOpen, toggleCollapsed, openMobile, closeMobile }
}
