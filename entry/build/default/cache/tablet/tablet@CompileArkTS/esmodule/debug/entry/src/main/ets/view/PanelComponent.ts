if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PanelComponent_Params {
    text?: string;
    title?: Resource;
    mode?: SliderMode;
    options?: SliderOptions;
    callback?: (value: number, mode: SliderChangeMode) => void;
    breakpoint?: BreakpointType;
}
import { Constants, SliderMode } from "@bundle:com.example.sliderexample/entry/ets/common/Constants";
// 断点类型
type BreakpointType = 'sm' | 'md' | 'lg';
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
        this.breakpoint = 'sm';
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
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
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
    private breakpoint: BreakpointType;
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
            Text.width(this.getPanelWidth());
            Text.padding({ left: Constants.TITLE_PADDING });
            Text.fontSize(this.getResponsiveFontSize(Constants.FONT_SIZE));
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Text.margin({ left: Constants.TITLE_MARGIN_HORIZONTAL,
                right: Constants.TITLE_MARGIN_HORIZONTAL });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.justifyContent(FlexAlign.Center);
            Column.backgroundColor(Color.White);
            Column.borderRadius(Constants.PANEL_RADIUS);
            Column.height(this.getPanelHeight());
            Column.width(this.getPanelWidth());
            Column.padding({ left: Constants.PANEL_PADDING,
                right: Constants.PANEL_PADDING });
            Column.margin({ top: Constants.PANEL_MARGIN,
                bottom: Constants.PANEL_MARGIN });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.text);
            Text.fontSize(this.getResponsiveFontSize(Constants.FONT_SIZE));
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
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
                        Image.height(this.getResponsiveSize(Constants.PANEL_IMAGE_HEIGHT));
                        Image.width(this.getResponsiveSize(Constants.PANEL_IMAGE_WIDTH));
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(Constants.PANEL_HOLDER);
                        Text.fontSize(this.getResponsiveFontSize(Constants.PANEL_FONT_SIZE));
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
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
                        Image.height(this.getResponsiveSize(Constants.PANEL_IMAGE_BIG_HEIGHT));
                        Image.width(this.getResponsiveSize(Constants.PANEL_IMAGE_BIG_WIDTH));
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(Constants.PANEL_HOLDER);
                        Text.fontSize(this.getResponsiveFontSize(Constants.PANEL_END_FONT_SIZE));
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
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
    // 根据断点获取面板宽度
    private getPanelWidth(): string | number {
        switch (this.breakpoint) {
            case 'sm':
                return '96%';
            case 'md':
                return '85%';
            case 'lg':
                return '75%';
            default:
                return '96%';
        }
    }
    // 根据断点获取面板高度
    private getPanelHeight(): number {
        switch (this.breakpoint) {
            case 'sm':
                return Constants.PANEL_HEIGHT;
            case 'md':
                return Constants.PANEL_HEIGHT * 1.3;
            case 'lg':
                return Constants.PANEL_HEIGHT * 1.6;
            default:
                return Constants.PANEL_HEIGHT;
        }
    }
    // 根据断点获取响应式尺寸
    private getResponsiveSize(baseSize: number): number {
        switch (this.breakpoint) {
            case 'sm':
                return baseSize;
            case 'md':
                return baseSize * 1.3;
            case 'lg':
                return baseSize * 1.6;
            default:
                return baseSize;
        }
    }
    // 根据断点获取响应式字体大小
    private getResponsiveFontSize(baseSize: number): number {
        switch (this.breakpoint) {
            case 'sm':
                return baseSize;
            case 'md':
                return baseSize * 1.2;
            case 'lg':
                return baseSize * 1.4;
            default:
                return baseSize;
        }
    }
    rerender() {
        this.updateDirtyElements();
    }
}
