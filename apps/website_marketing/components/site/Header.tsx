import { HeaderDesktop } from './HeaderDesktop'
import { HeaderMobile } from './HeaderMobile'

/**
 * Site header. Both variants render; CSS shows the desktop pill from 1180px up and the
 * mobile menu below it (the reference swaps HeaderMain / HeaderMobile at the same width).
 */
export function Header() {
  return (
    <>
      <HeaderDesktop />
      <HeaderMobile />
    </>
  )
}
