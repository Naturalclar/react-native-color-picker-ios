import { NativeModules, processColor } from "react-native";
import ColorPicker from "../index";

jest.mock("react-native", () => ({
	NativeModules: { RNCColorPicker: { showColorPicker: jest.fn() } },
	processColor: jest.fn(() => 0xff00ffff),
}));

const showNativePicker = NativeModules.RNCColorPicker.showColorPicker;

beforeEach(() => jest.clearAllMocks());

it("passes the converted color and the consumer's callback to iOS", () => {
	const onColor = jest.fn();
	ColorPicker.showColorPicker({ initialColor: "cyan", supportsAlpha: true }, onColor);

	expect(processColor).toHaveBeenCalledWith("cyan");
	expect(showNativePicker).toHaveBeenCalledWith(
		{ initialColor: 0xff00ffff, supportsAlpha: true },
		onColor,
	);
	showNativePicker.mock.calls[0][1]("#00FFFFFF");
	expect(onColor).toHaveBeenCalledWith("#00FFFFFF");
});

it("provides a callable callback when both arguments are omitted", () => {
	ColorPicker.showColorPicker();

	expect(processColor).not.toHaveBeenCalled();
	expect(showNativePicker).toHaveBeenCalledWith(
		{ initialColor: undefined },
		expect.any(Function),
	);
	expect(() => showNativePicker.mock.calls[0][1]("#000000FF")).not.toThrow();
});
