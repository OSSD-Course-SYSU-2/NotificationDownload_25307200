if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PanelComponent_Params {
    text?: string;
    title?: Resource;
    mode?: SliderMode;
    options?: SliderOptions;
    callback?: (value: number, mode: SliderChangeMode) => void;
}
import { Constants, SliderMode } from "@bundle:com.example.sliderexample/entry/ets/common/Constants";
export class PanelComponent extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__text = new SynchedPropertySimpleOneWayPU(params.text, this, "text");
        this.title = undefined;
        this.mode = undefined;
        this.options = undefined;
        this.callback = () => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: PanelComponent_Params) {
        if (params.text === undefined) {
            this.__text.set('');
        }
        if (params.title !== undefined) {
            this.title = params.title;
        }
        if (params.mode !== undefined) {
            this.mode = params.mode;
        }
        if (params.options !== undefined) {
            this.options = params.options;
        }
        if (params.callback !== undefined) {
            this.callback = params.callback;
        }
    }
    updateStateVars(params: PanelComponent_Params) {
        this.__text.reset(params.text);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__text.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__text.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __text: SynchedPropertySimpleOneWayPU<string>;
    get text() {
        return this.__text.get();
    }
    set text(newValue: string) {
        this.__text.set(newValue);
    }
    private title?: Resource;
    private mode?: SliderMode;
    private options?: SliderOptions;
    private callback: (value: number, mode: SliderChangeMode) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.padding({ left: Constants.PANEL_PADDING,
                right: Constants.PANEL_PADDING });
            Column.width(Constants.PERCENTAGE_100);
            Column.alignItems(HorizontalAlign.Center);
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.title);
            Text.width(Constants.PANEL_WIDTH);
            Text.padding({ left: Constants.TITLE_PADDING });
            Text.fontSize(Constants.FONT_SIZE);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Text.margin({ left: Constants.TITLE_MARGIN_HORIZONTAL,
                right: Constants.TITLE_MARGIN_HORIZONTAL });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.justifyContent(FlexAlign.Center);
            Column.backgroundColor(Color.White);
            Column.borderRadius(Constants.PANEL_RADIUS);
            Column.height(Constants.PANEL_HEIGHT);
            Column.width(Constants.PANEL_WIDTH);
            Column.padding({ left: Constants.PANEL_PADDING,
                right: Constants.PANEL_PADDING });
            Column.margin({ top: Constants.PANEL_MARGIN,
                bottom: Constants.PANEL_MARGIN });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.text);
            Text.fontSize(Constants.FONT_SIZE);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Text.margin({ bottom: Constants.SPEED_MARGIN_BOTTOM });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mode === SliderMode.SPEED) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 0, "type": 30000, params: ['speedLow.png'], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
                        Image.objectFit(ImageFit.Contain);
                        Image.height(Constants.PANEL_IMAGE_HEIGHT);
                        Image.width(Constants.PANEL_IMAGE_WIDTH);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(Constants.PANEL_HOLDER);
                        Text.fontSize(Constants.PANEL_FONT_SIZE);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
                        Text.margin({ bottom: Constants.SPEED_MARGIN_BOTTOM });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Slider.create(this.options);
            Slider.layoutWeight(Constants.LAYOUT_WEIGHT);
            Slider.selectedColor(Constants.SLIDER_SKIN);
            Slider.onChange((value: number, mode: SliderChangeMode) => {
                this.callback(value, mode);
            });
            Slider.margin({ left: Constants.SLIDER_MARGIN_HORIZONTAL,
                right: Constants.SLIDER_MARGIN_HORIZONTAL });
        }, Slider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mode === SliderMode.SPEED) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 0, "type": 30000, params: ['speed.png'], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
                        Image.objectFit(ImageFit.Contain);
                        Image.height(Constants.PANEL_IMAGE_BIG_HEIGHT);
                        Image.width(Constants.PANEL_IMAGE_BIG_WIDTH);
                        Image.height(Constants.PANEL_IMAGE_BIG_HEIGHT);
                        Image.width(Constants.PANEL_IMAGE_BIG_WIDTH);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(Constants.PANEL_HOLDER);
                        Text.fontSize(Constants.PANEL_END_FONT_SIZE);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
                        Text.margin({ bottom: Constants.SPEED_MARGIN_BOTTOM });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
        Column.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
