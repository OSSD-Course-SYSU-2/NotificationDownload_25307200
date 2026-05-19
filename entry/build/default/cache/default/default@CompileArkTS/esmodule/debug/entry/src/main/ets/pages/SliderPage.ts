if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SliderPage_Params {
    speed?: number;
    imageSize?: number;
    angle?: number;
    currentWeather?: BackgroundWeather;
    score?: number;
    combo?: number;
    showConfetti?: boolean;
    confettiItems?: Array<ConfettiItem>;
    showGoldenHalo?: boolean;
    showRedHalo?: boolean;
    interval?: number;
    comboTimer?: number;
    confettiTimer?: number;
}
import { Constants, RotatePosition, SliderMode, SliderSpeed, BackgroundWeather } from "@bundle:com.example.sliderexample/entry/ets/common/Constants";
import { PanelComponent } from "@bundle:com.example.sliderexample/entry/ets/view/PanelComponent";
// 彩带粒子接口
interface ConfettiItem {
    x: number;
    y: number;
    color: string;
    rotation: number;
}
class SliderPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__speed = new ObservedPropertySimplePU(Constants.SPEED, this, "speed");
        this.__imageSize = new ObservedPropertySimplePU(Constants.IMAGE_SIZE_INITIAL, this, "imageSize");
        this.__angle = new ObservedPropertySimplePU(Constants.ANGLE, this, "angle");
        this.__currentWeather = new ObservedPropertySimplePU(BackgroundWeather.DAY, this, "currentWeather");
        this.__score = new ObservedPropertySimplePU(0, this, "score");
        this.__combo = new ObservedPropertySimplePU(0, this, "combo");
        this.__showConfetti = new ObservedPropertySimplePU(false, this, "showConfetti");
        this.__confettiItems = new ObservedPropertyObjectPU([], this, "confettiItems");
        this.__showGoldenHalo = new ObservedPropertySimplePU(false, this, "showGoldenHalo");
        this.__showRedHalo = new ObservedPropertySimplePU(false, this, "showRedHalo");
        this.interval = Constants.INTERVAL;
        this.comboTimer = -1;
        this.confettiTimer = -1;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SliderPage_Params) {
        if (params.speed !== undefined) {
            this.speed = params.speed;
        }
        if (params.imageSize !== undefined) {
            this.imageSize = params.imageSize;
        }
        if (params.angle !== undefined) {
            this.angle = params.angle;
        }
        if (params.currentWeather !== undefined) {
            this.currentWeather = params.currentWeather;
        }
        if (params.score !== undefined) {
            this.score = params.score;
        }
        if (params.combo !== undefined) {
            this.combo = params.combo;
        }
        if (params.showConfetti !== undefined) {
            this.showConfetti = params.showConfetti;
        }
        if (params.confettiItems !== undefined) {
            this.confettiItems = params.confettiItems;
        }
        if (params.showGoldenHalo !== undefined) {
            this.showGoldenHalo = params.showGoldenHalo;
        }
        if (params.showRedHalo !== undefined) {
            this.showRedHalo = params.showRedHalo;
        }
        if (params.interval !== undefined) {
            this.interval = params.interval;
        }
        if (params.comboTimer !== undefined) {
            this.comboTimer = params.comboTimer;
        }
        if (params.confettiTimer !== undefined) {
            this.confettiTimer = params.confettiTimer;
        }
    }
    updateStateVars(params: SliderPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__speed.purgeDependencyOnElmtId(rmElmtId);
        this.__imageSize.purgeDependencyOnElmtId(rmElmtId);
        this.__angle.purgeDependencyOnElmtId(rmElmtId);
        this.__currentWeather.purgeDependencyOnElmtId(rmElmtId);
        this.__score.purgeDependencyOnElmtId(rmElmtId);
        this.__combo.purgeDependencyOnElmtId(rmElmtId);
        this.__showConfetti.purgeDependencyOnElmtId(rmElmtId);
        this.__confettiItems.purgeDependencyOnElmtId(rmElmtId);
        this.__showGoldenHalo.purgeDependencyOnElmtId(rmElmtId);
        this.__showRedHalo.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__speed.aboutToBeDeleted();
        this.__imageSize.aboutToBeDeleted();
        this.__angle.aboutToBeDeleted();
        this.__currentWeather.aboutToBeDeleted();
        this.__score.aboutToBeDeleted();
        this.__combo.aboutToBeDeleted();
        this.__showConfetti.aboutToBeDeleted();
        this.__confettiItems.aboutToBeDeleted();
        this.__showGoldenHalo.aboutToBeDeleted();
        this.__showRedHalo.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __speed: ObservedPropertySimplePU<number>;
    get speed() {
        return this.__speed.get();
    }
    set speed(newValue: number) {
        this.__speed.set(newValue);
    }
    private __imageSize: ObservedPropertySimplePU<number>;
    get imageSize() {
        return this.__imageSize.get();
    }
    set imageSize(newValue: number) {
        this.__imageSize.set(newValue);
    }
    private __angle: ObservedPropertySimplePU<number>;
    get angle() {
        return this.__angle.get();
    }
    set angle(newValue: number) {
        this.__angle.set(newValue);
    }
    private __currentWeather: ObservedPropertySimplePU<BackgroundWeather>;
    get currentWeather() {
        return this.__currentWeather.get();
    }
    set currentWeather(newValue: BackgroundWeather) {
        this.__currentWeather.set(newValue);
    }
    private __score: ObservedPropertySimplePU<number>; // 分数（无上限）
    get score() {
        return this.__score.get();
    }
    set score(newValue: number) {
        this.__score.set(newValue);
    }
    private __combo: ObservedPropertySimplePU<number>; // 连击数
    get combo() {
        return this.__combo.get();
    }
    set combo(newValue: number) {
        this.__combo.set(newValue);
    }
    private __showConfetti: ObservedPropertySimplePU<boolean>; // 是否显示彩带
    get showConfetti() {
        return this.__showConfetti.get();
    }
    set showConfetti(newValue: boolean) {
        this.__showConfetti.set(newValue);
    }
    private __confettiItems: ObservedPropertyObjectPU<Array<ConfettiItem>>; // 彩带粒子
    get confettiItems() {
        return this.__confettiItems.get();
    }
    set confettiItems(newValue: Array<ConfettiItem>) {
        this.__confettiItems.set(newValue);
    }
    private __showGoldenHalo: ObservedPropertySimplePU<boolean>; // 是否显示金色光晕
    get showGoldenHalo() {
        return this.__showGoldenHalo.get();
    }
    set showGoldenHalo(newValue: boolean) {
        this.__showGoldenHalo.set(newValue);
    }
    private __showRedHalo: ObservedPropertySimplePU<boolean>; // 是否显示红色光晕
    get showRedHalo() {
        return this.__showRedHalo.get();
    }
    set showRedHalo(newValue: boolean) {
        this.__showRedHalo.set(newValue);
    }
    private interval: number;
    private comboTimer: number; // 连击计时器
    private confettiTimer: number; // 彩带动画计时器
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(Constants.PERCENTAGE_100);
            Stack.height(Constants.PERCENTAGE_100);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 主内容
            Column.create();
            // 主内容
            Column.justifyContent(FlexAlign.Start);
            // 主内容
            Column.height(Constants.PERCENTAGE_100);
            // 主内容
            Column.width(Constants.PERCENTAGE_100);
            // 主内容
            Column.backgroundColor(this.getBackgroundColor());
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 天气切换按钮行
            Row.create();
            // 天气切换按钮行
            Row.justifyContent(FlexAlign.Center);
            // 天气切换按钮行
            Row.margin({ top: Constants.WEATHER_ROW_MARGIN, bottom: Constants.WEATHER_ROW_MARGIN });
            // 天气切换按钮行
            Row.width(Constants.PERCENTAGE_100);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create({ "id": 16777233, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Text.fontSize(Constants.FONT_SIZE);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Text.margin({ right: Constants.WEATHER_BUTTON_MARGIN });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 白天按钮
            Button.createWithLabel(this.getWeatherButtonText(BackgroundWeather.DAY));
            // 白天按钮
            Button.size({
                width: Constants.WEATHER_BUTTON_SIZE,
                height: Constants.WEATHER_BUTTON_SIZE
            });
            // 白天按钮
            Button.backgroundColor(this.getWeatherButtonColor(BackgroundWeather.DAY));
            // 白天按钮
            Button.fontColor({ "id": 16777240, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            // 白天按钮
            Button.fontSize(Constants.WEATHER_BUTTON_FONT_SIZE);
            // 白天按钮
            Button.fontWeight(FontWeight.Medium);
            // 白天按钮
            Button.borderRadius(Constants.WEATHER_BUTTON_RADIUS);
            // 白天按钮
            Button.margin({ right: Constants.WEATHER_BUTTON_MARGIN });
            // 白天按钮
            Button.onClick(() => {
                this.switchWeather(BackgroundWeather.DAY);
            });
        }, Button);
        // 白天按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 黄昏按钮
            Button.createWithLabel(this.getWeatherButtonText(BackgroundWeather.DUSK));
            // 黄昏按钮
            Button.size({
                width: Constants.WEATHER_BUTTON_SIZE,
                height: Constants.WEATHER_BUTTON_SIZE
            });
            // 黄昏按钮
            Button.backgroundColor(this.getWeatherButtonColor(BackgroundWeather.DUSK));
            // 黄昏按钮
            Button.fontColor({ "id": 16777240, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            // 黄昏按钮
            Button.fontSize(Constants.WEATHER_BUTTON_FONT_SIZE);
            // 黄昏按钮
            Button.fontWeight(FontWeight.Medium);
            // 黄昏按钮
            Button.borderRadius(Constants.WEATHER_BUTTON_RADIUS);
            // 黄昏按钮
            Button.margin({ right: Constants.WEATHER_BUTTON_MARGIN });
            // 黄昏按钮
            Button.onClick(() => {
                this.switchWeather(BackgroundWeather.DUSK);
            });
        }, Button);
        // 黄昏按钮
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 夜晚按钮
            Button.createWithLabel(this.getWeatherButtonText(BackgroundWeather.NIGHT));
            // 夜晚按钮
            Button.size({
                width: Constants.WEATHER_BUTTON_SIZE,
                height: Constants.WEATHER_BUTTON_SIZE
            });
            // 夜晚按钮
            Button.backgroundColor(this.getWeatherButtonColor(BackgroundWeather.NIGHT));
            // 夜晚按钮
            Button.fontColor({ "id": 16777240, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            // 夜晚按钮
            Button.fontSize(Constants.WEATHER_BUTTON_FONT_SIZE);
            // 夜晚按钮
            Button.fontWeight(FontWeight.Medium);
            // 夜晚按钮
            Button.borderRadius(Constants.WEATHER_BUTTON_RADIUS);
            // 夜晚按钮
            Button.onClick(() => {
                this.switchWeather(BackgroundWeather.NIGHT);
            });
        }, Button);
        // 夜晚按钮
        Button.pop();
        // 天气切换按钮行
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 分数和连击显示
            Row.create();
            // 分数和连击显示
            Row.justifyContent(FlexAlign.Center);
            // 分数和连击显示
            Row.margin({ top: 10, bottom: 10 });
            // 分数和连击显示
            Row.width(Constants.PERCENTAGE_100);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`分数: ${this.score}`);
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#FFD700');
            Text.margin({ right: 30 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`连击: ${this.combo}`);
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(this.combo > 0 ? '#FF4500' : '#FFFFFF');
        }, Text);
        Text.pop();
        // 分数和连击显示
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 风车图像（可点击）
            Stack.create();
            // 风车图像（可点击）
            Stack.width(Constants.IMAGE_SIZE + 60);
            // 风车图像（可点击）
            Stack.height(Constants.IMAGE_SIZE + 60);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(Constants.IMAGE_SIZE);
            Stack.height(Constants.IMAGE_SIZE);
            Stack.shadow(this.showRedHalo ? {
                radius: 40,
                color: '#FFFF0000',
                offsetX: 0,
                offsetY: 0
            } : { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 0, "type": 30000, params: ['windmill.png'], "bundleName": "com.example.sliderexample", "moduleName": "entry" });
            Image.objectFit(ImageFit.Contain);
            Image.height(Constants.IMAGE_SIZE);
            Image.width(Constants.IMAGE_SIZE);
            Image.rotate({
                x: RotatePosition.X,
                y: RotatePosition.Y,
                z: RotatePosition.Z,
                angle: this.angle
            });
            Image.scale({ x: this.imageSize, y: this.imageSize });
            Image.shadow(this.showGoldenHalo ? {
                radius: 30,
                color: '#FFFFD700',
                offsetX: 0,
                offsetY: 0
            } : { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 });
            Image.onClick(() => {
                this.handleWindmillClick();
            });
        }, Image);
        Stack.pop();
        // 风车图像（可点击）
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height(Constants.WEIGHT_BLANK_IMAGE);
        }, Row);
        Row.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PanelComponent(this, {
                        mode: SliderMode.SPEED,
                        title: { "id": 16777222, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" },
                        text: this.speed.toFixed(Constants.FRACTION_DIGITS),
                        callback: ((value: number, mode: SliderChangeMode) => {
                            this.speed = value;
                            clearInterval(this.interval);
                            this.speedChange();
                        }),
                        options: {
                            value: this.speed,
                            min: SliderSpeed.MIN,
                            max: SliderSpeed.MAX,
                            step: SliderSpeed.STEP,
                            style: SliderStyle.InSet
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SliderPage.ets", line: 164, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            mode: SliderMode.SPEED,
                            title: { "id": 16777222, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" },
                            text: this.speed.toFixed(Constants.FRACTION_DIGITS),
                            callback: ((value: number, mode: SliderChangeMode) => {
                                this.speed = value;
                                clearInterval(this.interval);
                                this.speedChange();
                            }),
                            options: {
                                value: this.speed,
                                min: SliderSpeed.MIN,
                                max: SliderSpeed.MAX,
                                step: SliderSpeed.STEP,
                                style: SliderStyle.InSet
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        text: this.speed.toFixed(Constants.FRACTION_DIGITS)
                    });
                }
            }, { name: "PanelComponent" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            __Common__.create();
            __Common__.margin({
                bottom: Constants.PANEL_MARGIN_BOTTOM,
                top: Constants.PANEL_MARGIN_TOP
            });
        }, __Common__);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PanelComponent(this, {
                        mode: SliderMode.SCALE,
                        title: { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" },
                        text: this.imageSize.toFixed(Constants.FRACTION_DIGITS),
                        callback: ((value: number, mode: SliderChangeMode) => {
                            this.imageSize = value;
                        }),
                        options: {
                            value: this.imageSize,
                            min: Constants.MIN,
                            max: Constants.MAX,
                            step: Constants.STEP,
                            style: SliderStyle.InSet
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SliderPage.ets", line: 181, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            mode: SliderMode.SCALE,
                            title: { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" },
                            text: this.imageSize.toFixed(Constants.FRACTION_DIGITS),
                            callback: ((value: number, mode: SliderChangeMode) => {
                                this.imageSize = value;
                            }),
                            options: {
                                value: this.imageSize,
                                min: Constants.MIN,
                                max: Constants.MAX,
                                step: Constants.STEP,
                                style: SliderStyle.InSet
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        text: this.imageSize.toFixed(Constants.FRACTION_DIGITS)
                    });
                }
            }, { name: "PanelComponent" });
        }
        __Common__.pop();
        // 主内容
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 彩带效果层（在主内容之上）
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width(25);
                    Column.height(40);
                    Column.backgroundColor(item.color);
                    Column.borderRadius(5);
                    Column.position({ x: item.x, y: item.y });
                    Column.rotate({ angle: item.rotation });
                    Column.zIndex(999);
                }, Column);
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.confettiItems, forEachItemGenFunction, (item: ConfettiItem, index: number) => index.toString(), true, true);
        }, ForEach);
        // 彩带效果层（在主内容之上）
        ForEach.pop();
        Stack.pop();
    }
    speedChange(): void {
        let that = this;
        this.angle = Constants.ANGLE;
        this.interval = setInterval(() => {
            that.angle += that.speed;
        }, Constants.DELAY_TIME);
    }
    onPageShow() {
        clearInterval(this.interval);
        this.speedChange();
    }
    // 获取当前背景颜色
    getBackgroundColor(): Resource {
        switch (this.currentWeather) {
            case BackgroundWeather.DAY:
                return { "id": 16777234, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.DUSK:
                return { "id": 16777235, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.NIGHT:
                return { "id": 16777236, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            default:
                return { "id": 16777223, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
        }
    }
    // 获取天气按钮的背景颜色
    getWeatherButtonColor(weatherType: BackgroundWeather): Resource {
        switch (weatherType) {
            case BackgroundWeather.DAY:
                return { "id": 16777237, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.DUSK:
                return { "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.NIGHT:
                return { "id": 16777239, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            default:
                return { "id": 16777225, "type": 10001, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
        }
    }
    // 获取天气按钮的文本
    getWeatherButtonText(weatherType: BackgroundWeather): Resource | string {
        switch (weatherType) {
            case BackgroundWeather.DAY:
                return { "id": 16777230, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.DUSK:
                return { "id": 16777231, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            case BackgroundWeather.NIGHT:
                return { "id": 16777232, "type": 10003, params: [], "bundleName": "com.example.sliderexample", "moduleName": "entry" };
            default:
                return '';
        }
    }
    // 切换天气背景
    switchWeather(weatherType: BackgroundWeather): void {
        this.currentWeather = weatherType;
    }
    // 处理风车点击
    handleWindmillClick(): void {
        // 增加连击数
        this.combo++;
        // 计算分数：连击数 * 2，无上限
        const previousScore = this.score;
        this.score = this.combo * 2;
        // 十连击时显示金色光晕
        if (this.combo >= 10) {
            this.showGoldenHalo = true;
        }
        // 五十连击时显示红色光晕
        if (this.combo >= 50) {
            this.showRedHalo = true;
        }
        // 分数达到100时触发彩带效果（只在第一次达到时触发）
        if (previousScore < 100 && this.score >= 100) {
            this.triggerConfetti();
        }
        // 清除之前的计时器
        if (this.comboTimer !== -1) {
            clearTimeout(this.comboTimer);
        }
        // 设置新的计时器：1秒后重置连击
        this.comboTimer = setTimeout(() => {
            this.combo = 0;
            this.comboTimer = -1;
            this.showGoldenHalo = false; // 重置金色光晕
            this.showRedHalo = false; // 重置红色光晕
        }, 1000);
    }
    // 触发彩带效果
    triggerConfetti(): void {
        this.showConfetti = true;
        // 创建彩带粒子（全屏宽度）
        const colors: Array<string> = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#FF69B4', '#00CED1', '#FFD700'];
        const newItems: Array<ConfettiItem> = [];
        // 创建40个彩带粒子，分布在整个屏幕高度
        for (let i = 0; i < 40; i++) {
            const item: ConfettiItem = {
                x: Math.random() * 360,
                y: Math.random() * 800 - 100,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360
            };
            newItems.push(item);
        }
        this.confettiItems = newItems;
        // 彩带下落动画
        let frame = 0;
        let spawnCount = 0;
        const animate = () => {
            frame++;
            const updatedItems: Array<ConfettiItem> = [];
            // 持续生成新粒子
            if (spawnCount < 40 && frame % 5 === 0) {
                spawnCount++;
                for (let i = 0; i < 3; i++) {
                    const newItem: ConfettiItem = {
                        x: Math.random() * 360,
                        y: -30 - Math.random() * 50,
                        color: colors[Math.floor(Math.random() * colors.length)],
                        rotation: Math.random() * 360
                    };
                    updatedItems.push(newItem);
                }
            }
            // 更新现有粒子
            for (let i = 0; i < this.confettiItems.length; i++) {
                const oldItem = this.confettiItems[i];
                // 只更新还在屏幕内的粒子
                if (oldItem.y < 850) {
                    const newItem: ConfettiItem = {
                        x: oldItem.x + Math.sin(frame * 0.15 + i * 0.5) * 5,
                        y: oldItem.y + 5 + Math.random() * 3,
                        color: oldItem.color,
                        rotation: oldItem.rotation + 6 // 持续旋转
                    };
                    updatedItems.push(newItem);
                }
            }
            this.confettiItems = updatedItems;
            // 持续动画直到所有粒子都飘出屏幕
            if (frame < 200 && updatedItems.length > 0) {
                this.confettiTimer = setTimeout(animate, 30);
            }
            else {
                // 动画结束，隐藏彩带
                this.showConfetti = false;
                this.confettiItems = [];
            }
        };
        animate();
    }
    // 页面销毁时清理计时器
    aboutToDisappear(): void {
        if (this.comboTimer !== -1) {
            clearTimeout(this.comboTimer);
        }
        if (this.confettiTimer !== -1) {
            clearTimeout(this.confettiTimer);
        }
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "SliderPage";
    }
}
registerNamedRoute(() => new SliderPage(undefined, {}), "", { bundleName: "com.example.sliderexample", moduleName: "entry", pagePath: "pages/SliderPage", pageFullPath: "entry/src/main/ets/pages/SliderPage", integratedHsp: "false", moduleType: "followWithHap" });
