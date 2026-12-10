private final class PickerCallback {
    let send: RCTResponseSenderBlock

    init(_ send: @escaping RCTResponseSenderBlock) {
        self.send = send
    }
}

@available(iOS 14.0, *)
@objc(RNCColorPicker)
class ColorPickerProxy: UIViewController, UIColorPickerViewControllerDelegate, UIAdaptivePresentationControllerDelegate {
    private let callbacks = NSMapTable<UIColorPickerViewController, PickerCallback>.weakToStrongObjects()

    @objc
    static func requiresMainQueueSetup() -> Bool {
        return true
    }

    @objc
    func showColorPicker(_ options: NSDictionary, callback: @escaping RCTResponseSenderBlock) {
        DispatchQueue.main.async {
            guard let presenter = RCTPresentedViewController() else { return }

            let picker = UIColorPickerViewController()
            picker.delegate = self
            picker.supportsAlpha = options["supportsAlpha"] as? Bool ?? false
            picker.selectedColor = RCTConvert.uiColor(options["initialColor"]) ?? .black
            self.callbacks.setObject(PickerCallback(callback), forKey: picker)
            presenter.present(picker, animated: true)
            picker.presentationController?.delegate = self
        }
    }

    func colorPickerViewControllerDidFinish(_ picker: UIColorPickerViewController) {
        finish(picker)
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) {
        if let picker = presentationController.presentedViewController as? UIColorPickerViewController {
            finish(picker)
        }
    }

    private func finish(_ picker: UIColorPickerViewController) {
        guard let callback = callbacks.object(forKey: picker) else { return }
        callbacks.removeObject(forKey: picker)

        var red: CGFloat = 0
        var green: CGFloat = 0
        var blue: CGFloat = 0
        var alpha: CGFloat = 0
        picker.selectedColor.getRed(&red, green: &green, blue: &blue, alpha: &alpha)
        let components = [red, green, blue, alpha].map { component in
            String(format: "%02X", Int((min(max(component, 0), 1) * 255).rounded()))
        }
        callback.send(["#" + components.joined()])
    }
}
