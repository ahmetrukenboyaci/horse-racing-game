import { useMediaQuery } from './useMediaQuery'
import { BreakPoint } from '../constants/BreakPoint'

export function useDeviceDetect() {
	const isMobile = useMediaQuery(`(max-width: ${BreakPoint.Mobile}px)`)
	const isTablet = useMediaQuery(`(max-width: ${BreakPoint.Tablet}px)`)
	const isDesktop = useMediaQuery(`(max-width: ${BreakPoint.Desktop}px)`)
	const isWideDesktop = useMediaQuery(`(min-width: ${BreakPoint.WideDesktop}px)`)

	return {
		isMobile,
		isTablet,
		isDesktop,
		isWideDesktop
	}
}
