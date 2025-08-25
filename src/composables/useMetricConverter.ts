import { computed } from 'vue';
import { useDeviceDetect } from './useDeviceDetect';
import { useDimensions } from './useDimensions.ts';
import { DeviceSizeMapping } from '../constants/DeviceSizeMapping';

export function useMetricConverter() {
	const { isMobile, isWideDesktop } = useDeviceDetect();
	const { width, height } = useDimensions();

	const screenWidth = computed(() => {
		if (width.value >= 1920) {
			return 1920;
		} else if (width.value < 1920) {
			return width.value;
		}
		return 0;
	});

	const convertToVW = (sizeInPx: number): string => {
		const viewportWidth = isMobile.value
			? DeviceSizeMapping.Mobile
			: isWideDesktop.value
				? DeviceSizeMapping.WideDesktop
				: DeviceSizeMapping.Desktop;

		if (width.value >= 1920) {
			return `${sizeInPx}px`;
		} else if (width.value < 1920) {
			const itemSize = sizeInPx * 100;
			const sizeInVw = itemSize / viewportWidth;
			return `${sizeInVw}vw`;
		} else {
			return String(sizeInPx);
		}
	};

	const convertToVH = (sizeInPx: number): string => {
		const viewportHeight = DeviceSizeMapping.DesktopHeight;

		if (height.value >= 1080) {
			return `${sizeInPx}px`;
		} else if (height.value < 1080) {
			const itemSize = sizeInPx * 100;
			const sizeInVh = itemSize / viewportHeight;
			return `${sizeInVh}vh`;
		} else {
			return String(sizeInPx);
		}
	};

	return {
		screenWidth,
		convertToVW,
		convertToVH,
	};
}
