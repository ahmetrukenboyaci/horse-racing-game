import { ref, onMounted, onUnmounted, watchEffect } from 'vue';

export function useMediaQuery(query: string) {
	const matches = ref(false);

	const getMatches = (matchQuery: string): boolean => {
		if (typeof window !== 'undefined') {
			return window.matchMedia(matchQuery).matches;
		}
		return false;
	};

	const handleChange = () => {
		matches.value = getMatches(query);
	};

	onMounted(() => {
		const matchMedia = window.matchMedia(query);
		handleChange();

		matchMedia.addEventListener('change', handleChange);

		onUnmounted(() => {
			matchMedia.removeEventListener('change', handleChange);
		});
	});

	watchEffect(() => {
		matches.value = getMatches(query);
	});

	return matches;
}
