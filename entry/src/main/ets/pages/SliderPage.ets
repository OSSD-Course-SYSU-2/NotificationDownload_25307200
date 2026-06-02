/*
 * Copyright (c) 2021 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Constants, RotatePosition, SliderMode, SliderSpeed, BackgroundWeather } from '../common/Constants';
import { PanelComponent } from '../view/PanelComponent';
import { mediaquery } from '@kit.ArkUI';
import { display } from '@kit.ArkUI';

// 彩带粒子接口
interface ConfettiItem {
  x: number;
  y: number;
  color: string;
  rotation: number;
}

// 断点类型
type BreakpointType = 'sm' | 'md' | 'lg';

@Entry
@Component
struct SliderPage {
  @State private speed: number = Constants.SPEED;
  @State private imageSize: number = Constants.IMAGE_SIZE_INITIAL;
  @State private angle: number = Constants.ANGLE;
  @State private currentWeather: BackgroundWeather = BackgroundWeather.DAY;
  @State private score: number = 0; // 分数（无上限）
  @State private combo: number = 0; // 连击数
  @State private showConfetti: boolean = false; // 是否显示彩带
  @State private confettiItems: Array<ConfettiItem> = []; // 彩带粒子
  @State private showGoldenHalo: boolean = false; // 是否显示金色光晕
  @State private showRedHalo: boolean = false; // 是否显示红色光晕
  @State private currentBreakpoint: BreakpointType = 'sm'; // 当前断点
  @State private screenWidth: number = 360; // 屏幕宽度
  @State private screenHeight: number = 800; // 屏幕高度
  private interval: number = Constants.INTERVAL;
  private comboTimer: number = -1; // 连击计时器
  private confettiTimer: number = -1; // 彩带动画计时器
  private mediaQueryListener: mediaquery.MediaQueryListener | null = null;

  build() {
    Stack() {
      // 主内容 - 根据断点选择不同布局
      if (this.currentBreakpoint === 'lg') {
        // 大屏布局：左右分栏
        this.buildLargeScreenLayout()
      } else {
        // 小屏和中屏布局：垂直排列
        this.buildSmallScreenLayout()
      }

      // 彩带效果层（在主内容之上）
      ForEach(this.confettiItems, (item: ConfettiItem, index: number) => {
        Column()
          .width(25)
          .height(40)
          .backgroundColor(item.color)
          .borderRadius(5)
          .position({ x: item.x, y: item.y })
          .rotate({ angle: item.rotation })
          .zIndex(999)
      }, (item: ConfettiItem, index: number) => index.toString())
    }
    .width(Constants.PERCENTAGE_100)
    .height(Constants.PERCENTAGE_100)
  }

  // 大屏布局（平板、2in1设备）
  @Builder
  buildLargeScreenLayout() {
    Row() {
      // 左侧：风车和控制面板
      Column() {
        // 天气切换按钮行
        this.buildWeatherButtons()
        
        // 分数和连击显示
        this.buildScoreDisplay()
        
        // 风车图像
        this.buildWindmill()
        
        Row().height('5%')
      }
      .layoutWeight(1)
      .justifyContent(FlexAlign.Start)
      .padding({ left: 40, right: 20 })
      
      // 右侧：滑块控制面板
      Column() {
        PanelComponent({
          mode: SliderMode.SPEED,
          title: $r('app.string.speed_text'),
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
          },
          breakpoint: this.currentBreakpoint
        })
        
        PanelComponent({
          mode: SliderMode.SCALE,
          title: $r('app.string.scale_text'),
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
          },
          breakpoint: this.currentBreakpoint
        })
          .margin({
            bottom: Constants.PANEL_MARGIN_BOTTOM,
            top: Constants.PANEL_MARGIN_TOP
          });
      }
      .layoutWeight(1)
      .justifyContent(FlexAlign.Center)
      .padding({ left: 20, right: 40 })
    }
    .width(Constants.PERCENTAGE_100)
    .height(Constants.PERCENTAGE_100)
    .backgroundColor(this.getBackgroundColor())
  }

  // 小屏和中屏布局（手机）
  @Builder
  buildSmallScreenLayout() {
    Column() {
      // 天气切换按钮行
      this.buildWeatherButtons()
      
      // 分数和连击显示
      this.buildScoreDisplay()
      
      // 风车图像
      this.buildWindmill()
      
      Row().height(Constants.WEIGHT_BLANK_IMAGE)
      
      PanelComponent({
        mode: SliderMode.SPEED,
        title: $r('app.string.speed_text'),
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
        },
        breakpoint: this.currentBreakpoint
      })
      
      PanelComponent({
        mode: SliderMode.SCALE,
        title: $r('app.string.scale_text'),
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
        },
        breakpoint: this.currentBreakpoint
      })
        .margin({
          bottom: Constants.PANEL_MARGIN_BOTTOM,
          top: Constants.PANEL_MARGIN_TOP
        });
    }
    .justifyContent(FlexAlign.Start)
    .height(Constants.PERCENTAGE_100)
    .width(Constants.PERCENTAGE_100)
    .backgroundColor(this.getBackgroundColor())
  }

  // 天气切换按钮行
  @Builder
  buildWeatherButtons() {
    Row() {
      Text($r('app.string.weather_switch_title'))
        .fontSize(this.getResponsiveFontSize(Constants.FONT_SIZE))
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.font_color'))
        .margin({ right: this.getResponsiveSize(Constants.WEATHER_BUTTON_MARGIN) })
      
      // 白天按钮
      Button(this.getWeatherButtonText(BackgroundWeather.DAY))
        .size({
          width: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE),
          height: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE)
        })
        .backgroundColor(this.getWeatherButtonColor(BackgroundWeather.DAY))
        .fontColor($r('app.color.weather_button_text_color'))
        .fontSize(this.getResponsiveFontSize(Constants.WEATHER_BUTTON_FONT_SIZE))
        .fontWeight(FontWeight.Medium)
        .borderRadius(this.getResponsiveSize(Constants.WEATHER_BUTTON_RADIUS))
        .margin({ right: this.getResponsiveSize(Constants.WEATHER_BUTTON_MARGIN) })
        .onClick(() => {
          this.switchWeather(BackgroundWeather.DAY);
        })
      
      // 黄昏按钮
      Button(this.getWeatherButtonText(BackgroundWeather.DUSK))
        .size({
          width: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE),
          height: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE)
        })
        .backgroundColor(this.getWeatherButtonColor(BackgroundWeather.DUSK))
        .fontColor($r('app.color.weather_button_text_color'))
        .fontSize(this.getResponsiveFontSize(Constants.WEATHER_BUTTON_FONT_SIZE))
        .fontWeight(FontWeight.Medium)
        .borderRadius(this.getResponsiveSize(Constants.WEATHER_BUTTON_RADIUS))
        .margin({ right: this.getResponsiveSize(Constants.WEATHER_BUTTON_MARGIN) })
        .onClick(() => {
          this.switchWeather(BackgroundWeather.DUSK);
        })
      
      // 夜晚按钮
      Button(this.getWeatherButtonText(BackgroundWeather.NIGHT))
        .size({
          width: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE),
          height: this.getResponsiveSize(Constants.WEATHER_BUTTON_SIZE)
        })
        .backgroundColor(this.getWeatherButtonColor(BackgroundWeather.NIGHT))
        .fontColor($r('app.color.weather_button_text_color'))
        .fontSize(this.getResponsiveFontSize(Constants.WEATHER_BUTTON_FONT_SIZE))
        .fontWeight(FontWeight.Medium)
        .borderRadius(this.getResponsiveSize(Constants.WEATHER_BUTTON_RADIUS))
        .onClick(() => {
          this.switchWeather(BackgroundWeather.NIGHT);
        })
    }
    .justifyContent(FlexAlign.Center)
    .margin({ top: this.getResponsiveSize(Constants.WEATHER_ROW_MARGIN), 
              bottom: this.getResponsiveSize(Constants.WEATHER_ROW_MARGIN) })
    .width(Constants.PERCENTAGE_100)
  }

  // 分数和连击显示
  @Builder
  buildScoreDisplay() {
    Row() {
      Text(`分数: ${this.score}`)
        .fontSize(this.getResponsiveFontSize(24))
        .fontWeight(FontWeight.Bold)
        .fontColor('#FFD700')
        .margin({ right: this.getResponsiveSize(30) })
      
      Text(`连击: ${this.combo}`)
        .fontSize(this.getResponsiveFontSize(20))
        .fontWeight(FontWeight.Medium)
        .fontColor(this.combo > 0 ? '#FF4500' : '#FFFFFF')
    }
    .justifyContent(FlexAlign.Center)
    .margin({ top: 10, bottom: 10 })
    .width(Constants.PERCENTAGE_100)
  }

  // 风车图像（可点击）
  @Builder
  buildWindmill() {
    Stack() {
      Stack() {
        Image($rawfile('windmill.png'))
          .objectFit(ImageFit.Contain)
          .height(this.getResponsiveSize(Constants.IMAGE_SIZE))
          .width(this.getResponsiveSize(Constants.IMAGE_SIZE))
          .rotate({
            x: RotatePosition.X,
            y: RotatePosition.Y,
            z: RotatePosition.Z,
            angle: this.angle
          })
          .scale({ x: this.imageSize, y: this.imageSize })
          .shadow(
            this.showGoldenHalo ? {
              radius: 30,
              color: '#FFFFD700',
              offsetX: 0,
              offsetY: 0
            } : { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 }
          )
          .onClick(() => {
            this.handleWindmillClick();
          })
      }
      .width(this.getResponsiveSize(Constants.IMAGE_SIZE))
      .height(this.getResponsiveSize(Constants.IMAGE_SIZE))
      .shadow(
        this.showRedHalo ? {
          radius: 40,
          color: '#FFFF0000',
          offsetX: 0,
          offsetY: 0
        } : { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 }
      )
    }
    .width(this.getResponsiveSize(Constants.IMAGE_SIZE) + 60)
    .height(this.getResponsiveSize(Constants.IMAGE_SIZE) + 60)
  }

  speedChange(): void {
    let that = this;
    this.angle = Constants.ANGLE;
    this.interval = setInterval(() => {
      that.angle += that.speed;
    }, Constants.DELAY_TIME)
  }

  onPageShow() {
    clearInterval(this.interval);
    this.speedChange();
  }

  // 获取当前背景颜色
  getBackgroundColor(): Resource {
    switch (this.currentWeather) {
      case BackgroundWeather.DAY:
        return $r('app.color.background_day_color');
      case BackgroundWeather.DUSK:
        return $r('app.color.background_dusk_color');
      case BackgroundWeather.NIGHT:
        return $r('app.color.background_night_color');
      default:
        return $r('app.color.background_color');
    }
  }

  // 获取天气按钮的背景颜色
  getWeatherButtonColor(weatherType: BackgroundWeather): Resource {
    switch (weatherType) {
      case BackgroundWeather.DAY:
        return $r('app.color.weather_button_day_color');
      case BackgroundWeather.DUSK:
        return $r('app.color.weather_button_dusk_color');
      case BackgroundWeather.NIGHT:
        return $r('app.color.weather_button_night_color');
      default:
        return $r('app.color.slider_color');
    }
  }

  // 获取天气按钮的文本
  getWeatherButtonText(weatherType: BackgroundWeather): Resource | string {
    switch (weatherType) {
      case BackgroundWeather.DAY:
        return $r('app.string.weather_day_text');
      case BackgroundWeather.DUSK:
        return $r('app.string.weather_dusk_text');
      case BackgroundWeather.NIGHT:
        return $r('app.string.weather_night_text');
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
        x: Math.random() * this.screenWidth, // 使用实际屏幕宽度
        y: Math.random() * this.screenHeight - 100, // 使用实际屏幕高度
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
            x: Math.random() * this.screenWidth, // 使用实际屏幕宽度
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
        if (oldItem.y < this.screenHeight + 50) { // 使用实际屏幕高度
          const newItem: ConfettiItem = {
            x: oldItem.x + Math.sin(frame * 0.15 + i * 0.5) * 5, // 正弦波左右摆动
            y: oldItem.y + 5 + Math.random() * 3, // 向下飘落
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
      } else {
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
    // 清理媒体查询监听
    if (this.mediaQueryListener) {
      this.mediaQueryListener.off('change');
    }
  }

  // 页面显示时初始化
  aboutToAppear(): void {
    this.setupBreakpointListener();
    this.updateScreenSize();
  }

  // 更新屏幕尺寸
  private updateScreenSize(): void {
    try {
      const displayInfo = display.getDefaultDisplaySync();
      this.screenWidth = displayInfo.width;
      this.screenHeight = displayInfo.height;
    } catch (error) {
      console.error('Failed to get screen size: ' + JSON.stringify(error));
    }
  }

  // 设置断点监听
  private setupBreakpointListener(): void {
    try {
      // 监听不同断点
      const smCondition: string = '(320vp<=width<600vp)';
      const mdCondition: string = '(600vp<=width<840vp)';
      const lgCondition: string = '(width>=840vp)';
      
      // 创建媒体查询监听器
      this.mediaQueryListener = mediaquery.matchMediaSync(smCondition);
      this.mediaQueryListener.on('change', (result: mediaquery.MediaQueryResult) => {
        if (result.matches) {
          this.currentBreakpoint = 'sm';
        }
      });
      
      const mdListener = mediaquery.matchMediaSync(mdCondition);
      mdListener.on('change', (result: mediaquery.MediaQueryResult) => {
        if (result.matches) {
          this.currentBreakpoint = 'md';
        }
      });
      
      const lgListener = mediaquery.matchMediaSync(lgCondition);
      lgListener.on('change', (result: mediaquery.MediaQueryResult) => {
        if (result.matches) {
          this.currentBreakpoint = 'lg';
        }
      });
    } catch (error) {
      console.error('Failed to setup breakpoint listener: ' + JSON.stringify(error));
    }
  }

  // 根据断点获取响应式尺寸
  private getResponsiveSize(baseSize: number): number {
    switch (this.currentBreakpoint) {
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
    switch (this.currentBreakpoint) {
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
}