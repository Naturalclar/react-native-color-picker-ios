import { TouchableOpacity } from "react-native";
import ColorPicker from "react-native-color-picker-ios";
import { act, create } from "react-test-renderer";
import App from "../App";

jest.mock("react-native-color-picker-ios", () => ({
	showColorPicker: jest.fn(),
}));

it("opens the picker from the example and displays the returned color", () => {
	let app;
	act(() => {
		app = create(<App />);
	});

	act(() => {
		app.root.findByType(TouchableOpacity).props.onPress();
	});
	expect(ColorPicker.showColorPicker).toHaveBeenCalledTimes(1);

	const onSelect = ColorPicker.showColorPicker.mock.calls[0][1];
	act(() => {
		onSelect("#00FFFFFF");
	});

	expect(
		app.root.findAll(
			(node) =>
				Array.isArray(node.props.style) &&
				node.props.style.some((style) => style?.backgroundColor === "#00FFFFFF"),
		),
	).not.toHaveLength(0);

	act(() => app.unmount());
});
