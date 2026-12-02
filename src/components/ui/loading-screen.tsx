import { ActivityIndicator, Text, View } from "react-native";

type LoadingScreenProps = {
  label?: string;
};

export function LoadingScreen({ label }: LoadingScreenProps = {}) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLiveRegion="polite"
      className="flex-1 items-center justify-center bg-white px-6 dark:bg-neutral-950"
    >
      <ActivityIndicator
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        size="large"
        color="#2563eb"
      />
      {label ? (
        <Text className="mt-4 text-sm text-neutral-500 dark:text-neutral-300">
          {label}
        </Text>
      ) : null}
    </View>
  );
}
